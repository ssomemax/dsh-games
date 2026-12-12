/** 只声明本项目用到的微信小游戏 API。 */
interface WxTouchEvent {
  changedTouches: { identifier: number; clientX: number; clientY: number }[];
}

export interface WxRewardedAd {
  load(): Promise<void>;
  show(): Promise<void>;
  onClose(cb: (res?: { isEnded?: boolean }) => void): void;
  onError(cb: (err: { errCode?: number; errMsg?: string }) => void): void;
}

export interface WxInterstitialAd {
  load(): Promise<void>;
  show(): Promise<void>;
  onClose(cb: () => void): void;
  onError(cb: (err: { errCode?: number; errMsg?: string }) => void): void;
}

export interface WxCanvas {
  width: number;
  height: number;
  getContext(type: '2d'): CanvasRenderingContext2D;
  toTempFilePathSync?(o: { fileType?: string; destWidth?: number; destHeight?: number }): string;
}

export interface Wx {
  createCanvas(): WxCanvas;
  createOffscreenCanvas?(o: { type: '2d'; width: number; height: number }): WxCanvas;
  getSystemInfoSync(): {
    windowWidth: number;
    windowHeight: number;
    pixelRatio: number;
    statusBarHeight?: number;
    safeArea?: { bottom: number };
  };
  getMenuButtonBoundingClientRect?(): { top: number; bottom: number };
  getAccountInfoSync?(): { miniProgram: { envVersion?: 'develop' | 'trial' | 'release' } };
  getLaunchOptionsSync?(): { query?: Record<string, string | undefined> };
  onTouchStart(cb: (e: WxTouchEvent) => void): void;
  onTouchEnd(cb: (e: WxTouchEvent) => void): void;
  onTouchCancel(cb: (e: WxTouchEvent) => void): void;
  onShow(cb: () => void): void;
  onHide(cb: () => void): void;
  onWindowResize?(cb: () => void): void;
  getStorageSync(key: string): unknown;
  setStorageSync(key: string, value: string): void;
  setStorage(o: { key: string; data: string; fail?: (e: { errMsg: string }) => void }): void;
  createWebAudioContext?(): AudioContext;
  vibrateShort?(o: { type: 'light' | 'medium' | 'heavy'; fail?: () => void }): void;
  createRewardedVideoAd?(o: { adUnitId: string }): WxRewardedAd;
  createInterstitialAd?(o: { adUnitId: string }): WxInterstitialAd;
  showModal(o: {
    title: string;
    content: string;
    confirmText: string;
    cancelText: string;
    success(res: { confirm: boolean }): void;
    fail(): void;
  }): void;
  showShareMenu?(o: { withShareTicket?: boolean }): void;
  onShareAppMessage?(cb: () => { title: string; imageUrl?: string }): void;
  shareAppMessage?(o: { title: string; imageUrl?: string }): void;
  setUserCloudStorage?(o: { KVDataList: { key: string; value: string }[]; fail?: () => void }): void;
  reportEvent?(id: string, data: Record<string, string | number>): void;
}
