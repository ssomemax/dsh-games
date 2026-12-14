/** 总控：串起存档、核心循环、画面、广告、分享与打点。 */
import type { RewardedPlacement } from './config/ads.ts';
import type { FamilyId, ToolId } from './config/balance.ts';
import { MIN_OFFLINE_POPUP_SECONDS, TOTAL_BAGS } from './config/balance.ts';
import type { EndingDef, EndingId } from './config/dialogue.ts';
import {
  markRoomInterstitialShown,
  shouldShowRoomInterstitial,
} from './core/adPolicy.ts';
import * as E from './core/economy.ts';
import { formatNumber } from './core/format.ts';
import type { GameState } from './core/game.ts';
import {
  accrueOffline,
  activateHelperBurst,
  activateSnack,
  activateToolTrial,
  buyFamilyWithEvent,
  chooseEnding as setEnding,
  claimCheckIn as applyCheckIn,
  claimOffline as applyOffline,
  claimQuest as applyQuest,
  createGame,
  stepGame,
  tapFold,
} from './core/game.ts';
import { parseSave, SAVE_KEY } from './core/save.ts';
import type { Platform } from './platform/types.ts';
import { PAL, fillRound, text, textWidth } from './render/draw.ts';
import { Fx } from './render/fx.ts';
import { drawRoomScene } from './render/room.ts';
import { renderEndingPoster, renderProgressShareCard } from './render/shareCard.ts';
import { drawWorkbench } from './render/workbench.ts';
import { Ads } from './services/ads.ts';
import { Analytics } from './services/analytics.ts';
import { Sound } from './services/sound.ts';
import type { DrawerTab } from './ui/hud.ts';
import { drawCountdownBand, drawTabBar, drawTopBar } from './ui/hud.ts';
import { drawActiveDrawer } from './ui/drawers.ts';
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
  collectionRoomTab = 0;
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
  private lastBench = { bagCenter: { x: 260, y: 1020 }, boxCenter: { x: 600, y: 1060 } };

  constructor(platform: Platform) {
    this.platform = platform;
    this.ui = new Ui(platform.ctx);
    this.analytics = new Analytics(platform);
    this.ads = new Ads(platform, this.analytics);
    this.sound = new Sound(platform);

    const save = parseSave(platform.readSave(SAVE_KEY), platform.now());
    this.sound.enabled = save.soundOn;
    this.game = createGame(save, Math.floor(Math.random() * 2 ** 31));
    this.collectionRoomTab = E.currentRoomIndex(save.bagsFolded);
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
    this.analytics.track('session_start', {
      bags: Math.floor(this.game.save.bagsFolded),
      room: E.currentRoomIndex(this.game.save.bagsFolded) + 1,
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
    this.game.save.lastSeen = this.now();
    this.platform.writeSave(SAVE_KEY, JSON.stringify(this.game.save), sync);
    this.sinceSave = 0;
  }

  private comeBack(): void {
    const before = this.game.save.offlineSeconds;
    accrueOffline(this.game.save, this.now());
    const added = this.game.save.offlineSeconds - before;
    if (added >= MIN_OFFLINE_POPUP_SECONDS) {
      const est = E.offlineEstimate(this.game.save);
      if (est.bags > 0) {
        this.analytics.track('offline_return', {
          seconds: Math.round(this.game.save.offlineSeconds),
          bags: est.bags,
          doubled: 0,
        });
      }
    }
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

  private hasBlockingModal(): boolean {
    const { save } = this.game;
    if (save.offlineSeconds >= MIN_OFFLINE_POPUP_SECONDS && E.offlineEstimate(save).bags > 0) {
      return true;
    }
    return this.modal !== null || this.waitingAd;
  }

  /* ---------- 购买与系统操作 ---------- */

  buyTechnique(): void {
    this.afterBuy(E.buyTechnique(this.game.save), '整理值不够，再叠几个袋子');
  }

  buyFamily(id: FamilyId): void {
    this.afterBuy(buyFamilyWithEvent(this.game, id), '整理值不够，再叠几个袋子');
  }

  buyTool(id: ToolId): void {
    this.afterBuy(E.buyTool(this.game.save, id), '整理值不够，先攒一攒');
  }

  buyOfflineCap(): void {
    this.afterBuy(E.buyOfflineCap(this.game.save), '整理值不够升级离线上限');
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
        ? `第 7 天签到：拿到外婆老花镜（点按 +10%）`
        : `签到第 ${res.day} 天：整理值 +${formatNumber(res.tidy)}`,
    );
    this.persist(false);
  }

  claimQuest(index: number): void {
    const reward = applyQuest(this.game.save, index);
    if (reward <= 0) return;
    this.sound.play('buy');
    this.toast(`完成小委托：整理值 +${formatNumber(reward)}`);
    this.persist(false);
  }

  claimOffline(multiplier: 1 | 2): void {
    const res = applyOffline(this.game, multiplier);
    this.sound.play('buy');
    if (res.bags > 0) {
      this.toast(`收下 ${formatNumber(res.bags)} 个袋子，整理值 +${formatNumber(res.tidy)}`);
    }
    this.consumeEvents();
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
      bags: est.bags,
      doubled: 1,
    });
    this.claimOffline(2);
  }

  async watchSnack(): Promise<void> {
    if (!(await this.earn('grandma_snack'))) return;
    if (activateSnack(this.game.save, this.now())) {
      this.sound.play('perfect');
      this.toast('吃块外婆的点心，3 分钟速度翻倍！');
      this.persist(false);
    }
  }

  async watchHelper(): Promise<void> {
    if (!(await this.earn('call_helper'))) return;
    const tidy = activateHelperBurst(this.game, this.now());
    if (tidy > 0) {
      this.sound.play('buy');
      this.toast(`外援帮忙！整理值 +${formatNumber(tidy)}`);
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
    } else {
      this.modalQueue.push(m);
    }
  }

  dismissModal(): void {
    this.sound.play('tap');
    this.modal = this.modalQueue.shift() ?? null;
  }

  async confirmRoomClear(roomIndex: number): Promise<void> {
    this.dismissModal();
    this.collectionRoomTab = Math.min(5, roomIndex + 1);
    const now = this.now();
    if (shouldShowRoomInterstitial(this.game.save, roomIndex, now)) {
      const outcome = await this.whileWaiting(() => this.ads.interstitial());
      if (outcome !== 'failed') markRoomInterstitialShown(this.game.save, this.now());
    }
    this.persist(false);
  }

  chooseEnding(id: EndingId): void {
    setEnding(this.game.save, id);
    this.modal = { kind: 'ending', chosen: id };
    this.sound.play('ending');
    this.analytics.track('ending_choose', { ending: id });
    this.persist(false);
  }

  resetEndingChoice(): void {
    this.modal = { kind: 'ending', chosen: null };
    this.sound.play('tap');
  }

  openShareCard(kind: string): void {
    const folded = Math.floor(this.game.save.bagsFolded);
    const remain = Math.max(0, TOTAL_BAGS - folded);
    const title = `我替外婆叠了 ${folded.toLocaleString('en-US')} 个塑料袋，还剩 ${remain.toLocaleString('en-US')} 个！`;
    const surface = renderProgressShareCard(this.platform, this.game.save);
    this.platform.shareCard(title, surface);
    this.analytics.track('share_card', { kind, bags: folded });
  }

  openEndingPoster(def: EndingDef): void {
    const title = `一百万个塑料袋全部叠完！我选择了「${def.title}」`;
    const surface = renderEndingPoster(this.platform, def);
    this.platform.shareCard(title, surface);
    this.analytics.track('share_card', { kind: `ending_${def.id}`, bags: TOTAL_BAGS });
  }

  /* ---------- 输入与布局 ---------- */

  private layout(): void {
    const m = this.platform.metrics();
    const scale = Math.min(m.width / DESIGN_W, m.height / MIN_DESIGN_H);
    this.scale = scale;
    this.offsetX = (m.width - DESIGN_W * scale) / 2;
    this.ui.height = m.height / scale;
    this.ui.menuTop = m.menuTop / scale;
    this.ui.top = m.menuBottom / scale + 12;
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
    if (tapFold(this.game, this.now())) {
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
    const bagPos = this.lastBench.bagCenter;
    const boxPos = this.lastBench.boxCenter;

    for (const e of events) {
      switch (e.type) {
        case 'fold': {
          const soundName = e.isBig ? 'big_bag' : e.stage === 0 ? 'fold1' : e.stage === 1 ? 'fold2' : 'fold3';
          this.sound.play(soundName, this.game.comboCount);
          this.fx.burst(bagPos.x, bagPos.y, 4, ['#FFFDF7', '#E04D42', '#F0B43C'], 140);
          break;
        }
        case 'bag_done': {
          this.sound.play(e.perfect ? 'perfect' : 'fold3', e.combo);
          if (this.game.save.vibrateOn) this.platform.vibrate('light');
          this.fx.flyTriangle(
            bagPos.x,
            bagPos.y,
            boxPos.x,
            boxPos.y,
            e.isBig ? '#3162A6' : e.perfect ? PAL.gold : '#FFFDF7',
            e.isBig,
          );
          if (e.perfect) {
            this.fx.pop(bagPos.x, bagPos.y - 46, `完美×3 +${formatNumber(e.tidy)}`, PAL.gold, 28);
          } else if (e.isBig) {
            this.fx.pop(bagPos.x, bagPos.y - 46, `大编织袋 ×10`, '#3162A6', 28);
          } else {
            this.fx.pop(bagPos.x + (Math.random() * 40 - 20), bagPos.y - 36, `+${formatNumber(e.tidy)}`, PAL.terracotta, 24);
          }
          break;
        }
        case 'box_full':
          this.sound.play('box_full');
          this.fx.pop(boxPos.x, boxPos.y - 40, `满箱！第 ${e.totalBoxes} 箱`, PAL.leafDark, 24);
          break;
        case 'heirloom':
          this.sound.play('heirloom');
          this.analytics.track('heirloom_find', {
            id: e.item.id,
            count: this.game.save.discoveredHeirlooms.length,
          });
          this.enqueueModal({ kind: 'heirloom', item: e.item });
          break;
        case 'milestone':
          this.enqueueModal({ kind: 'milestone', count: e.count });
          break;
        case 'room_clear':
          this.sound.play('room_clear');
          this.analytics.track('room_clear', {
            room: e.roomIndex + 1,
            bags: Math.floor(this.game.save.bagsFolded),
          });
          this.enqueueModal({ kind: 'room_clear', roomIndex: e.roomIndex });
          break;
        case 'family_graduate':
          this.sound.play('room_clear');
          this.toast('家人叠袋手艺出师，速度 ×1.5！');
          break;
        case 'ending_ready':
          this.enqueueModal({ kind: 'ending', chosen: this.game.save.selectedEnding });
          break;
      }
    }
    events.length = 0;
  }

  private draw(now: number): void {
    const { ui, game } = appCtx(this);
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

    ui.begin();

    const roomTop = ui.top + 4;
    const tabBarY = ui.bottom - 98;
    const bandH = 122;
    const roomH = Math.max(360, Math.round((tabBarY - roomTop - bandH - 28) * 0.56));
    const roomRect = { x: 0, y: roomTop, w: ui.width, h: roomH };
    const bandRect = { x: 18, y: roomTop + roomH + 10, w: ui.width - 36, h: bandH };
    const benchY = bandRect.y + bandRect.h + 10;
    const benchRect = { x: 18, y: benchY, w: ui.width - 36, h: Math.max(200, tabBarY - benchY - 10) };

    drawRoomScene(c, roomRect, game, now, this.clock);
    drawTopBar(this);
    drawCountdownBand(this, bandRect);
    this.lastBench = drawWorkbench(
      ui,
      benchRect,
      game,
      now,
      this.clock,
      this.ads.canReward('grandma_snack'),
      () => void this.watchSnack(),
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
    const w = Math.min(690, textWidth(c, this.notice.s, 26) + 56);
    const y = this.ui.height * 0.44;
    c.globalAlpha = Math.min(1, this.notice.life * 3);
    fillRound(c, { x: 375 - w / 2, y: y - 34, w, h: 68 }, 34, PAL.ink);
    text(c, this.notice.s, 375, y, {
      size: 26,
      color: PAL.paper,
      align: 'center',
      maxWidth: w - 36,
    });
    c.globalAlpha = 1;
  }
}

function appCtx(app: App): App {
  return app;
}
