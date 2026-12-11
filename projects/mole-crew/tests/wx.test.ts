/** 用假的 wx 启动真正的微信包 dist/wechat/game.js，走一遍触摸、广告、切后台。需先 npm run build。 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';

const DIST = path.resolve(import.meta.dirname, '../dist/wechat');
const CODE = readFileSync(path.join(DIST, 'game.js'), 'utf8');
type Fn = (...a: never[]) => unknown;

function boot(opt: { env?: string; store?: Map<string, string>; bare?: boolean } = {}) {
  const store = opt.store ?? new Map<string, string>();
  const cb: Record<string, (arg?: unknown) => void> = {};
  const events: string[] = [];
  const modals: { title: string; success(r: { confirm: boolean }): void }[] = [];
  const texts: { s: string; x: number; y: number }[] = [];
  let frameCb: (() => void) | null = null;
  let now = 1_800_000_000_000;
  // 只提供微信画布一定有的方法；用到别的接口会直接报错
  const ctx: Record<string, unknown> = {};
  for (const m of ['save', 'restore', 'translate', 'rotate', 'scale', 'setTransform', 'beginPath', 'closePath', 'moveTo', 'lineTo',
    'arc', 'arcTo', 'bezierCurveTo', 'rect', 'clip', 'fill', 'stroke', 'fillRect', 'strokeText']) ctx[m] = () => {};
  ctx.measureText = (s: string) => ({ width: s.length * 28 });
  ctx.createLinearGradient = () => ({ addColorStop() {} });
  ctx.fillText = (s: string, x: number, y: number) => {
    assert.ok(Number.isFinite(x) && Number.isFinite(y) && !/NaN|undefined/.test(s), `异常文字 ${s}`);
    texts.push({ s, x, y });
  };
  const on = (name: string) => (f: Fn) => { cb[name] = f as never; };
  const wx: Record<string, unknown> = {
    createCanvas: () => ({ width: 0, height: 0, getContext: () => ctx }),
    getSystemInfoSync: () => ({ windowWidth: 375, windowHeight: 812, pixelRatio: 3, statusBarHeight: 44, safeArea: { bottom: 778 } }),
    onTouchStart: on('start'), onTouchMove: on('move'), onTouchEnd: on('end'), onTouchCancel: on('cancel'), onShow: on('show'), onHide: on('hide'),
    getStorageSync: (k: string) => store.get(k) ?? '',
    setStorageSync: (k: string, v: string) => store.set(k, v),
    setStorage: (o: { key: string; data: string }) => store.set(o.key, o.data),
    showModal: (o: never) => modals.push(o),
  };
  if (!opt.bare) {
    wx.getMenuButtonBoundingClientRect = () => ({ top: 48, bottom: 80 });
    wx.getAccountInfoSync = () => ({ miniProgram: { envVersion: opt.env ?? 'develop' } });
    wx.reportEvent = (id: string) => events.push(id);
    wx.createRewardedVideoAd = () => { throw new Error('没配广告位时不该创建广告'); };
  }
  vm.runInNewContext(CODE, {
    wx, console, setTimeout, clearTimeout, requestAnimationFrame: (f: () => void) => { frameCb = f; },
    Date: class extends Date { static now() { return now; } },
  });
  const frames = (seconds: number): void => {
    for (let i = 0; i < seconds * 30; i++) { now += 1000 / 30; texts.length = 0; frameCb!(); }
  };
  const touch = (x: number, y: number): void => {
    const e = { changedTouches: [{ identifier: 1, clientX: x, clientY: y }] };
    cb.start!(e);
    cb.end!(e);
  };
  return {
    store, events, modals, frames, touch, cb,
    sees: (s: string) => texts.some((t) => t.s.includes(s)),
    press(s: string) {
      const t = texts.find((q) => q.s === s);
      assert.ok(t, `屏幕上没有「${s}」，现有：${texts.map((q) => q.s).join(' | ')}`);
      touch(t.x / 2, t.y / 2);
      frames(0.1);
    },
    skip(ms: number) { now += ms; },
    save: () => JSON.parse(store.get('mole-crew/save')!),
  };
}
const settle = (): Promise<void> => new Promise((r) => setTimeout(r, 5));

test('首包不超过 4MB，只含必要文件', () => {
  const files = readdirSync(DIST);
  assert.deepEqual(files.sort(), ['game.js', 'game.json', 'project.config.json']);
  assert.ok(files.reduce((a, f) => a + statSync(path.join(DIST, f)).size, 0) < 4 * 1024 * 1024);
});

test('新玩家：直接开局，收工后到账并回窝', async () => {
  const g = boot();
  g.frames(1);
  assert.ok(g.sees('按住屏幕'));
  g.frames(60);
  g.press('收工');
  assert.ok(g.sees('平安收工'));
  g.press('看视频，翻倍');
  const before = g.save().coins;
  assert.ok(before > 0);
  g.modals.pop()!.success({ confirm: true });
  await settle();
  g.frames(1);
  assert.equal(g.save().coins, before * 2);
  g.press('回窝');
  await settle();
  g.frames(0.2);
  assert.ok(g.sees('下洞开挖'));
  assert.deepEqual(g.events, ['run_start', 'run_cashout', 'ad_show', 'ad_complete']);
});

/** 打过一局的老玩家存档：没有首局兜底收工 */
const veteran = (): Map<string, string> =>
  new Map([['mole-crew/save', JSON.stringify({ version: 1, runsTotal: 5, tutorialDone: true, lastSeen: 1_800_000_000_000 })]]);
