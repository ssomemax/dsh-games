import { initSprites } from './render/pixel.ts';
/** 总控：串起存档、核心循环、春节日历、画面、广告、分享与打点。 */
import type { RewardedPlacement } from './config/ads.ts';
import type { FillingId, HelperId, TableDecorState, ToolId } from './config/balance.ts';
import { MIN_OFFLINE_POPUP_SECONDS, TOTAL_DUMPLINGS, VENUES } from './config/balance.ts';
import {
  markVenueInterstitialShown,
  shouldShowVenueInterstitial,
} from './core/adPolicy.ts';
import * as E from './core/economy.ts';
import { formatExact, formatNumber } from './core/format.ts';
import type { GameState } from './core/game.ts';
import {
  accrueOffline,
  activateRelativesBurst,
  activateSoup,
  activateToolTrial,
  addVisitor,
  buyHelperWithEvent,
  checkFestivalTriggers,
  claimCheckIn as applyCheckIn,
  claimLabaPorridge,
  claimOffline as applyOffline,
  claimQuest as applyQuest,
  claimXiaonianSweep,
  createGame,
  setTableDecor,
  stepGame,
  switchMode,
  tapMake,
} from './core/game.ts';
import type { PlayMode } from './core/save.ts';
import { parseSave, SAVE_KEY } from './core/save.ts';
import type { Platform } from './platform/types.ts';
import { PAL, fillRound, text, textWidth } from './render/draw.ts';
import { Fx } from './render/fx.ts';
import { renderCountdownCard, renderEndingPoster, renderGreetingCard } from './render/shareCard.ts';
import { drawVenueScene } from './render/venue.ts';
import { drawWorkbench } from './render/workbench.ts';
import { Ads } from './services/ads.ts';
import { Analytics } from './services/analytics.ts';
import { Sound } from './services/sound.ts';
import { drawActiveDrawer } from './ui/drawers.ts';
import type { DrawerTab } from './ui/hud.ts';
import { drawCountdownBand, drawTabBar, drawTopBar, drawVenueActionPill } from './ui/hud.ts';
import type { ModalState } from './ui/modals.ts';
import { drawModal, drawWaiting } from './ui/modals.ts';
import { Ui } from './ui/ui.ts';

const DESIGN_W = 750;
const MIN_DESIGN_H = 1200;
const AUTOSAVE_SECONDS = 10;

export class App {
  readonly platform: Platform;
  readonly ui: Ui;
  readonly fx = new Fx();
  readonly analytics: Analytics;
  readonly ads: Ads;
  readonly sound: Sound;
  readonly game: GameState;

  clock = 0;
  timeScale = 1;
  activeDrawer: DrawerTab | null = null;
  goodsVenueTab = 0;
  modal: ModalState = null;

  private modalQueue: Exclude<ModalState, null>[] = [];
  private holdingPointerId: number | null = null;
  private waitingAd = false;
  private hidden = false;
  private lastFrame = 0;
  private sinceSave = 0;
  private notice: { s: string; life: number } | null = null;
  private scale = 1;
  private offsetX = 0;
  private lastBench = { boardCenter: { x: 260, y: 1020 }, matCenter: { x: 600, y: 1060 } };

  constructor(platform: Platform) {
    initSprites((w, h) => platform.createTextureCanvas(w, h));
    this.platform = platform;
    this.ui = new Ui(platform.ctx);
    this.analytics = new Analytics(platform);
    this.ads = new Ads(platform, this.analytics);
    this.sound = new Sound(platform);

    const save = parseSave(platform.readSave(SAVE_KEY), platform.now());
    if (platform.launchFrom) addVisitor(save, platform.launchFrom);
    this.sound.enabled = save.soundOn;
    this.game = createGame(save, Math.floor(Math.random() * 2 ** 31));
    this.goodsVenueTab = E.currentVenueIndex(save.dumplingsMade);
  }

