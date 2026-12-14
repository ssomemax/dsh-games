/** 浏览器试玩环境：仅用于开发与调试，不进微信包。支持 ?date=2027-02-05T20:00 与 ?from=张姨 */
import type { AdOutcome, OffscreenSurface, Platform, ViewMetrics } from './types.ts';

export function createWebPlatform(canvas: HTMLCanvasElement, stage: HTMLElement): Platform {
  const ctx = canvas.getContext('2d')!;
  let view = measure();

  const params = new URLSearchParams(location.search);
  const dateParam = params.get('date');
  let timeOffsetMs = 0;
  if (dateParam) {
    const normalized = /(?:Z|[+-]\d{2}:?\d{2})$/.test(dateParam) ? dateParam : `${dateParam}+08:00`;
    const parsed = Date.parse(normalized);
    if (Number.isFinite(parsed)) {
      timeOffsetMs = parsed - Date.now();
    }
  }
  const launchFrom = params.get('from');

  function measure(): ViewMetrics {
    const box = stage.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(box.width * dpr);
    canvas.height = Math.round(box.height * dpr);
    return {
      width: box.width,
      height: box.height,
      dpr,
      menuLeft: box.width,
      menuTop: 20,
      menuBottom: 52,
      safeTop: 0,
      safeBottom: 0,
    };
  }

  return {
    ctx,
    metrics: () => view,
    onResize(cb) {
      window.addEventListener('resize', () => {
        view = measure();
        cb();
      });
    },
    onTouch(h) {
      const point = (e: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        return { id: e.pointerId, x: e.clientX - box.left, y: e.clientY - box.top };
      };
      canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        h.start(point(e));
      });
      window.addEventListener('pointerup', (e) => h.end(point(e)));
      window.addEventListener('pointercancel', (e) => h.cancel(e.pointerId));
    },
    onShow(cb) {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) cb();
      });
    },
    onHide(cb) {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) cb();
      });
    },
    now: () => Date.now() + timeOffsetMs,
    frame: (cb) => {
      requestAnimationFrame(cb);
    },
    readSave: (key) => localStorage.getItem(key),
    writeSave: (key, value) => localStorage.setItem(key, value),
    createAudio: () => {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      return Ctor ? new Ctor() : null;
    },
    vibrate: () => {},
    isRelease: false,
    supportsRewarded: true,
    launchFrom,
    showRewarded: () => Promise.resolve('failed'),
    showInterstitial: () => Promise.resolve('failed'),
    showMockAd(label, onShown) {
      return new Promise<AdOutcome>((resolve) => {
        const box = document.createElement('div');
        box.className = 'mock-ad';
        const p = document.createElement('p');
        p.textContent = `模拟广告：${label}`;
        box.append(p);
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
    createTextureCanvas(width, height) {
      try {
        return this.createOffscreenCanvas(width, height);
      } catch {
        return null;
      }
    },
    createOffscreenCanvas(width, height): OffscreenSurface | null {
      const c = document.createElement('canvas');
      c.width = width;
      c.height = height;
      const c2d = c.getContext('2d');
      if (!c2d) return null;
      return { ctx: c2d, width, height, raw: c };
    },
    shareCard(title, surface) {
      const existing = stage.querySelector('.share-preview');
      if (existing) existing.remove();
      const box = document.createElement('div');
      box.className = 'share-preview';
      const url =
        surface && surface.raw instanceof HTMLCanvasElement
          ? surface.raw.toDataURL('image/png')
          : '';
      if (url) {
        const img = document.createElement('img');
        img.src = url;
        img.alt = title;
        box.append(img);
      }
      const caption = document.createElement('div');
      caption.className = 'share-title';
      caption.textContent = title;
      box.append(caption);

      const row = document.createElement('div');
      row.className = 'row';
      if (url) {
        const saveBtn = document.createElement('button');
        saveBtn.textContent = '保存图片';
        saveBtn.onclick = () => {
          const a = document.createElement('a');
          a.href = url;
          a.download = 'dumplings-card.png';
          a.click();
        };
        row.append(saveBtn);
      }
      const closeBtn = document.createElement('button');
      closeBtn.className = 'btn-plain';
      closeBtn.textContent = '关闭';
      closeBtn.onclick = () => box.remove();
      row.append(closeBtn);
      box.append(row);
      stage.append(box);
    },
    report: () => {},
  };
}
