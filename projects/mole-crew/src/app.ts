/** 总控：串起存档、单局、界面、广告和打点。 */
import type { RewardedPlacement } from './config/ads.ts';
import { BALANCE } from './config/balance.ts';
import type { PerkId, UpgradeId } from './config/balance.ts';
import { markInterstitialShown, shouldShowInterstitial } from './core/adPolicy.ts';
import { TREASURES } from './config/treasures.ts';
import { formatNumber } from './core/format.ts';
import * as P from './core/progress.ts';
import type { Run, RunResult } from './core/run.ts';
import { boostMultiplier, canHold, createRun, finishRun, hitCrack, holdRoof, settleRun, stepRun, tapDig } from './core/run.ts';
import type { SaveData } from './core/save.ts';
import { parseSave, SAVE_KEY } from './core/save.ts';
import type { Platform } from './platform/types.ts';
import { C, fillRound, text, textWidth } from './render/draw.ts';
import { Fx } from './render/fx.ts';
import { soilColor } from './render/world.ts';
import { Ads } from './services/ads.ts';
import { Analytics } from './services/analytics.ts';
import { Sound } from './services/sound.ts';
import { drawNest } from './ui/nest.ts';
import { drawCaving, drawConfirmMove, drawMove, drawOffline, drawSettle, drawWaiting } from './ui/panels.ts';
import { CRACK_RADIUS, crackPoint, digPoint, drawRun } from './ui/run.ts';
import { Tutorial } from './ui/tutorial.ts';
import { Ui } from './ui/ui.ts';

export type Panel = 'move' | 'confirm-move' | null;
/** 设计宽度 750；高度随屏幕变化，太矮的屏幕（平板）两侧留边 */
const DESIGN_W = 750;
const MIN_DESIGN_H = 1200;
/** 塌方先播一小段落石，再弹选择 */
const CAVING_DELAY = 0.9;
const AUTOSAVE_SECONDS = 5;
/** 按住时每隔多久刨一下土（声音和碎土） */
const HOLD_DIG_GAP = 0.2;

export class App {
  readonly platform: Platform;
  readonly ui: Ui;
  readonly fx = new Fx();
  readonly analytics: Analytics;
  readonly ads: Ads;
  readonly sound: Sound;
  save: SaveData;
  run: Run | null = null;
  clock = 0;
  /** 仅调试用：模拟加速倍数 */
  timeScale = 1;
  settleNewRecord = false;
  /** 刨土动作的累积相位，挖得越快手刨得越快 */
  digPhase = 0;

  private result: RunResult | null = null;
  private resultAge = 0;
  private doubled = false;
  private cavingAge = 0;
  /** 这一局见过的宝物种类，第一次见到时报名字 */
  private seenKinds = new Set<number>();
  private panel: Panel = null;
  private tutorial: Tutorial | null = null;
  private waitingAd = false;
  /** 正按在洞里的手指，设计坐标 */
  private fingers = new Map<number, { x: number; y: number }>();
  private sinceHoldDig = 0;
  private hidden = false;
  private lastFrame = 0;
  private sinceSave = 0;
  private notice: { s: string; life: number } | null = null;
  private scale = 1;
  private offsetX = 0;

  constructor(platform: Platform) {
    this.platform = platform;
    this.ui = new Ui(platform.ctx);
    this.analytics = new Analytics(platform);
    this.ads = new Ads(platform, this.analytics);
    this.sound = new Sound(platform);
    this.save = parseSave(platform.readSave(SAVE_KEY), platform.now());
    this.sound.enabled = this.save.soundOn;
  }

  start(): void {
    this.layout();
    this.platform.onResize(() => this.layout());
    this.platform.onTouch({
      start: (p) => this.touchStart(p.id, p.x, p.y),
      move: (p) => { if (this.fingers.has(p.id)) this.fingers.set(p.id, this.toDesign(p.x, p.y)); },
      end: (p) => { const q = this.toDesign(p.x, p.y); this.fingers.delete(p.id); this.ui.up(p.id, q.x, q.y); },
      cancel: (id) => { this.fingers.delete(id); this.ui.cancel(id); },
    });
    this.platform.onHide(() => { this.hidden = true; this.fingers.clear(); this.persist(true); });
    this.platform.onShow(() => { this.hidden = false; this.lastFrame = 0; this.comeBack(); });
    this.recoverUnfinished();
    this.comeBack();
    // 新玩家直接进第一局，边玩边学
    if (this.save.runsTotal === 0) this.startRun();
    this.persist(false);
    const loop = (): void => {
      this.platform.frame(loop);
      this.frame();
    };
    this.platform.frame(loop);
  }

  now(): number { return this.platform.now(); }

  /* ---------- 存档 ---------- */