function bootVeteran(opt: { env?: string; bare?: boolean } = {}) {
  const g = boot({ ...opt, store: veteran() });
  g.frames(0.2);
  g.press('下洞开挖');
  return g;
}

test('新玩家第一局什么都不按：两分半内自动替他收工，不会塌方', () => {
  const g = boot();
  g.frames(150);
  assert.ok(g.sees('平安收工'));
  assert.ok(!g.events.includes('run_collapse') && g.save().coins > 0);
});

test('按住不放：干劲一直有，松手才掉；切后台不会卡在按住', () => {
  const g = bootVeteran();
  const at = { changedTouches: [{ identifier: 3, clientX: 100, clientY: 300 }] };
  g.cb.start!(at);
  g.cb.move!(at);
  g.frames(8);
  assert.ok(g.sees('干劲满满') || g.sees('宝物直飞'));
  g.cb.hide!();
  g.cb.show!();
  g.frames(8);
  assert.ok(g.sees('按住屏幕挖更快'));
});

test('塌方：可看视频撑住，之后再塌直接结算', async () => {
  const g = bootVeteran();
  g.frames(330);
  assert.ok(g.sees('洞顶要塌了'));
  g.press('看视频，撑 20 秒');
  g.modals.pop()!.success({ confirm: true });
  await settle();
  g.frames(1);
  assert.ok(g.sees('撑住洞顶'));
  g.frames(25);
  assert.ok(g.sees('地洞塌了'));
  assert.ok(g.events.includes('run_collapse'));
});

test('正式版没配广告位：隐藏全部视频入口，塌方直接结算，不弹模拟广告', async () => {
  const g = bootVeteran({ env: 'release' });
  g.frames(330);
  assert.ok(g.sees('地洞塌了') && !g.sees('看视频'));
  g.press('回窝');
  await settle();
  g.frames(0.2);
  assert.ok(g.sees('下洞开挖') && !g.sees('看视频'));
  assert.equal(g.modals.length, 0);
});

test('切后台存档；局中被杀，已运回的补发；隔天回来有离线收益', () => {
  const g = boot();
  g.frames(60);
  g.cb.hide!();
  const banked = Math.floor(g.save().unfinishedBanked);
  assert.ok(banked > 0);
  const g2 = boot({ store: g.store });
  g2.frames(0.2);
  assert.equal(g2.save().coins, banked);
  assert.ok(g2.sees('到账') && g2.sees('下洞开挖'));
  g2.press('下洞开挖');
  g2.frames(60);
  g2.press('收工');
  g2.press('回窝');
  g2.cb.hide!();
  g2.skip(20 * 3600_000);
  g2.cb.show!();
  return settle().then(() => {
    g2.frames(0.2);
    assert.ok(g2.sees('已经攒满 8 小时') && g2.events.includes('offline_return'));
  });
});

test('旧版微信缺少可选接口也能启动，且按正式版处理', () => {
  const g = bootVeteran({ bare: true });
  g.frames(330);
  assert.ok(g.sees('地洞塌了'));
});
