import test from 'node:test';
import assert from 'node:assert/strict';
import { bootWx } from './wx_harness.mjs';

const VETERAN = { steak_first_order_v1: '1' };
const forecast = (g) => {
  const t = g.texts().find((x) => x.startsWith('现在起锅，切开会是'));
  return t ? parseFloat(t.replace(/[^\d.]/g, '')) : 0;
};

// 像真人一样照着画面上的字做完第一单；reactSec 是每次轮到自己时的反应时间
function playFirstOrder(g, { reactSec = 1, pullAt = 55 } = {}) {
  for (const [cue, button] of [['翻过来看看', '翻面'], ['关火降温', '关火'], ['锅温正好', '下黄油']]) {
    g.until(() => g.sees(cue));
    g.run(reactSec);
    g.tap(button);
  }
  g.until(() => g.sees('进绿区') && forecast(g) >= pullAt);
  g.tap('起锅');
  g.until(() => g.sees('沿虚线划一刀'));
  g.run(reactSec);
  g.tapAt(360, 700);
  g.until(() => g.state().phase !== 'playing');
  g.run(0.2);
}

test('新玩家打开就在煎，第一下就能翻面，没有报错', () => {
  const g = bootWx();
  assert.equal(g.state().subPhase, 'sear');
  g.tap('翻面');
  g.run(1);
  assert.ok(g.sees('另一面正在上色'));
  assert.deepEqual(g.errors, []);
});

test('第一单照着做：75 秒内走到结算，拿 90 分以上，并记住已完成', () => {
  const g = bootWx();
  const t0 = g.seconds();
  playFirstOrder(g, { reactSec: 2 });
  const spent = g.seconds() - t0;
  assert.ok(spent <= 75, `${spent.toFixed(1)} 秒`);
  assert.ok(g.state().score >= 90, `${g.state().score} 分`);
  assert.ok(g.sees('就是这个味'));
  assert.ok(g.sees('这次自己掌火'));
  assert.equal(g.storage.steak_first_order_v1, '1');
  assert.deepEqual(g.errors, []);
});

test('第一单不管它也会自己走到结算，且客人说煎老了', () => {
  const g = bootWx();
  playFirstOrder(g, { pullAt: 55 });
  g.tap('重煎这单');
  g.run(0.2);
  for (const [cue, button] of [['翻过来看看', '翻面'], ['关火降温', '关火'], ['锅温正好', '下黄油']]) {
    g.until(() => g.sees(cue));
    g.tap(button);
  }
  g.until(() => g.sees('沿虚线划一刀'), 60);
  g.tapAt(360, 700);
  g.until(() => g.state().phase !== 'playing');
  g.run(0.2);
  assert.ok(g.sees('煎老了'));
});

test('连点大按钮不会跳步', () => {
  const g = bootWx();
  for (let i = 0; i < 8; i++) g.tapAt(360, g.state().safeBottomY - 50);
  g.run(0.5);
  assert.ok(g.sees('另一面正在上色'));
});

test('中途退出再打开仍从第一单开始；跳过后打开就是首页', () => {
  const storage = {};
  const g = bootWx({ storage });
  g.tap('翻面');
  g.run(1);
  assert.equal(bootWx({ storage }).state().phase, 'playing');
  g.tap('跳过');
  g.run(0.1);
  assert.ok(g.sees('开始游戏'));
  assert.ok(bootWx({ storage }).sees('开始游戏'));
});

test('做过旧版教程的老玩家直接到首页，也能重玩第一单', () => {
  const g = bootWx({ storage: { steak_perfect_mr_tut_v1: '1' } });
  assert.ok(g.sees('开始游戏'));
  g.tap('重玩第一单');
  g.run(0.1);
  assert.ok(g.sees('第一单'));
});

