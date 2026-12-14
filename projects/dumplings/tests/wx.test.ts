/** 用虚拟 wx 跑真正的微信包 dist/wechat/game.js，验证首包体积、绘制兼容性、四抽屉、激励视频、拜年卡无奖励、离线防回拨与除夕开席。 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';
import { MILESTONES, TOTAL_DUMPLINGS } from '../src/config/balance.ts';
import { newSave } from '../src/core/save.ts';

const DIST = path.resolve(import.meta.dirname, '../dist/wechat');
const CODE = readFileSync(path.join(DIST, 'game.js'), 'utf8');
type Fn = (...a: never[]) => unknown;

function boot(opt: { env?: string; store?: Map<string, string>; bare?: boolean; narrow?: boolean; island?: boolean; noTexture?: boolean; now?: number } = {}) {
  const store = opt.store ?? new Map<string, string>();
  const cb: Record<string, (arg?: unknown) => void> = {};
  const events: string[] = [];
  const modals: { title: string; success(r: { confirm: boolean }): void }[] = [];
  const shares: { title: string; imageUrl?: string }[] = [];
  const texts: { s: string; x: number; y: number }[] = [];
  const digits: string[] = [];
  let canvasCount = 0;
  let fills = 0;
  let frameCb: (() => void) | null = null;
  let now = opt.now ?? Date.UTC(2027, 0, 16, 2, 0, 0);

  // 严格只提供微信全版本都支持的 2D 方法；若调用 roundRect/ellipse/reset 会直接报错
  const makeCtx = (recordTexts: boolean) => {
    const ctx: Record<string, unknown> = {};
    for (const m of [
      'save', 'restore', 'translate', 'rotate', 'scale', 'setTransform',
      'beginPath', 'closePath', 'moveTo', 'lineTo', 'arc', 'arcTo',
      'quadraticCurveTo', 'bezierCurveTo', 'rect', 'clip', 'fill',
      'drawImage', 'clearRect', 'stroke', 'fillRect', 'strokeText',
    ]) {
      ctx[m] = () => {};
    }
    ctx.fillRect = () => { if (recordTexts) fills++; };
    ctx.drawImage = (_: unknown, sx: number, sy: number, w: number, h: number, x: number, y: number, dw: number, dh: number) => {
      assert.ok([sx, sy, w, h, x, y, dw, dh].every(Number.isFinite));
      assert.equal(ctx.imageSmoothingEnabled, false);
      if (recordTexts && dh === 48 && h === 16) digits.push(w === 4 ? ',' : sx + '/' + sy);
    };
    ctx.measureText = (s: string) => ({ width: s.length * 16 });
    ctx.createLinearGradient = () => ({ addColorStop() {} });
    ctx.fillText = (s: string, x: number, y: number) => {
      assert.ok(Number.isFinite(x) && Number.isFinite(y) && !/NaN|undefined/.test(s), `异常文字 ${s}`);
      if (recordTexts) texts.push({ s, x, y });
    };
    return ctx;
  };

  const mainCtx = makeCtx(true);
  const on = (name: string) => (f: Fn) => {
    cb[name] = f as never;
  };

  const wx: Record<string, unknown> = {
    createCanvas: () => {
      const main = canvasCount++ === 0;
      if (!main && opt.noTexture) throw new Error('贴图画布不可用');
      const context = main ? mainCtx : makeCtx(false);
      return {
        width: 0,
        height: 0,
        getContext: () => context,
        toTempFilePathSync: () => 'wxfile://tmp_card.png',
      };
    },
    getSystemInfoSync: () => ({
      windowWidth: opt.island ? 402 : opt.narrow ? 320 : 375,
      windowHeight: opt.island ? 874 : 812,
      pixelRatio: 2,
      statusBarHeight: opt.island ? 62 : 44,
      safeArea: opt.island ? { top: 62, bottom: 840 } : { top: 44, bottom: 778 },
    }),
    onTouchStart: on('start'),
    onTouchEnd: on('end'),
    onTouchCancel: on('cancel'),
    onShow: on('show'),
    onHide: on('hide'),
    getStorageSync: (k: string) => store.get(k) ?? '',
    setStorageSync: (k: string, v: string) => store.set(k, v),
    setStorage: (o: { key: string; data: string }) => store.set(o.key, o.data),
    showModal: (o: never) => modals.push(o),
  };

  if (!opt.bare) {
    wx.createOffscreenCanvas = () => ({
      width: 600,
      height: 440,
      getContext: () => makeCtx(false),
      toTempFilePathSync: () => 'wxfile://tmp_card.png',
    });
    wx.getMenuButtonBoundingClientRect = () => opt.island ? { top: 15, bottom: 47, left: 304 } : ({ top: 48, bottom: 80, left: opt.narrow ? 210 : 270 });
    wx.getAccountInfoSync = () => ({ miniProgram: { envVersion: opt.env ?? 'develop' } });
    wx.getLaunchOptionsSync = () => ({ query: { from: '二姨' } });
    wx.reportEvent = (id: string) => events.push(id);
    wx.showShareMenu = () => {};
    wx.onShareAppMessage = () => {};
    wx.shareAppMessage = (o: { title: string; imageUrl?: string }) => shares.push(o);
    wx.setUserCloudStorage = () => assert.fail('按单机申报，不上传好友数据');
    wx.createRewardedVideoAd = () => {
      throw new Error('没配广告位时不该创建广告');
    };
  }

  vm.runInNewContext(CODE, {
    wx,
    console,
    setTimeout,
    clearTimeout,
    requestAnimationFrame: (f: () => void) => {
      frameCb = f;
    },
    Date: class extends Date {
      static override now() {
        return now;
      }
    },
  });

  const frames = (seconds: number): void => {
    for (let i = 0; i < Math.max(1, Math.round(seconds * 30)); i++) {
      now += 1000 / 30;
      digits.length = 0;
      fills = 0;
      texts.length = 0;
      frameCb!();
    }
  };
  const touch = (x: number, y: number): void => {
    const e = { changedTouches: [{ identifier: 1, clientX: x, clientY: y }] };
    cb.start!(e);
    cb.end!(e);
  };

  return {
    store,
    events,
    modals,
    shares,
    frames,
    touch,
    cb,
    digits,
    fills: () => fills,
    textY: (s: string) => texts.find(t => t.s === s)?.y,
    sees: (s: string) => texts.some((t) => t.s.includes(s)),
    press(s: string) {
      const t = texts.find((q) => q.s === s);
      assert.ok(t, `屏幕上没有「${s}」，现有：${texts.map((q) => q.s).join(' | ')}`);
      touch(t.x / 2, t.y / 2);
      frames(0.1);
    },
    skip(ms: number) {
      now += ms;
    },
    save: () => JSON.parse(store.get('dumplings/save')!),
  };
}

const settle = (): Promise<void> => new Promise((r) => setTimeout(r, 10));

test('首包不超过 4MB，只含必要文件', () => {
  const files = readdirSync(DIST);
  assert.deepEqual(files.sort(), ['game.js', 'game.json', 'project.config.json']);
  assert.ok(files.reduce((a, f) => a + statSync(path.join(DIST, f)).size, 0) < 4 * 1024 * 1024);
});

test('新玩家：开场语音、按住包饺、升级奶奶、切换四主抽屉与委托', () => {
  const g = boot();
  g.frames(0.2);
  assert.ok(g.sees('拿出擀面杖') || g.sees('拿起擀面杖'));
  g.press('拿起擀面杖');
  assert.ok(g.sees('奶奶家厨房'));
  assert.ok(g.sees('还差') && g.sees('个'));
  // 相同数字必须复用同一图集坐标，开局应为 100,000,000。
  const [one, zero] = g.digits;
  assert.notEqual(one, zero);
  assert.deepEqual(g.digits, [one, zero, zero, ',', zero, zero, zero, ',', zero, zero, zero]);

  // 按住案板 21 秒（跨越自动存档），包出 15 个以上饺子
  g.cb.start!({ changedTouches: [{ identifier: 1, clientX: 140, clientY: 540 }] });
  g.frames(21);
  g.cb.end!({ changedTouches: [{ identifier: 1, clientX: 140, clientY: 540 }] });
  g.frames(0.2);
  assert.ok(g.save().dumplingsMade > 15);
  assert.ok(g.save().nianweiValue > 15);

  // 打开帮手抽屉购买奶奶
  g.press('帮手');
  assert.ok(g.sees('奶奶 Lv.0'));
  g.press('15');
  assert.equal(g.save().helperLevels.grandma, 1);

  // 切换到工具 / 馅料 / 年货并关闭
  g.press('工具');
  assert.ok(g.sees('双头擀面杖'));
  g.press('馅料');
  assert.ok(g.sees('白菜猪肉'));
  g.press('年货');
  assert.ok(g.sees('年货收藏册'));
  g.press('×');
  g.frames(0.1);

  // 打开顶部委托抽屉验证设置项并关闭
  g.press('委托');
  assert.ok(g.sees('音效：开'));
  g.press('×');
  g.frames(0.1);
  assert.ok(!g.sees('音效：开'));
});

test('灵动岛机型：胶囊与灵动岛同高时，顶栏整行让到安全区以下', () => {
  const g = boot({ island: true });
  g.frames(0.2);
  for (const s of ['年味值', '委托', '拜年卡']) {
    // 按钮半高 25 设计单位，换算成屏幕点
    const top = (g.textY(s)! - 25) * 402 / 750;
    assert.ok(top >= 62, `「${s}」顶边 ${top.toFixed(1)} 被灵动岛挡住`);
  }
});

test('拜年卡正常调起 wx.shareAppMessage 且零奖励', () => {
  const g = boot();
  g.frames(0.2);
  g.press('拿起擀面杖');
  const beforeDumplings = g.save().dumplingsMade;
  const beforeNw = g.save().nianweiValue;
  g.press('拜年卡');
  assert.equal(g.shares.length, 1);
  assert.ok(g.shares[0]!.title.includes('饺子'));
  assert.equal(g.save().dumplingsMade, beforeDumplings);
  assert.equal(g.save().nianweiValue, beforeNw);
  assert.ok(g.events.includes('share_card'));
});

test('切后台离线回归：可看模拟视频翻倍领取，且正式版隐藏广告按钮', async () => {
  const t0 = Date.UTC(2027, 0, 16, 2, 0, 0);
  const seedSave = newSave(t0);
  seedSave.seenOpening = true;
  seedSave.helperLevels.grandma = 10;
  const store = new Map<string, string>([['dumplings/save', JSON.stringify(seedSave)]]);

  const g2 = boot({ store, now: t0 });
  g2.frames(0.1);
  g2.cb.hide!();
  g2.skip(2 * 3600_000);
  g2.cb.show!();
  g2.frames(0.2);
  assert.ok(g2.sees('大家一直在帮忙包'));
  g2.press('看视频翻倍');
  g2.modals.pop()!.success({ confirm: true });
  await settle();
  g2.frames(0.2);
  assert.ok(g2.save().dumplingsMade > 500);

  // 正式版不弹模拟广告，隐藏看视频按钮
  const rel = boot({ env: 'release', store, now: t0 + 2 * 3600_000 });
  rel.frames(0.1);
  rel.cb.hide!();
  rel.skip(3600_000);
  rel.cb.show!();
  rel.frames(0.2);
  assert.ok(rel.sees('大家一直在帮忙包'));
  assert.ok(!rel.sees('看视频翻倍'));
  assert.equal(rel.modals.length, 0);
});

test('旧版微信缺少可选接口也能启动，且按正式版处理', () => {
  const g = boot({ bare: true });
  g.frames(0.2);
  g.press('拿起擀面杖');
  g.frames(0.3);
  assert.ok(g.sees('奶奶家厨房'));
  assert.ok(!g.sees('喝饺子汤'));
});

test('除夕 20:00 满一亿同步开席：弹出开席冷链车结局且不弹插屏', () => {
  const feastTime = Date.UTC(2027, 1, 5, 12, 5, 0); // 2027-02-05 20:05+08:00
  const seed = newSave(feastTime);
  seed.seenOpening = true;
  seed.dumplingsMade = TOTAL_DUMPLINGS;
  seed.seenVenueClear = [0, 1, 2, 3, 4, 5, 6];
  seed.seenMilestones = [...MILESTONES];
  const store = new Map<string, string>([['dumplings/save', JSON.stringify(seed)]]);

  const g = boot({ store, now: feastTime });
  g.frames(0.3);
  assert.ok(g.sees('除夕晚上八点 · 全服开席！'));
  g.press('开吃团圆饭！');
  assert.equal(g.save().seenFeast, true);
  assert.equal(g.modals.length, 0);
  assert.ok(g.events.includes('nye_feast'));
});

test('窄屏顶栏避开胶囊，无法创建贴图画布时回退直绘', () => {
  const g = boot({ narrow: true, noTexture: true });
  g.frames(0);
  assert.ok(g.sees('拿起擀面杖'));
  assert.ok((g.textY('拜年卡')! - 23) * 320 / 750 >= 80);
  assert.equal(g.digits.length, 0);
  assert.ok(g.fills() > 1000);
});
