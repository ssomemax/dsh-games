import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { root, SI, KB } from './strategies.mjs';

const { lossLine } = createRequire(import.meta.url)(path.join(root, 'play/loss_reason.js'));

// 真实引擎跑一块肉；steer 每步调整操作，返回 true 表示起锅
function cook(opts, steer) {
  const sim = SI.createSimulation(KB, {
    cutId: 'ribeye', gradeId: 'aus_m6', panId: 'cast_iron', oilId: 'canola_oil',
    surfaceStateId: 'pat_dry', thicknessMm: 20, initialPanTempC: 200, stoveLevel: 3, ...opts
  });
  for (let i = 0; i < 12000 && !steer(sim, sim.state); i++) sim.step();
  sim.startRest();
  while (!sim.state.restPeakReached) sim.step();
  return { line: lossLine(sim.evaluateResult(false), sim.state), report: sim.evaluateResult(false), st: sim.state };
}

// 只保留一项低分，单独检查那一项的说法
const only = (label, r) => lossLine({ ...r.report, dims: r.report.dims.filter((d) => d.label === label).map((d) => ({ ...d, score: 50 })) }, r.st);

test('大火一直冒烟但焦壳够厚：说油冒烟，不说上色不够', () => {
  const r = cook({}, (sim, st) => {
    sim.setStovePowerW(2100);
    if (st.searTime - st.lastFlipTime >= 30) sim.flip();
    return st.searTime > 120;
  });
  assert.ok(r.report.avgCrust >= 65 && r.st.oilSmokePenalty > 20, `${r.report.avgCrust} / ${r.st.oilSmokePenalty}`);
  assert.match(only('焦壳', r), /冒烟|煎糊/);
});

test('小火没上色：说上色不够', () => {
  const r = cook({ initialPanTempC: 120 }, (sim, st) => { sim.setStovePowerW(250); return st.searTime > 120; });
  assert.match(only('焦壳', r), /上色不够/);
});

test('下了黄油却几乎没淋：说没淋够', () => {
  const r = cook({}, (sim, st) => {
    sim.setStovePowerW(0);
    if (st.panTemp < 140 && !st.butterAdded) sim.addButter();
    return st.butterAdded && st.searTime > 200;
  });
  assert.match(only('香气', r), /没淋够/);
});

test('中心温高低说对方向，六项都高时不硬挑毛病', () => {
  const dims = [{ label: '熟度', score: 40 }, { label: '焦壳', score: 95 }];
  assert.match(lossLine({ dims, coreMax: 50, targetCore: 55 }, {}), /低了 5\.0℃/);
  assert.match(lossLine({ dims, coreMax: 62, targetCore: 55 }, {}), /高了 7\.0℃/);
  assert.equal(lossLine({ dims: [{ label: '熟度', score: 93 }] }, {}), '六项都在 90 分以上');
});
