// 样片的最低限度检查：物理没走样、四档熟度名副其实、引擎可重复
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { RECIPES, runToEnd } from '../src/cook.js';
import { SI } from '../src/generated/physics.js';

const html = readFileSync(new URL('../../steak-cook/dist/index.html', import.meta.url), 'utf8');
const kb = html.split('\n').find((l) => l.trimStart().startsWith('var EMBEDDED_KB = '));
const phys = html.slice(html.indexOf('/* __EMBED_PHYSICS_START__ */'), html.indexOf('/* __EMBED_PHYSICS_END__ */'));
const origin = new Function(`${kb}\n${phys}\nreturn { KB: EMBEDDED_KB, SI: SteakSIPhysics };`)();

const drive = (engine, KB) => {
  const s = engine.createSimulation(KB, { cutId: 'ribeye', gradeId: 'aus_m6', panId: 'cast_iron', oilId: 'canola_oil', surfaceStateId: 'pat_dry', thicknessMm: 30, initialPanTempC: 200, stoveLevel: 3 });
  for (let i = 0; i < 3000; i++) { if (i % 300 === 299) s.flip(); if (i === 2000) s.addButter(); s.step(); }
  return [...s.state.T, ...s.state.maxT, ...s.state.crust, s.state.panTemp];
};
assert.deepEqual(drive(SI, origin.KB), drive(origin.SI, origin.KB), '3D 样片的物理和 2D 版算出来不一样，重新执行 npm run extract');

for (const [key, want] of [['rare', '一分熟'], ['mediumRare', '三分熟'], ['medium', '五分熟']]) {
  const a = runToEnd(RECIPES[key]).report, b = runToEnd(RECIPES[key]).report;
  assert.equal(a.doneness.name_zh, want, `${key} 应该煎成${want}，实际 ${a.doneness.name_zh}，请调 cook.js 的 pullAt`);
  assert.equal(a.total, b.total, '同样打法两次得分不同');
}
assert.ok(runToEnd(RECIPES.burnt).report.avgChar > 60, '焦糊对照组不够焦');
console.log('检查通过：物理与 2D 版逐位一致，熟度对照准确，结果可重复');
