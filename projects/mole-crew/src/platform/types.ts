/** 游戏对运行环境的全部要求。微信和浏览器各实现一份。 */
export interface ViewMetrics {
  /** 逻辑像素 */
  width: number;
  height: number;
  dpr: number;
  /** 右上角胶囊按钮的上下边，界面顶部据此避让 */
  menuTop: number;
  menuBottom: number;
  safeBottom: number;
}

export interface TouchPoint { id: number; x: number; y: number }

export interface TouchHandlers {
  start(p: TouchPoint): void;
  move(p: TouchPoint): void;
  end(p: TouchPoint): void;
  cancel(id: number): void;
}

/** done：看完；skipped：中途关闭；failed：没加载出来 */
export type AdOutcome = 'done' | 'skipped' | 'failed';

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
  /** sync 用于切后台：必须在进程被挂起前写完 */
  writeSave(key: string, value: string, sync: boolean): void;
  createAudio(): AudioContext | null;
  vibrate(): void;
  /** 正式版返回 true，此时不允许模拟广告 */
  isRelease: boolean;
  supportsRewarded: boolean;
  /** onShown 在广告真正展示时调用 */
  showRewarded(unitId: string, onShown: () => void): Promise<AdOutcome>;
  showInterstitial(unitId: string, onShown: () => void): Promise<AdOutcome>;
  showMockAd(label: string, onShown: () => void): Promise<AdOutcome>;
  report(event: string, data: Record<string, string | number>): void;
}
