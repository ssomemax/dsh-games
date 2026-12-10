import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { root, SI, KB } from './strategies.mjs';

const { createFirstOrder, ORDER } = createRequire(import.meta.url)(path.join(root, 'play/first_order.js'));

// 模拟玩家：轮到自己时花 reactSec 秒反应，余温预测到 pullAt 时起锅
function play({ pullAt = Infinity, reactSec = 1 } = {}) {
  const d = createFirstOrder(SI, KB);
  const { sim } = d;
  let real = 0;
  for (let i = 0; i < 20000 && d.beat() !== 'done'; i++) {
    const beat = d.beat();
    if (d.scale() === 0) {
      real += reactSec;
      if (beat === 'flip') { sim.flip(); d.flipped(); } else d.act(beat);
      continue;
    }
    real += SI.FIXED_DT / d.scale();
    sim.step();
    d.afterStep();
    d.tickForecast(3000);
    if (d.forecast() >= pullAt || d.mustPull()) d.act('pull');
  }
  const forecast = d.forecast();
  sim.startRest();
  while (!sim.state.restPeakReached) { sim.step(); real += SI.FIXED_DT / 15; }
  const report = sim.evaluateResult(false);
  return { d, report, real, forecast };
}

test('开场：牛排已在锅里煎出底面焦壳，等玩家翻面', () => {
  const d = createFirstOrder(SI, KB);
  assert.equal(d.beat(), 'flip');
  assert.equal(d.scale(), 0);
  assert.ok(d.sim.state.crust[0] > 70, '翻面后要能看到明显焦壳');
  assert.equal(d.sim.state.crust[1], 0);
});

test('只接受当前节拍的动作，连点不会跳步', () => {
  const d = createFirstOrder(SI, KB);
  assert.equal(d.act('off'), false);
  assert.equal(d.act('butter'), false);
  assert.equal(d.act('pull'), false);
  d.sim.flip();
  d.flipped();
  assert.equal(d.beat(), 'heat');
  d.flipped();
  assert.equal(d.beat(), 'heat');
  assert.equal(d.act('off'), false, '封壳没完成前不能关火');
});

test('余温预测等于真实峰值', () => {
  const r = play({ pullAt: 55 });
  assert.ok(Math.abs(r.forecast - r.report.coreMax) < 0.05, `${r.forecast} / ${r.report.coreMax}`);
});

test('客人的评价与结算标出的熟度一致', () => {
  for (const c of [0, 52.6, 53, 54, 57, 58.3, 58.6, 60]) {
    const { d, report } = play({ pullAt: c });
    assert.equal(d.verdict(report.coreMax) === 'hit', report.doneness.name_zh === '三分熟', `${report.coreMax}℃ ${report.doneness.name_zh}`);
  }
});

test('正中段起锅至少 90 分，最佳为 S；过早过晚都更低', () => {
  const at = (c) => play({ pullAt: c }).report;
  for (const c of [54, 55, 56, 56.8]) assert.ok(at(c).total >= 90, `${c}℃ → ${at(c).total}`);
  const best = at(ORDER.targetC);
  assert.equal(best.stamp, 'S');
  assert.ok(play({ pullAt: 0 }).report.total < 90);
  assert.ok(at(62).total < 85);
});

test('一直不起锅会被代为起锅，不会卡死，分数明显更低', () => {
  const r = play();
  assert.equal(r.d.beat(), 'done');
  assert.ok(r.report.total < 80, `${r.report.total}`);
  assert.equal(r.d.verdict(r.report.coreMax), 'over');
});

test('从第一眼到可以下刀不超过 50 秒', () => {
  const r = play({ pullAt: ORDER.targetC, reactSec: 2 });
  assert.ok(r.real <= 50, `${r.real.toFixed(1)} 秒`);
});

test('两面都有焦壳，切开时朝上的一面不是生白的', () => {
  const { crust } = play({ pullAt: ORDER.targetC }).d.sim.state;
  assert.ok(crust[1] >= 70 && crust[0] >= 35, crust.join('/'));
});

test('预测分帧推进时不影响正在煎的牛排', () => {
  const a = createFirstOrder(SI, KB);
  const b = createFirstOrder(SI, KB);
  for (const d of [a, b]) {
    d.sim.flip();
    d.flipped();
    while (d.beat() !== 'pull') {
      if (d.scale() === 0) { d.act(d.beat()); continue; }
      d.sim.step();
      d.afterStep();
      if (d === a) d.tickForecast(120);
    }
  }
  assert.deepEqual(Array.from(a.sim.state.T), Array.from(b.sim.state.T));
});
