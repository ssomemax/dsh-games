import { AD_LOAD_TIMEOUT_MS } from '../config/ads.ts';
import type { AdOutcome, OffscreenSurface, Platform, ViewMetrics } from './types.ts';
import type { Wx, WxCanvas, WxInterstitialAd, WxRewardedAd } from './wx-types.ts';

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('广告加载超时')), ms);
    p.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e) => {
        clearTimeout(timer);
        reject(e);
      },
    );
  });
}

export function createWxPlatform(wx: Wx): Platform {
  const canvas = wx.createCanvas();
  const ctx = canvas.getContext('2d');
  let view = measure();

  wx.showShareMenu?.({ withShareTicket: false });
  wx.onShareAppMessage?.(() => ({ title: '奶奶说今年饺子按一亿个包，快来搭把手！' }));

  const launchQuery = wx.getLaunchOptionsSync?.()?.query;
  const launchFrom = launchQuery?.from ? String(launchQuery.from) : null;

  function measure(): ViewMetrics {
    const info = wx.getSystemInfoSync();
    const dpr = Math.min(2, info.pixelRatio);
    const menu = wx.getMenuButtonBoundingClientRect?.();
    const menuTop = menu?.top || (info.statusBarHeight ?? 20) + 4;
    canvas.width = Math.round(info.windowWidth * dpr);
    canvas.height = Math.round(info.windowHeight * dpr);
    return {
      width: info.windowWidth,
      height: info.windowHeight,
      dpr,
      menuLeft: menu?.left,
      menuTop,
      menuBottom: menu?.bottom || menuTop + 32,
      safeTop: Math.max(info.safeArea?.top ?? 0, info.statusBarHeight ?? 0),
      safeBottom: info.safeArea ? Math.max(0, info.windowHeight - info.safeArea.bottom) : 0,
    };
  }

  interface Slot<A> {
    ad: A;
    settle: ((o: AdOutcome) => void) | null;
  }
  const rewarded = new Map<string, Slot<WxRewardedAd>>();
  const interstitial = new Map<string, Slot<WxInterstitialAd>>();

  async function play(
    slot: Slot<WxRewardedAd> | Slot<WxInterstitialAd>,
    onShown: () => void,
  ): Promise<AdOutcome> {
    const closed = new Promise<AdOutcome>((resolve) => {
      slot.settle = resolve;
    });
    let expired = false;
    const start = async (): Promise<void> => {
      try {
        await slot.ad.show();
      } catch {
        await slot.ad.load();
        if (!expired) await slot.ad.show();
      }
    };
    try {
      await withTimeout(start(), AD_LOAD_TIMEOUT_MS);
    } catch (err) {
      expired = true;
      slot.settle = null;
      console.warn('[广告] 没能展示', err);
      return 'failed';
    }
    onShown();
    const outcome = await closed;
    slot.settle = null;
    return outcome;
  }

  return {
    ctx,
    metrics: () => view,
    onResize(cb) {
      wx.onWindowResize?.(() => {
        view = measure();
        cb();
      });
    },
    onTouch(h) {
      const each =
        (fn: (p: { id: number; x: number; y: number }) => void) =>
        (e: { changedTouches: { identifier: number; clientX: number; clientY: number }[] }) => {
          for (const t of e.changedTouches) fn({ id: t.identifier, x: t.clientX, y: t.clientY });
        };
      wx.onTouchStart(each((p) => h.start(p)));
      wx.onTouchEnd(each((p) => h.end(p)));
      wx.onTouchCancel(each((p) => h.cancel(p.id)));
    },
    onShow: (cb) => wx.onShow(cb),
    onHide: (cb) => wx.onHide(cb),
    now: () => Date.now(),
    frame: (cb) => {
      requestAnimationFrame(cb);
    },
    readSave: (key) => wx.getStorageSync(key),
    writeSave(key, value, sync) {
      if (sync) wx.setStorageSync(key, value);
      else wx.setStorage({ key, data: value, fail: (e) => console.error('[存档] 写入失败', e.errMsg) });
    },
    createAudio: () => wx.createWebAudioContext?.() ?? null,
    vibrate(style) {
      wx.vibrateShort?.({ type: style, fail: () => {} });
    },
    isRelease: (wx.getAccountInfoSync?.().miniProgram.envVersion ?? 'release') === 'release',
    supportsRewarded: typeof wx.createRewardedVideoAd === 'function',
    launchFrom,
    showRewarded(unitId, onShown) {
      let slot = rewarded.get(unitId);
      if (!slot) {
        const ad = wx.createRewardedVideoAd!({ adUnitId: unitId });
        const created: Slot<WxRewardedAd> = { ad, settle: null };
        ad.onClose((res) => created.settle?.(!res || res.isEnded ? 'done' : 'skipped'));
        ad.onError((err) => console.warn('[广告] 激励视频', err.errCode, err.errMsg));
        rewarded.set(unitId, created);
        slot = created;
      }
      return play(slot, onShown);
    },
    showInterstitial(unitId, onShown) {
      if (!wx.createInterstitialAd) return Promise.resolve('failed');
      let slot = interstitial.get(unitId);
      if (!slot) {
        const ad = wx.createInterstitialAd({ adUnitId: unitId });
        const created: Slot<WxInterstitialAd> = { ad, settle: null };
        ad.onClose(() => created.settle?.('done'));
        ad.onError((err) => console.warn('[广告] 插屏', err.errCode, err.errMsg));
        interstitial.set(unitId, created);
        slot = created;
      }
      return play(slot, onShown);
    },
    showMockAd(label, onShown) {
      return new Promise((resolve) => {
        onShown();
        wx.showModal({
          title: '模拟广告',
          content: `广告位「${label}」还没填 ID，仅开发版和体验版可见。`,
          confirmText: '看完了',
          cancelText: '中途关闭',
          success: (res) => resolve(res.confirm ? 'done' : 'skipped'),
          fail: () => resolve('failed'),
        });
      });
    },
    createTextureCanvas(width, height) {
      try {
        const raw = wx.createCanvas();
        if (raw === canvas) return null;
        raw.width = width;
        raw.height = height;
        const context = raw.getContext('2d');
        return context ? { raw, ctx: context, width, height } : null;
      } catch {
        return null;
      }
    },
    createOffscreenCanvas(width, height): OffscreenSurface | null {
      try {
        const off = wx.createOffscreenCanvas?.({ type: '2d', width, height });
        if (off && off !== canvas) {
          off.width = width;
          off.height = height;
          const context = off.getContext('2d');
          if (context) return { ctx: context, width, height, raw: off };
        }
      } catch {
        // 部分旧基础库暴露了离屏接口，但不支持 2D。
      }
      return this.createTextureCanvas(width, height);
    },
    shareCard(title, surface) {
      let imageUrl: string | undefined;
      if (surface?.raw) {
        const c = surface.raw as WxCanvas;
        try {
          imageUrl = c.toTempFilePathSync?.({
            fileType: 'png',
            destWidth: surface.width,
            destHeight: surface.height,
          });
        } catch {
          imageUrl = undefined;
        }
      }
      wx.shareAppMessage?.(imageUrl ? { title, imageUrl } : { title });
    },
    report(event, data) {
      wx.reportEvent?.(event, data);
    },
  };
}