  private persist(sync: boolean): void {
    this.save.lastSeen = this.now();
    this.save.unfinishedBanked = this.run && !this.result ? this.run.banked : 0;
    this.platform.writeSave(SAVE_KEY, JSON.stringify(this.save), sync);
    this.sinceSave = 0;
  }

  /** 上一局没结算就被关掉：已运回窝的照样到账 */
  private recoverUnfinished(): void {
    const coins = Math.floor(this.save.unfinishedBanked);
    this.save.unfinishedBanked = 0;
    if (coins <= 0) return;
    this.save.coins += coins;
    this.save.runsTotal += 1;
    this.toast(`上局中断，已运回的 ${formatNumber(coins)} 萝卜币到账`);
  }

  private comeBack(): void {
    const before = this.save.offlineSeconds;
    P.accrueOffline(this.save, this.now());
    const seconds = this.save.offlineSeconds - before;
    if (seconds > 0) this.analytics.track('offline_return', { seconds, coins: P.offlineCoins(this.save) });
  }

  /* ---------- 单局 ---------- */

  startRun(): void {
    const stats = P.deriveStats(this.save);
    this.save.goldShovelReady = false;
    this.run = createRun(stats, Math.floor(Math.random() * 2 ** 32));
    this.result = null;
    this.doubled = false;
    this.cavingAge = 0;
    this.fx.clear();
    this.seenKinds = new Set([0]);
    this.tutorial = this.save.tutorialDone ? null : new Tutorial();
    this.analytics.track('run_start', {
      run_no: this.save.runsTotal + 1, gold_shovel: stats.goldShovel ? 1 : 0, start_depth: stats.startDepth,
    });
    this.persist(false);
  }

  cashout(): void {
    if (this.run?.status === 'digging') this.endRun('cashout');
  }

  endRun(kind: RunResult['kind']): void {
    const run = this.run!;
    const result = finishRun(run, kind);
    this.settleNewRecord = this.save.bestDepth > 0 && Math.floor(result.depth) > Math.floor(this.save.bestDepth);
    settleRun(this.save, result);
    this.save.tutorialDone = true;
    this.tutorial = null;
    this.result = result;
    this.resultAge = 0;
    this.analytics.track(kind === 'cashout' ? 'run_cashout' : 'run_collapse', {
      run_no: this.save.runsTotal, depth: result.depth, duration: result.duration, coins: result.coins,
      lost: result.lost, quake: run.quake * 100, held: run.holdUsed ? 1 : 0,
    });
    if (kind === 'cashout') this.sound.play('cashout');
    this.persist(false);
  }

  async leaveSettle(): Promise<void> {
    if (shouldShowInterstitial(this.save, this.doubled || this.run!.holdUsed)) {
      const outcome = await this.whileWaiting(() => this.ads.interstitial());
      if (outcome !== 'failed') markInterstitialShown(this.save);
    }
    this.run = null;
    this.result = null;
    this.fx.clear();
    this.persist(false);
  }

  /* ---------- 广告奖励 ---------- */

  private async whileWaiting<T>(job: () => Promise<T>): Promise<T> {
    this.waitingAd = true;
    // 广告盖住画面后收不到抬手，先当作都松开了
    this.fingers.clear();
    try { return await job(); } finally { this.waitingAd = false; }
  }

  /** 只有完整看完才返回 true；失败或中途关闭给出提示，玩家可以再试或放弃 */
  private async earn(placement: RewardedPlacement): Promise<boolean> {
    if (this.waitingAd) return false;
    this.notice = null;
    const outcome = await this.whileWaiting(() => this.ads.reward(placement));
    if (outcome === 'skipped') this.toast('看完视频才有奖励');
    if (outcome === 'failed') this.toast('视频没加载出来，稍后再试');
    return outcome === 'done';
  }

  async watchHold(): Promise<void> {
    if (!(await this.earn('hold_roof')) || !this.run) return;
    if (holdRoof(this.run)) {
      this.cavingAge = 0;
      this.sound.play('buy');
    }
  }

  async watchDouble(): Promise<void> {
    if (!(await this.earn('settle_double')) || !this.result || this.doubled) return;
    this.doubled = true;
    this.resultAge = 0;
    this.save.coins += this.result.coins;
    this.sound.play('cashout');
    this.persist(false);
  }

  async watchOffline(): Promise<void> {
    if (await this.earn('offline_double')) this.claimOffline(2);
  }

  async watchGoldShovel(): Promise<void> {
    if (!(await this.earn('gold_shovel'))) return;
    P.grantGoldShovel(this.save, this.now());
    this.sound.play('buy');
    this.persist(false);
  }

  /* ---------- 窝里 ---------- */

  claimOffline(multiplier: 1 | 2): void {
    const coins = P.claimOffline(this.save, multiplier);
    this.sound.play('cashout');
    this.toast(`到手 ${formatNumber(coins)} 萝卜币`);
    this.persist(false);
  }