  start(): void {
    this.layout();
    this.platform.onResize(() => this.layout());
    this.platform.onTouch({
      start: (p) => this.touchStart(p.id, p.x, p.y),
      end: (p) => this.touchEnd(p.id, p.x, p.y),
      cancel: (id) => this.touchCancel(id),
    });
    this.platform.onHide(() => {
      this.hidden = true;
      this.holdingPointerId = null;
      this.persist(true);
    });
    this.platform.onShow(() => {
      this.hidden = false;
      this.lastFrame = 0;
      this.comeBack();
    });

    this.comeBack();
    checkFestivalTriggers(this.game, this.now());
    this.consumeEvents();
    this.analytics.track('session_start', {
      dumplings: Math.floor(this.game.save.dumplingsMade),
      venue: E.currentVenueIndex(this.game.save.dumplingsMade) + 1,
      join_day: this.game.save.joinDay,
    });
    this.persist(false);

    const loop = (): void => {
      this.platform.frame(loop);
      this.frame();
    };
    this.platform.frame(loop);
  }

  now(): number {
    return this.platform.now();
  }

  private persist(sync: boolean): void {
    const now = this.now();
    this.game.save.lastSeen = now;
    if (now > this.game.save.maxSeenTime) this.game.save.maxSeenTime = now;
    this.platform.writeSave(SAVE_KEY, JSON.stringify(this.game.save), sync);
    this.sinceSave = 0;
  }

  private comeBack(): void {
    const now = this.now();
    const before = this.game.save.offlineSeconds;
    accrueOffline(this.game.save, now);
    const added = this.game.save.offlineSeconds - before;
    if (added >= MIN_OFFLINE_POPUP_SECONDS) {
      const est = E.offlineEstimate(this.game.save);
      if (est.dumplings > 0) {
        this.analytics.track('offline_return', {
          seconds: Math.round(this.game.save.offlineSeconds),
          dumplings: est.dumplings,
          doubled: 0,
        });
      }
    }
    checkFestivalTriggers(this.game, now);
    this.consumeEvents();
  }

  toast(s: string): void {
    this.notice = { s, life: 2.2 };
  }

  toggleSound(): void {
    this.game.save.soundOn = !this.game.save.soundOn;
    this.sound.enabled = this.game.save.soundOn;
    this.sound.play('tap');
    this.persist(false);
  }

  toggleVibrate(): void {
    this.game.save.vibrateOn = !this.game.save.vibrateOn;
    this.sound.play('tap');
    this.persist(false);
  }

  toggleDrawer(tab: DrawerTab | null): void {
    this.holdingPointerId = null;
    this.activeDrawer = this.activeDrawer === tab ? null : tab;
    this.sound.play('tap');
  }

  switchPlayMode(mode: PlayMode): void {
    if (switchMode(this.game, mode, this.now())) {
      this.activeDrawer = null;
      this.sound.play('tap');
    }
  }

  private hasBlockingModal(): boolean {
    const { save } = this.game;
    if (!save.seenOpening) return true;
    if (save.offlineSeconds >= MIN_OFFLINE_POPUP_SECONDS && E.offlineEstimate(save).dumplings > 0) {
      return true;
    }
    return this.modal !== null || this.waitingAd;
  }

  /* ---------- 购买与系统操作 ---------- */

  buyTechnique(): void {
    this.afterBuy(E.buyTechnique(this.game.save), '年味值不够，再包几个饺子');
  }

  buyHelper(id: HelperId): void {
    this.afterBuy(buyHelperWithEvent(this.game, id), '年味值不够，再包几个饺子');
  }

  buyTool(id: ToolId): void {
    this.afterBuy(E.buyTool(this.game.save, id), '年味值不够，先攒一攒');
  }

  buyOfflineCap(): void {
    this.afterBuy(E.buyOfflineCap(this.game.save), '年味值不够升级离线上限');
  }

  selectFilling(id: FillingId): void {
    if (E.selectFilling(this.game.save, id)) {
      this.sound.play('tap');
      this.toast(`换成${E.currentFillingDef(this.game.save).name}馅！`);
      this.persist(false);
    }
  }

