/** 浏览器试玩环境：只用于开发和演示，不进微信包。 */
import type { AdOutcome, Platform, ViewMetrics } from './types.ts';

export function createWebPlatform(canvas: HTMLCanvasElement, stage: HTMLElement): Platform {
  const ctx = canvas.getContext('2d')!;
  let view = measure();

  function measure(): ViewMetrics {
    const box = stage.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(box.width * dpr);
    canvas.height = Math.round(box.height * dpr);
    return { width: box.width, height: box.height, dpr, menuTop: 24, menuBottom: 56, safeBottom: 0 };
  }

  return {
    ctx,
    metrics: () => view,
    onResize(cb) { window.addEventListener('resize', () => { view = measure(); cb(); }); },
    onTouch(h) {
      const point = (e: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        return { id: e.pointerId, x: e.clientX - box.left, y: e.clientY - box.top };
      };
      canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); h.start(point(e)); });
      window.addEventListener('pointermove', (e) => h.move(point(e)));
      window.addEventListener('pointerup', (e) => h.end(point(e)));
      window.addEventListener('pointercancel', (e) => h.cancel(e.pointerId));
    },
    onShow(cb) { document.addEventListener('visibilitychange', () => { if (!document.hidden) cb(); }); },
    onHide(cb) { document.addEventListener('visibilitychange', () => { if (document.hidden) cb(); }); },
    now: () => Date.now(),
    frame: (cb) => { requestAnimationFrame(cb); },
    readSave: (key) => localStorage.getItem(key),
    writeSave: (key, value) => localStorage.setItem(key, value),
    createAudio: () => new AudioContext(),
    vibrate: () => {},
    isRelease: false,
    supportsRewarded: true,
    showRewarded: () => Promise.resolve('failed'),
    showInterstitial: () => Promise.resolve('failed'),
    showMockAd(label, onShown) {
      return new Promise<AdOutcome>((resolve) => {
        const box = document.createElement('div');
        box.className = 'mock-ad';
        box.innerHTML = `<p>模拟广告：${label}</p>`;
        const add = (text: string, outcome: AdOutcome): void => {
          const b = document.createElement('button');
          b.textContent = text;
          b.onclick = () => {
            box.remove();
            if (outcome !== 'failed') onShown();
            resolve(outcome);
          };
          box.append(b);
        };
        add('看完了', 'done');
        add('中途关闭', 'skipped');
        add('加载失败', 'failed');
        stage.append(box);
      });
    },
    report: () => {},
  };
}