  buyUpgrade(id: UpgradeId): void { this.afterBuy(P.buyUpgrade(this.save, id), '萝卜币不够，再挖一局'); }
  buyPerk(id: PerkId): void { this.afterBuy(P.buyPerk(this.save, id), '爪印不够，挖到 500 米可搬家换'); }

  private afterBuy(ok: boolean, reason: string): void {
    this.sound.play(ok ? 'buy' : 'deny');
    if (ok) this.persist(false);
    else this.toast(reason);
  }

  moveHouse(): void {
    const depth = this.save.bestDepth;
    const prints = P.moveHouse(this.save);
    if (prints === 0) return;
    this.analytics.track('move_house', { moves: this.save.moves, prints, best_depth: depth });
    this.sound.play('move');
    this.panel = 'move';
    this.toast(`搬好了，得到 ${prints} 枚爪印`);
    this.persist(false);
  }

  openPanel(panel: Panel): void {
    this.panel = panel;
    this.sound.play('tap');
  }

  toggleSound(): void {
    this.save.soundOn = !this.save.soundOn;
    this.sound.enabled = this.save.soundOn;
    this.sound.play('tap');
    this.persist(false);
  }

  toast(s: string): void { this.notice = { s, life: 2.4 }; }

  /* ---------- 输入与布局 ---------- */

  private layout(): void {
    const m = this.platform.metrics();
    const scale = Math.min(m.width / DESIGN_W, m.height / MIN_DESIGN_H);
    this.scale = scale;
    this.offsetX = (m.width - DESIGN_W * scale) / 2;
    this.ui.height = m.height / scale;
    this.ui.menuTop = m.menuTop / scale;
    this.ui.top = m.menuBottom / scale + 18;
    this.ui.bottom = this.ui.height - m.safeBottom / scale;
  }

  private toDesign(x: number, y: number): { x: number; y: number } {
    return { x: (x - this.offsetX) / this.scale, y: y / this.scale };
  }

  private touchStart(id: number, px: number, py: number): void {
    this.sound.unlock();
    const { x, y } = this.toDesign(px, py);
    if (this.ui.down(id, x, y)) return;
    const run = this.run;
    if (!run || run.status !== 'digging' || this.waitingAd) return;
    this.fingers.set(id, { x, y });
    this.sinceHoldDig = 0;
    if (this.smashUnder(run, x, y)) return;
    tapDig(run);
    this.digFeedback();
  }

  private digFeedback(): void {
    this.tutorial?.dig();
    this.sound.play('dig');
    const p = digPoint(this);
    this.fx.burst(p.x + (Math.random() * 120 - 60), p.y, 7, ['#C99A72', '#8A6A78', '#E0BE9A']);
  }

  /** 按住：维持干劲；手指滑到裂缝上就是一次重击 */
  private updateHold(run: Run, dt: number): void {
    run.holding = this.fingers.size > 0;
    if (!run.holding || run.status !== 'digging') return;
    for (const f of this.fingers.values()) this.smashUnder(run, f.x, f.y);
    this.sinceHoldDig += dt;
    if (this.sinceHoldDig < HOLD_DIG_GAP) return;
    this.sinceHoldDig = 0;
    this.digFeedback();
  }

  private smashUnder(run: Run, x: number, y: number): boolean {
    if (!run.crack) return false;
    const at = crackPoint(this, run, run.crack);
    if (Math.hypot(x - at.x, y - at.y) > CRACK_RADIUS) return false;
    this.smash(run, at.x, at.y);
    return true;
  }

  /** 点中裂缝的重击反馈；连击攒满时换成狂挖开场 */
  private smash(run: Run, x: number, y: number): void {
    const hit = hitCrack(run);
    if (!hit) return;
    this.tutorial?.hit();
    this.platform.vibrate();
    this.fx.ring(x, y, '#FFE08A');
    this.fx.burst(x, y, 22, ['#FFD66B', '#FFF3C4', '#C99A72', '#8A6A78'], 520);
    if (hit.frenzy) {
      this.sound.play('frenzy');
      this.fx.shake = 16;
      this.fx.ring(x, y, '#FFFFFF', 420);
      this.fx.pop(375, this.ui.height * 0.4, '狂挖！', '#FFD66B', 110);
    } else {
      this.sound.play('crack', hit.combo - 1);
      this.fx.shake = 7;
      this.fx.pop(x, y - 70, hit.combo > 1 ? `重击 ×${hit.combo}` : '重击！', '#FFE08A', 44 + hit.combo * 5);
    }
  }

  /* ---------- 每帧 ---------- */

  private frame(): void {
    if (this.hidden) return;
    const now = this.now();
    const dt = this.lastFrame ? Math.min(0.1, Math.max(0, (now - this.lastFrame) / 1000)) : 0;
    this.lastFrame = now;
    this.clock += dt;
    this.update(dt);
    this.draw();
  }