  private afterBuy(ok: boolean, reason: string): void {
    this.sound.play(ok ? 'buy' : 'deny');
    if (ok) {
      this.consumeEvents();
      this.persist(false);
    } else {
      this.toast(reason);
    }
  }

  claimCheckIn(): void {
    const res = applyCheckIn(this.game.save, this.now());
    if (!res) return;
    this.sound.play('buy');
    this.toast(
      res.glasses
        ? '第 7 天签到：拿到奶奶的老花镜（点按 +10%）'
        : `签到第 ${res.day} 天：年味值 +${formatNumber(res.nianwei)}`,
    );
    this.persist(false);
  }

  claimQuest(index: number): void {
    const reward = applyQuest(this.game.save, index);
    if (reward <= 0) return;
    this.sound.play('buy');
    this.toast(`完成小委托：年味值 +${formatNumber(reward)}`);
    this.persist(false);
  }

  claimOffline(multiplier: 1 | 2): void {
    const res = applyOffline(this.game, multiplier, this.now());
    this.sound.play('buy');
    if (res.dumplings > 0) {
      this.toast(`收下 ${formatNumber(res.dumplings)} 个饺子，年味值 +${formatNumber(res.nianwei)}`);
    }
    this.consumeEvents();
    this.persist(false);
  }

  claimLaba(): void {
    if (claimLabaPorridge(this.game.save, this.now())) {
      this.sound.play('buy');
      this.toast('腊八粥喝下肚，3 分钟全员速度 ×2！');
      this.persist(false);
    }
    this.dismissModal();
  }

  claimXiaonian(): void {
    const item = claimXiaonianSweep(this.game.save, this.now());
    if (item) {
      this.sound.play('goods');
      this.toast(`收下${item.name}，年味值永久 +2%`);
      this.persist(false);
    }
    this.dismissModal();
  }

  setDecor(key: keyof TableDecorState, value: number): void {
    setTableDecor(this.game.save, key, value);
    this.sound.play('tap');
    this.persist(false);
  }

  /* ---------- 激励视频与插屏 ---------- */

  private async whileWaiting<T>(job: () => Promise<T>): Promise<T> {
    this.waitingAd = true;
    this.holdingPointerId = null;
    try {
      return await job();
    } finally {
      this.waitingAd = false;
    }
  }

  private async earn(placement: RewardedPlacement): Promise<boolean> {
    if (this.waitingAd) return false;
    const outcome = await this.whileWaiting(() => this.ads.reward(placement));
    if (outcome === 'skipped') this.toast('看完视频才能领奖励');
    if (outcome === 'failed') this.toast('视频暂未加载出来，稍后再试');
    return outcome === 'done';
  }

  async watchOfflineDouble(): Promise<void> {
    if (!(await this.earn('offline_double'))) return;
    const est = E.offlineEstimate(this.game.save);
    this.analytics.track('offline_return', {
      seconds: Math.round(this.game.save.offlineSeconds),
      dumplings: est.dumplings,
      doubled: 1,
    });
    this.claimOffline(2);
  }

  async watchSoup(): Promise<void> {
    if (!(await this.earn('grandma_soup'))) return;
    if (activateSoup(this.game.save, this.now())) {
      this.sound.play('ingot');
      this.toast('喝碗奶奶的饺子汤，3 分钟速度翻倍！');
      this.persist(false);
    }
  }

  async watchRelatives(): Promise<void> {
    if (!(await this.earn('call_relatives'))) return;
    const nw = activateRelativesBurst(this.game, this.now());
    if (nw > 0) {
      this.sound.play('buy');
      this.toast(`亲戚们搭把手！年味值 +${formatNumber(nw)}`);
      this.persist(false);
    }
  }

