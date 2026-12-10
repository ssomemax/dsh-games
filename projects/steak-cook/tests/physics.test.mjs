import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { root, makeSim, finish, scoreAll } from './strategies.mjs';

test('324 种配置的得分与 1.0.0 逐一相同', () => {
  const base = JSON.parse(fs.readFileSync(path.join(root, 'tests/fixtures/score_baseline.json'), 'utf8'));
  const now = scoreAll();
  assert.equal(Object.keys(now).length, 648);
  for (const key of Object.keys(base)) assert.deepEqual(now[key], base[key], key);
});

test('目标中心温缺省为部位理想温，指定后熟度分以它为准', () => {
  const cook = (extra) => {
    const sim = makeSim('ribeye', 'aus_m3', 20, 'cast_iron', 'canola_oil', 'pat_dry', extra);
    for (let i = 0; i < 1500; i++) { if (i % 300 === 299) sim.flip(); sim.step(); }
    return finish(sim);
  };
  const byDefault = cook();
  assert.equal(byDefault.targetCore, 58);
  const exact = cook({ targetCoreC: byDefault.coreMax });
  assert.equal(exact.targetCore, byDefault.coreMax);
  assert.equal(exact.dims[0].score, 100);
  assert.deepEqual(exact.dims.slice(1), byDefault.dims.slice(1));
});

test('forkToRest 给出当场起锅的真实峰值，且不影响原模拟', () => {
  const sim = makeSim('ribeye', 'aus_m6', 20, 'cast_iron', 'canola_oil', 'pat_dry');
  sim.setAromatic('garlic', true);
  for (let i = 0; i < 1600; i++) { if (i % 300 === 299) sim.flip(); sim.step(); }
  const before = JSON.stringify([Array.from(sim.state.T), sim.state.aromatics, sim.state.mode, sim.state.crust]);
  const fork = sim.forkToRest();
  while (!fork.state.restPeakReached) fork.step();
  fork.state.aromatics.garlic = false;
  fork.state.crust[0] = -1;
  assert.equal(JSON.stringify([Array.from(sim.state.T), sim.state.aromatics, sim.state.mode, sim.state.crust]), before);
  sim.startRest();
  while (!sim.state.restPeakReached) sim.step();
  assert.equal(fork.state.peakCoreTemp, sim.state.peakCoreTemp);
  assert.equal(fork.state.pullCoreTemp, sim.state.pullCoreTemp);
});