  private update(dt: number): void {
    const { run } = this;
    if (run && !this.waitingAd) {
      this.updateHold(run, dt);
      for (let i = 0; i < this.timeScale && run.status === 'digging'; i++) stepRun(run, dt);
      this.digPhase += dt * Math.min(3.2, 1 + (boostMultiplier(run) - 1) * 0.5);
      this.consumeEvents(run);
      this.tutorial?.update(run, dt);
      if (this.save.runsTotal === 0 && run.status === 'digging' && run.quake >= BALANCE.run.firstRunAutoCashout) {
        this.cashout();
        this.toast('快塌了，先替你收工！下局记得自己点');
      }
      if (run.status === 'caving') {
        this.cavingAge += dt;
        this.fx.dust(this.ui.width, 0, 2, 12);
        // 没有视频可看（已用过，或正式版没配广告位）就直接结算
        if (this.cavingAge > CAVING_DELAY && !this.offerHold(run)) this.endRun('collapse');
      }
    }
    if (this.result) this.resultAge += dt;
    this.fx.update(dt);
    if (this.notice && (this.notice.life -= dt) <= 0) this.notice = null;
    this.sinceSave += dt;
    if (this.sinceSave > AUTOSAVE_SECONDS) this.persist(false);
  }

  private offerHold(run: Run): boolean { return canHold(run) && this.ads.canReward('hold_roof'); }

  private consumeEvents(run: Run): void {
    for (const e of run.events) {
      switch (e.type) {
        case 'found': this.sound.play('found', e.loot.kind); this.announce(e.loot.kind); break;
        case 'flown': {
          const from = digPoint(this);
          this.sound.play('found', e.loot.kind + 4);
          this.fx.fly(e.loot.kind, from.x, from.y, 60, (this.ui.menuTop + this.ui.top - 18) / 2);
          this.announce(e.loot.kind);
          break;
        }
        case 'banked':
          this.sound.play('bank');
          this.fx.pop(150, this.ui.top + 170, `+${formatNumber(e.value)}`, '#FFE08A', 32);
          break;
        case 'tremor': this.jolt('tremor', 14, 26, 6); break;
        case 'alarm': this.jolt('alarm', 10, 10, 6); break;
        case 'collapse': this.jolt('collapse', 26, 70, 14); break;
      }
    }
    run.events.length = 0;
  }

  private announce(kind: number): void {
    if (this.seenKinds.has(kind)) return;
    this.seenKinds.add(kind);
    const p = digPoint(this);
    this.fx.ring(p.x, p.y, '#BFE3FF', 200);
    this.fx.pop(p.x, p.y - 190, `挖到${TREASURES[kind]!.name}！`, '#FFFFFF', 46);
  }

  private jolt(sound: 'tremor' | 'alarm' | 'collapse', shake: number, rocks: number, size: number): void {
    this.sound.play(sound);
    this.platform.vibrate();
    this.fx.shake = shake;
    this.fx.dust(this.ui.width, 0, rocks, size);
  }

  private draw(): void {
    const { ui, run, result } = this;
    const c = ui.c;
    const m = this.platform.metrics();
    c.setTransform(m.dpr, 0, 0, m.dpr, 0, 0);
    c.fillStyle = run ? soilColor(run.depth) : C.ink;
    c.fillRect(0, 0, m.width, m.height);
    const s = this.scale * m.dpr;
    c.setTransform(s, 0, 0, s, this.offsetX * m.dpr, 0);
    c.save();
    c.beginPath();
    c.rect(0, 0, ui.width, ui.height);
    c.clip();

    ui.begin();
    if (run) {
      drawRun(this, run);
      if (result) drawSettle(this, result, this.resultAge, this.doubled);
      else if (run.status === 'caving' && this.cavingAge > CAVING_DELAY) drawCaving(this, run);
      else this.tutorial?.draw(this, run);
    } else {
      drawNest(this);
      if (P.offlineCoins(this.save) > 0) drawOffline(this);
      else if (this.panel === 'move') drawMove(this);
      else if (this.panel === 'confirm-move') drawConfirmMove(this);
    }
    if (this.waitingAd) drawWaiting(this);
    this.drawNotice();
    c.restore();
  }

  private drawNotice(): void {
    if (!this.notice) return;
    const c = this.ui.c;
    const w = Math.min(690, textWidth(c, this.notice.s, 30) + 64);
    const y = this.ui.height * 0.46;
    c.globalAlpha = Math.min(1, this.notice.life * 3);
    fillRound(c, { x: 375 - w / 2, y: y - 40, w, h: 80 }, 40, C.ink);
    text(c, this.notice.s, 375, y, { size: 30, color: C.white, align: 'center', maxWidth: w - 40 });
    c.globalAlpha = 1;
  }
}