  async watchToolTrial(id: ToolId): Promise<void> {
    if (!(await this.earn('tool_trial'))) return;
    if (activateToolTrial(this.game.save, id, this.now())) {
      this.sound.play('buy');
      this.toast('新工具已借来试用 10 分钟');
      this.persist(false);
    }
  }

  /* ---------- 弹窗与分享 ---------- */

  private enqueueModal(m: Exclude<ModalState, null>): void {
    if (!this.modal) {
      this.modal = m;
      this.holdingPointerId = null;
    } else if (!this.modalQueue.some((q) => q.kind === m.kind)) {
      this.modalQueue.push(m);
    }
  }

  dismissOpening(): void {
    this.game.save.seenOpening = true;
    this.sound.play('tap');
    this.persist(false);
  }

  dismissModal(): void {
    this.sound.play('tap');
    this.modal = this.modalQueue.shift() ?? null;
  }

  openWaitFeastModal(): void {
    this.activeDrawer = null;
    this.modal = { kind: 'feast_waiting' };
    this.sound.play('tap');
  }

  async confirmVenueClear(venueIndex: number): Promise<void> {
    this.dismissModal();
    this.goodsVenueTab = Math.min(VENUES.length - 1, venueIndex + 1);
    const now = this.now();
    if (shouldShowVenueInterstitial(this.game.save, venueIndex, now)) {
      const outcome = await this.whileWaiting(() => this.ads.interstitial());
      if (outcome !== 'failed') markVenueInterstitialShown(this.game.save, this.now());
    }
    this.persist(false);
  }

  confirmFeastOpen(): void {
    this.game.save.seenFeast = true;
    this.sound.play('ending');
    this.analytics.track('nye_feast', {
      online_at_feast: 1,
      dumplings: TOTAL_DUMPLINGS,
    });
    this.dismissModal();
    this.persist(false);
  }

  openGreetingCard(kind: string): void {
    const made = Math.floor(this.game.save.dumplingsMade);
    const title = `我们家已经包了 ${formatExact(made)} 个饺子，奶奶还嫌少！`;
    const surface = renderGreetingCard(this.platform, this.game.save, this.now());
    this.platform.shareCard(title, surface);
    this.analytics.track('share_card', { kind, dumplings: made });
  }

  openCountdownCard(): void {
    const remain = Math.max(0, TOTAL_DUMPLINGS - Math.floor(this.game.save.dumplingsMade));
    const title = remain > 0 ? `除夕开席还差 ${formatExact(remain)} 个饺子，快来帮忙！` : '一亿个饺子备齐，就等除夕八点开席！';
    const surface = renderCountdownCard(this.platform, this.game.save, this.now());
    this.platform.shareCard(title, surface);
    this.analytics.track('share_card', { kind: 'countdown', dumplings: Math.floor(this.game.save.dumplingsMade) });
  }

  openEndingPoster(): void {
    const title = '一亿个饺子除夕开席：每个今年回不了家的人，都该有一碗！';
    const surface = renderEndingPoster(this.platform);
    this.platform.shareCard(title, surface);
    this.analytics.track('share_card', { kind: 'ending_feast', dumplings: TOTAL_DUMPLINGS });
  }

  /* ---------- 输入与布局 ---------- */

  private layout(): void {
    const m = this.platform.metrics();
    const scale = Math.min(m.width / DESIGN_W, m.height / MIN_DESIGN_H);
    this.scale = scale;
    this.offsetX = (m.width - DESIGN_W * scale) / 2;
    this.ui.height = m.height / scale;
    const belowMenu = (m.menuLeft ?? m.width - 104) < this.offsetX + 516 * scale;
    this.ui.menuTop = Math.max(belowMenu ? m.menuBottom + 3 : m.menuTop, m.safeTop) / scale;
    this.ui.top = Math.max(m.menuBottom / scale, this.ui.menuTop + 56) + 12;
    this.ui.bottom = this.ui.height - m.safeBottom / scale;
  }

  private toDesign(x: number, y: number): { x: number; y: number } {
    return { x: (x - this.offsetX) / this.scale, y: y / this.scale };
  }

