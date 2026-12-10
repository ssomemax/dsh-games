// 离线打法：与游戏 startSear 相同的起锅条件，供得分基线与难度校验共用
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
export const SI = require(path.join(root, 'physics', 'si_engine.js'));
export const KB = JSON.parse(fs.readFileSync(path.join(root, 'data', 'steak_culinary_knowledge_base.json'), 'utf8'));

export const CUTS = ['filet_mignon', 'ribeye', 'striploin', 'flat_iron'];
export const GRADES = ['aus_m3', 'aus_m6', 'aus_m9'];
export const THICKS = [20, 30, 40];
export const PANS = ['cast_iron', 'non_stick', 'tri_ply_stainless'];
export const OILS = ['canola_oil', 'extra_virgin_olive_oil', 'none'];

export function makeSim(cutId, gradeId, thicknessMm, panId, oilId, surfaceStateId, extra) {
  const oil = oilId === 'none' ? null : KB.cooking_fats_and_oils.find((x) => x.id === oilId);
  const initialPanTempC = panId === 'non_stick' ? 196 : oil && oil.smoke_point_c.default <= 195 ? 186 : 200;
  return SI.createSimulation(KB, {
    cutId, gradeId, panId, oilId, surfaceStateId, thicknessMm, initialPanTempC,
    stoveLevel: panId === 'non_stick' ? 2 : 3,
    ...extra
  });
}

export function finish(sim) {
  sim.startRest();
  for (let n = 0; !sim.state.restPeakReached && n < 9000; n++) sim.step();
  return sim.evaluateResult(false);
}

// 懒人：不调火，60 秒翻一次，到提示就起锅
export function lazy(sim) {
  const st = sim.state;
  const ideal = st.cut.recommended_core_temp_c.ideal;
  for (let n = 0; sim.getCoreTemp() < ideal - 5.2 && n < 12000; n++) {
    sim.step();
    if (st.searTime - st.lastFlipTime >= 60) sim.flip();
  }
}

// 固定配方：封壳后降温，黄油香料勺淋
export function recipe(sim) {
  const st = sim.state;
  const ideal = st.cut.recommended_core_temp_c.ideal;
  for (let n = 0; sim.getCoreTemp() < ideal - 8.2 && n < 20000; n++) {
    if (st.hasFatCapEdge && st.fatCapRendered < 78 && st.posture !== 'edge' && st.searTime < 1) sim.setPosture('edge');
    if (st.posture === 'edge' && st.fatCapRendered >= 78) sim.setPosture('flat');
    if (st.posture !== 'edge' && st.searTime - st.lastFlipTime >= 16) sim.flip();
    if ((st.crust[0] + st.crust[1]) / 2 < 68) {
      sim.setStovePowerW(st.panTemp > 202 ? 700 : 1850);
    } else {
      sim.setStovePowerW(st.panTemp > 142 ? 0 : st.panTemp < 130 ? 850 : 250);
      if (!st.aromatics.garlic && st.panTemp <= 165) {
        sim.setAromatic('garlic', true);
        sim.setAromatic('thyme', true);
      }
      if (!st.butterAdded && st.panTemp <= 145) sim.addButter();
      if (st.butterAdded && st.panTemp <= 150) sim.triggerBaste(0.95);
    }
    sim.step();
  }
}

export function scoreAll() {
  const rows = {};
  for (const [name, play] of Object.entries({ lazy, recipe })) {
    for (const c of CUTS) for (const g of GRADES) for (const t of THICKS) for (const p of PANS) for (const o of OILS) {
      const sim = makeSim(c, g, t, p, o, 'pat_dry');
      play(sim);
      const r = finish(sim);
      rows[[name, c, g, t, p, o].join('|')] = [r.total, ...r.dims.map((d) => d.score), Number(r.coreMax.toFixed(4))];
    }
  }
  return rows;
}
