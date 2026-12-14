/** 运行环境抽象：微信小游戏与浏览器各实现一份。 */

export interface ViewMetrics {
  width: number;
  height: number;
  dpr: number;
  menuLeft?: number;
  menuTop: number;
  menuBottom: number;
  /** 刘海、灵动岛、状态栏的下沿，按钮不得高于它。 */
  safeTop: number;
  safeBottom: number;
}

export interface TouchPoint {
  id: number;
  x: number;
  y: number;
}

export interface TouchHandlers {
  start(p: TouchPoint): void;
  end(p: TouchPoint): void;
  cancel(id: number): void;
}

export type AdOutcome = 'done' | 'skipped' | 'failed';

export interface OffscreenSurface {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  raw: unknown;
}

export interface Platform {
  ctx: CanvasRenderingContext2D;
  metrics(): ViewMetrics;
  onResize(cb: () => void): void;
  onTouch(handlers: TouchHandlers): void;
  onShow(cb: () => void): void;
  onHide(cb: () => void): void;
  now(): number;
  frame(cb: () => void): void;
  readSave(key: string): unknown;
  writeSave(key: string, value: string, sync: boolean): void;
  createAudio(): AudioContext | null;
  vibrate(style: 'light' | 'medium'): void;
  isRelease: boolean;
  supportsRewarded: boolean;
  launchFrom: string | null;
  showRewarded(unitId: string, onShown: () => void): Promise<AdOutcome>;
  showInterstitial(unitId: string, onShown: () => void): Promise<AdOutcome>;
  showMockAd(label: string, onShown: () => void): Promise<AdOutcome>;
  createTextureCanvas(width: number, height: number): OffscreenSurface | null;
  createOffscreenCanvas(width: number, height: number): OffscreenSurface | null;
  shareCard(title: string, surface: OffscreenSurface | null): void;
  report(event: string, data: Record<string, string | number>): void;
}