  private touchStart(id: number, px: number, py: number): void {
    this.sound.unlock();
    const { x, y } = this.toDesign(px, py);
    if (this.ui.down(id, x, y)) return;
    if (this.hasBlockingModal() || this.activeDrawer !== null) return;

    this.holdingPointerId = id;
    if (tapMake(this.game, this.now())) {
      this.consumeEvents();
    }
  }

  private touchEnd(id: number, px: number, py: number): void {
    if (this.holdingPointerId === id) this.holdingPointerId = null;
    const { x, y } = this.toDesign(px, py);
    this.ui.up(id, x, y);
  }

  private touchCancel(id: number): void {
    if (this.holdingPointerId === id) this.holdingPointerId = null;
    this.ui.cancel(id);
  }

  /* ---------- 主循环与事件 ---------- */

  private frame(): void {
    if (this.hidden) return;
    const now = this.now();
    const dt = this.lastFrame ? Math.min(0.1, Math.max(0, (now - this.lastFrame) / 1000)) : 0;
    this.lastFrame = now;
    this.clock += dt;
    this.update(dt, now);
    this.draw(now);
  }

  private update(dt: number, now: number): void {
    const holding = this.holdingPointerId !== null && !this.hasBlockingModal() && this.activeDrawer === null;
    if (!this.hasBlockingModal()) {
      for (let i = 0; i < this.timeScale; i++) {
        stepGame(this.game, dt, now, holding);
      }
      this.consumeEvents();
    }
    this.fx.update(dt);
    if (this.notice && (this.notice.life -= dt) <= 0) this.notice = null;

    this.sinceSave += dt;
    if (this.sinceSave >= AUTOSAVE_SECONDS) {
      this.persist(false);
    }
  }

  private consumeEvents(): void {
    const events = this.game.events;
    if (events.length === 0) return;
    const boardPos = this.lastBench.boardCenter;
    const matPos = this.lastBench.matCenter;
    const filling = E.currentFillingDef(this.game.save);

    for (const e of events) {
      switch (e.type) {
        case 'step': {
          const soundName = e.stage === 0 ? 'roll' : e.stage === 1 ? 'fill' : 'pinch';
          this.sound.play(soundName, this.game.comboCount);
          this.fx.burst(boardPos.x, boardPos.y, 4, ['#FFFDF7', filling.rimColor, PAL.gold], 130);
          break;
        }
        case 'dumpling_done': {
          const soundName = e.isCoin ? 'coin' : e.isIngot ? 'ingot' : 'pinch';
          this.sound.play(soundName, e.combo);
          if (this.game.save.vibrateOn) this.platform.vibrate('light');
          const kind =
            this.game.mode === 'lantern'
              ? 'tangyuan'
              : e.isCoin
                ? 'coin'
                : e.isIngot
                  ? 'ingot'
                  : 'normal';
          this.fx.flyDumpling(
            boardPos.x,
            boardPos.y,
            matPos.x,
            matPos.y,
            filling.rimColor,
            filling.doughTint,
            kind,
          );
          if (e.isCoin) {
            this.fx.pop(boardPos.x, boardPos.y - 46, `福字铜钱×8 +${formatNumber(e.nianwei)}`, PAL.gold, 28);
          } else if (e.isIngot) {
            this.fx.pop(boardPos.x, boardPos.y - 46, `元宝饺×3 +${formatNumber(e.nianwei)}`, PAL.gold, 26);
          } else {
            this.fx.pop(
              boardPos.x + (Math.random() * 40 - 20),
              boardPos.y - 34,
              `+${formatNumber(e.nianwei)}`,
              PAL.red,
              22,
            );
          }
          break;
        }
        case 'mat_full':
          this.sound.play('mat_full');
          this.fx.pop(matPos.x, matPos.y - 38, `满帘入库！第 ${e.totalMats} 帘`, PAL.leafDark, 22);
          break;
        case 'goods':
          this.sound.play('goods');
          this.analytics.track('goods_find', {
            id: e.item.id,
            count: this.game.save.discoveredGoods.length,
          });
          this.enqueueModal({ kind: 'goods', item: e.item });
          break;
        case 'milestone':
          this.enqueueModal({ kind: 'milestone', count: e.count });
          break;
        case 'venue_clear':
          this.sound.play('venue_clear');
          this.analytics.track('venue_clear', {
            venue: e.venueIndex + 1,
            dumplings: Math.floor(this.game.save.dumplingsMade),
          });
          this.enqueueModal({ kind: 'venue_clear', venueIndex: e.venueIndex });
          break;
        case 'helper_graduate':
          this.sound.play('venue_clear');
          this.toast(`帮手 Lv.${e.level} 出师，手速 ×1.5！`);
          break;
        case 'feast_waiting':
          this.enqueueModal({ kind: 'feast_waiting' });
          break;
        case 'feast_open':
          this.sound.play('ending');
          this.enqueueModal({ kind: 'feast_open' });
          break;
        case 'festival_laba':
          this.enqueueModal({ kind: 'festival_laba' });
          break;
        case 'festival_xiaonian':
          this.enqueueModal({ kind: 'festival_xiaonian' });
          break;
        case 'side_clear':
          this.sound.play('venue_clear');
          this.enqueueModal({ kind: 'side_clear', mode: e.mode });
          break;
      }
    }
    events.length = 0;
  }