test('自己掌火：只照提示做，能拿 85 分以上', () => {
  const g = bootWx();
  playFirstOrder(g);
  g.tap('这次自己掌火');
  const t0 = g.seconds();
  g.run(0.3);
  // 旋钮在左下角，左右滑动约 41 个单位为一档
  const turnKnob = (dx) => { const y = g.state().safeBottomY - 110; g.drag(190, y, 190 + dx, y); };
  const done = [];
  let handled = null;
  const steps = {
    prep_wipe: () => g.drag(260, 560, 460, 560),
    prep_mirror: () => g.tap('热力镜'),
    prep_drop: () => g.tap('下锅'),
    sear_flip: () => g.tap('翻面'),
    sear_turn: () => g.tap('翻面'),
    sear_heat_off: () => turnKnob(-140),
    sear_open_herb: () => g.tap('香料'),
    sear_pick_herb: () => g.tap('拍蒜'),
    sear_butter: () => g.tap('下黄油'),
    sear_relight_low: () => turnKnob(41),
    sear_relight_mid: () => turnKnob(41),
    sear_baste: () => g.tap('淋油'),
    sear_pull: () => g.tap('起锅'),
    rest_slice: () => g.tap('切开'),
    slice_cut: () => g.tapAt(360, 700)
  };
  for (let i = 0; i < 400 && g.state().phase === 'playing'; i++) {
    const id = g.state().tutorialStep;
    if (steps[id]) {
      g.run(id === 'sear_baste' ? 0.4 : 1);
      if (g.state().tutorialStep === id) steps[id]();
      if (id !== handled) done.push(id);
      handled = id;
    }
    g.run(0.3);
  }
  assert.equal(g.state().phase, 'won', done.join(' → ') + ' / ' + JSON.stringify(g.state()).slice(0, 300));
  if (process.env.SHOW) console.log(g.state().score, (g.seconds() - t0).toFixed(0) + '秒', done.join(' → '));
  assert.ok(g.state().score >= 85, `${g.state().score} 分：${done.join(' → ')}`);
  assert.deepEqual(g.errors, []);
});

test('常规局默认快进，开头留一小段正常速度', () => {
  const g = bootWx({ storage: { ...VETERAN } });
  g.tap('开始游戏');
  g.run(0.2);
  g.tap('下锅');
  g.run(0.5);
  assert.equal(g.state().timeScale, 1);
  g.run(2);
  assert.equal(g.state().timeScale, 4);
  assert.ok(g.sees('快进4倍'));
  g.tap('快进4倍');
  g.run(0.2);
  assert.equal(g.state().timeScale, 1);
});

test('在常规局关掉过快进，重玩第一单时醒肉仍会自动快进', () => {
  const g = bootWx({ storage: { ...VETERAN } });
  g.tap('开始游戏');
  g.run(0.2);
  g.tap('下锅');
  g.run(3);
  g.tap('快进4倍');
  g.run(0.2);
  assert.ok(g.sees('真实1倍'));
  g.tap('起锅');
  g.run(0.2);
  g.tap('切开');
  g.run(0.2);
  g.tapAt(360, 700);
  g.until(() => g.state().phase !== 'playing');
  g.run(0.2);
  g.tap('换块肉');
  g.run(0.2);
  g.tap('← 返回');
  g.run(0.2);
  g.tap('重玩第一单');
  g.run(0.2);
  const t0 = g.seconds();
  playFirstOrder(g);
  assert.ok(g.seconds() - t0 <= 75, `${(g.seconds() - t0).toFixed(1)} 秒`);
});

test('结算页能把成绩发给朋友，标题带分数', () => {
  const g = bootWx();
  playFirstOrder(g);
  g.tap('发给朋友');
  assert.equal(g.shares.length, 1);
  assert.match(g.shares[0].title, new RegExp(`${g.state().score} 分`));
});

test('详细复盘里有雷达图六项和主厨建议；未开通广告时不出现广告按钮', () => {
  const g = bootWx();
  playFirstOrder(g);
  g.tap('详细复盘');
  g.run(0.1);
  for (const dim of ['熟度', '焦壳', '灰边', '融脂', '香气', '汁水']) assert.ok(g.sees(dim), dim);
  assert.ok(!g.sees('看广告'));
  g.tap('知道了');
  g.run(0.1);
  assert.ok(g.sees('这次自己掌火'));
});

test('切后台再回来，第一单还能继续', () => {
  const g = bootWx();
  g.tap('翻面');
  g.run(1);
  for (const fn of g.handlers.hide || []) fn();
  for (const fn of g.handlers.show || []) fn();
  g.until(() => g.sees('关火降温'));
  g.tap('关火');
  assert.deepEqual(g.errors, []);
});
