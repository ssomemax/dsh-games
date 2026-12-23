// 用假的 wx 与假的 2D 画布启动真实的 wx-minigame/game.js。
// 时钟由测试推进，玩家操作按屏幕上能看到的文字来点，等同真人路径。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { root } from './strategies.mjs';

const pkg = path.join(root, 'wx-minigame');

function fakeContext(texts) {
  const gradient = { addColorStop() {} };
  const own = {
    fillText(text, x, y) { texts.push({ text: String(text), x, y }); },
    measureText: (t) => ({ width: String(t).length * 20 }),
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
    createPattern: () => ({}),
    createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  };
  return new Proxy(own, {
    get: (t, k) => (k in t ? t[k] : () => {}),
    set: (t, k, v) => { t[k] = v; return true; }
  });
}

export function bootWx({ width = 390, height = 844, storage = {} } = {}) {
  let texts = [];
  let now = 1000;
  let frames = [];
  const errors = [];
  const shares = [];
  const handlers = {};
  const on = (name) => (fn) => { (handlers[name] = handlers[name] || []).push(fn); };
  const sys = {
    windowWidth: width, windowHeight: height, screenWidth: width, screenHeight: height,
    pixelRatio: 2, platform: 'ios', system: 'iOS 17.0', statusBarHeight: 47,
    safeArea: { left: 0, right: width, top: 47, bottom: height - 34, width, height: height - 81 }
  };
  const audio = () => new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => {}), set: (t, k, v) => { t[k] = v; return true; } });
  let first = true;
  const wx = {
    createCanvas() {
      const own = first ? { push: (o) => texts.push(o) } : { push() {} };
      first = false;
      const ctx = fakeContext(own);
      return { width, height, style: {}, getContext: () => ctx, addEventListener() {}, toDataURL: () => '' };
    },
    createImage: () => ({}),
    createInnerAudioContext: audio,
    getSystemInfoSync: () => sys,
    getWindowInfo: () => sys,
    getDeviceInfo: () => sys,
    getMenuButtonBoundingClientRect: () => ({ left: width - 97, right: width - 10, top: 51, bottom: 83, width: 87, height: 32 }),
    getPerformance: () => ({ now: () => now }),
    getStorageSync: (k) => storage[k] ?? '',
    setStorageSync: (k, v) => { storage[k] = v; },
    removeStorageSync: (k) => { delete storage[k]; },
    clearStorageSync() {},
    showModal: (o) => errors.push(o.content),
    showToast() {},
    showShareMenu() {},
    vibrateShort() {},
    onError() {},
    shareAppMessage: (o) => shares.push(o),
    onShareAppMessage: on('share'),
    onShareTimeline: on('timeline'),
    onTouchStart: on('start'), onTouchMove: on('move'), onTouchEnd: on('end'), onTouchCancel: on('cancel'),
    onHide: on('hide'), onShow: on('show'), onWindowResize: on('resize')
  };
  const raf = (cb) => { frames.push(cb); return frames.length; };
  const g = {
    wx, console: { log() {}, warn() {}, info() {}, error: (...a) => errors.push(a.map((x) => (x && x.stack) || x).join(' ')) },
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: raf, cancelAnimationFrame() {},
    performance: { now: () => now }
  };
  g.GameGlobal = g;
  const context = vm.createContext(g);
  const cache = {};
  const load = (file) => {
    if (cache[file]) return cache[file].exports;
    const module = (cache[file] = { exports: {} });
    const src = fs.readFileSync(file, 'utf8');
    const fn = vm.runInContext(`(function (require, module, exports) {${src}\n})`, context, { filename: file });
    fn((p) => load(path.resolve(path.dirname(file), p)), module, module.exports);
    return module.exports;
  };
  load(path.join(pkg, 'game.js'));

  const win = g.window || g;
  const scale = width / 720;
  const frame = () => {
    now += 16;
    texts = [];
    const due = frames;
    frames = [];
    for (const cb of due) cb(now);
  };
  const touch = (name, x, y) => {
    const t = { identifier: 0, clientX: x * scale, clientY: y * scale, pageX: x * scale, pageY: y * scale };
    const ev = { touches: name === 'end' ? [] : [t], changedTouches: [t], timeStamp: now };
    for (const fn of handlers[name] || []) fn(ev);
  };
  const g2 = {
    errors, shares, storage, handlers,
    state: () => win.__gameState(),
    sees: (text) => texts.some((t) => t.text.includes(text)),
    texts: () => texts.map((t) => t.text),
    seconds: () => now / 1000,
    run(sec) { for (let i = 0; i < Math.round(sec * 62.5); i++) frame(); },
    until(check, maxSec = 60) {
      for (let i = 0; i < maxSec * 62.5; i++) { if (check()) return; frame(); }
      throw new Error(`等了 ${maxSec} 秒也没等到；画面文字：${g2.texts().join(' | ')}`);
    },
    tapAt(x, y) { touch('start', x, y); frame(); touch('end', x, y); frame(); },
    tap(text) {
      const hit = texts.filter((t) => t.text === text).pop();
      if (!hit) throw new Error(`画面上没有「${text}」：${g2.texts().join(' | ')}`);
      g2.tapAt(hit.x, hit.y);
    },
    drag(x1, y1, x2, y2) {
      touch('start', x1, y1);
      for (let i = 1; i <= 12; i++) { touch('move', x1 + (x2 - x1) * i / 12, y1 + (y2 - y1) * i / 12); frame(); }
      touch('end', x2, y2);
      frame();
    }
  };
  g2.run(0.1);
  return g2;
}