  private draw(now: number): void {
    const { ui, game } = this;
    const c = ui.c;
    const m = this.platform.metrics();

    c.setTransform(m.dpr, 0, 0, m.dpr, 0, 0);
    c.fillStyle = PAL.wall;
    c.fillRect(0, 0, m.width, m.height);

    const s = this.scale * m.dpr;
    c.setTransform(s, 0, 0, s, this.offsetX * m.dpr, 0);
    c.save();
    c.beginPath();
    c.rect(0, 0, ui.width, ui.height);
    c.clip();

    c.imageSmoothingEnabled = false;
    ui.begin();

    const roomTop = ui.top + 4;
    const tabBarY = ui.bottom - 98;
    const bandH = 122;
    const roomH = Math.max(360, Math.round((tabBarY - roomTop - bandH - 28) * 0.56));
    const roomRect = { x: 0, y: roomTop, w: ui.width, h: roomH };
    const bandRect = { x: 18, y: roomTop + roomH + 10, w: ui.width - 36, h: bandH };
    const benchY = bandRect.y + bandRect.h + 10;
    const benchRect = { x: 18, y: benchY, w: ui.width - 36, h: Math.max(200, tabBarY - benchY - 10) };

    drawVenueScene(c, roomRect, game, now, this.clock);
    drawTopBar(this);
    drawVenueActionPill(this, roomTop);
    drawCountdownBand(this, bandRect);
    this.lastBench = drawWorkbench(
      ui,
      benchRect,
      game,
      now,
      this.clock,
      this.ads.canReward('grandma_soup'),
      () => void this.watchSoup(),
    );

    this.fx.draw(c);
    drawTabBar(this, tabBarY);
    drawActiveDrawer(this, tabBarY);
    drawModal(this);
    if (this.waitingAd) drawWaiting(this);
    this.drawNotice();

    c.restore();
  }

  private drawNotice(): void {
    if (!this.notice) return;
    const c = this.ui.c;
    const w = Math.min(690, textWidth(c, this.notice.s, 25) + 56);
    const y = this.ui.height * 0.44;
    c.globalAlpha = Math.min(1, this.notice.life * 3);
    fillRound(c, { x: 375 - w / 2, y: y - 34, w, h: 68 }, 34, PAL.ink);
    text(c, this.notice.s, 375, y, {
      size: 25,
      color: PAL.paper,
      align: 'center',
      maxWidth: w - 36,
    });
    c.globalAlpha = 1;
  }
}
