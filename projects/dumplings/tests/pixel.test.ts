import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wrapLines } from '../src/render/draw.ts';
import { scene } from '../src/render/scenery.ts';
import { GLYPHS } from '../src/render/digits.ts';
import { Pix, rgb, shade } from '../src/render/pixel.ts';

test('倒计时数字字形可区分且不越界', () => {
  const digits = Array.from('0123456789', k => GLYPHS[k]!);
  assert.equal(new Set(digits.map(d=>d.join(','))).size,10);
  for (const d of digits) {
    assert.equal(d.length,7);
    assert.ok(d.every(row => row > 0 && row < 32));
  }
  assert.deepEqual(GLYPHS[0],[14,27,27,27,27,27,14]);
  assert.equal(GLYPHS[',']!.length,8);
  assert.equal(GLYPHS[':']![3],0);
});

test('暗部色相：绿转青，黄转橙棕，亮度降低', () => {
  const green = rgb(shade('#00FF00',-0.5));
  const yellow = rgb(shade('#FFFF00',-0.5));
  assert.ok((green & 255) > 0 && (green >> 8 & 255) < 255);
  assert.ok((yellow >> 16) > (yellow >> 8 & 255) && (yellow >> 16) < 255);
});

test('七个主场地与双节场地覆盖底图，除夕切换夜景', () => {
  const layouts = new Set<string>();
  for (let id = 0; id <= 8; id++) {
    const day = new Pix(250, 180);
    scene(day, id, 81, 110, id === 6 || id === 8, '#D64B38');
    assert.ok(day.data.every(v => v >= 0), '场地未填满 ' + id);
    layouts.add(day.data.slice(25*250, 80*250).join());
    if (id < 6) {
      const night = new Pix(250, 180);
      scene(night, id, 81, 110, true, '#D64B38');
      assert.notDeepEqual(day.data, night.data);
    }
  }
  assert.equal(layouts.size, 9);
});

test('折行时标点不落行首，文字不丢', () => {
  const w = (s: string) => s.length;
  const lines = wrapLines('面醒得真软和，捏褶都不带粘手的。', 15, w);
  assert.deepEqual(lines, ['面醒得真软和，捏褶都不带粘手', '的。']);
  const long = '“远亲不如近邻，今晚这层楼的灯都为你家亮着！”';
  for (let max = 4; max < 24; max++) {
    const out = wrapLines(long, max, w);
    assert.equal(out.join(''), long);
    assert.ok(out.every((l) => l.length <= max && !/^[，。！？”]/.test(l)), out.join('|'));
  }
});
