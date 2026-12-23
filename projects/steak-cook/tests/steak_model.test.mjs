import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { root } from './strategies.mjs';

const module = { exports: {} };
new Function('module', 'exports', fs.readFileSync(path.join(root, 'play/steak_model.js'), 'utf8'))(module, module.exports);
const M = module.exports;
const SI = createRequire(import.meta.url)(path.join(root, 'physics/si_engine.js'));

const W = 200;
const H = 146;
const make = (cut, imf) => M.buildTop(cut, imf, W, H, 84, 56, 12);
const topFat = (m) => {
  let fat = 0;
  let n = 0;
  m.kind.forEach((k, i) => { if (k === 1) { fat += m.fat[i]; n++; } });
  return fat / n;
};
const shade = (m, crust) => {
  const lut = new Float32Array(303);
  for (let i = 0; i <= 100; i++) lut.set(SI.crustColorFromState([176, 46, 50], i, 0), i * 3);
  const data = new Uint8ClampedArray(W * H * 4);
  M.shadeTop(m, { meatLut: lut, crust, charAmt: 0, wet: 0 }, data);
  return data;
};

test('油花等级越高，牛排上的脂肪越多', () => {
  for (const cut of ['ribeye', 'striploin', 'filet_mignon', 'flat_iron']) {
    const [lo, mid, hi] = [6.2, 16.2, 29.5].map((imf) => topFat(make(cut, imf)));
    assert.ok(lo < mid && mid < hi, `${cut}: ${lo} ${mid} ${hi}`);
  }
});

test('西冷的脂肪帽在上缘，菲力几乎没有脂肪边', () => {
  const share = (m) => {
    let up = 0;
    for (let i = 0; i < W * 50; i++) if (m.kind[i] === 1) up += m.fat[i];
    return up;
  };
  assert.ok(share(make('striploin', 6.2)) > share(make('filet_mignon', 6.2)) * 2);
});

test('同一块肉每次算出来都一样，分几帧算与一次算完也一样', () => {
  const a = make('ribeye', 16.2);
  const job = M.startTop('ribeye', 16.2, W, H, 84, 56, 12);
  let t = 0;
  let steps = 0;
  while (!M.stepTop(job, 5, () => ++t)) steps++;
  assert.ok(steps > 3, '应当分成多步');
  assert.deepEqual(shade(job.model, 40), shade(a, 40));
});

test('焦壳越重，表面越深', () => {
  const m = make('ribeye', 16.2);
  const lum = (d) => d.reduce((s, v, i) => (i % 4 === 3 ? s : s + v), 0);
  const [a, b, c] = [20, 50, 90].map((x) => lum(shade(m, x)));
  assert.ok(a > b && b > c, `${a} ${b} ${c}`);
});
