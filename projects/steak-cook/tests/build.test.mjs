import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { root } from './strategies.mjs';
import { buildAll, staleOutputs, PLAY_MODULES } from '../scripts/build.mjs';

test('提交的产物与源码一致', () => {
  assert.deepEqual(staleOutputs(), [], '请运行 node scripts/build.mjs 后再提交');
});

test('背景音乐只内嵌在网页版，微信版走包内 mp3', () => {
  const out = buildAll();
  assert.ok(out['dist/index.html'].includes('data:audio/mpeg;base64,'));
  assert.ok(!out['wx-minigame/js/core-game.js'].includes('data:audio/mpeg;base64,'));
  assert.ok(fs.existsSync(path.join(root, 'wx-minigame/audio/bgm_bistro_loop.mp3')));
});

test('微信主包不超过 1 MB', () => {
  const ignored = (name) => name.endsWith('.md') || name.startsWith('.studio');
  const size = (dir) => fs.readdirSync(dir, { withFileTypes: true }).reduce((sum, f) => {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) return sum + size(p);
    return ignored(f.name) ? sum : sum + fs.statSync(p).size;
  }, 0);
  const bytes = size(path.join(root, 'wx-minigame'));
  assert.ok(bytes <= 1024 * 1024, `当前 ${(bytes / 1024).toFixed(0)} KB，超过 1024 KB`);
});

test('play/ 模块只用微信工程能直接运行的旧语法', () => {
  for (const m of PLAY_MODULES) {
    const code = fs.readFileSync(path.join(root, m.file), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
    const bad = code.match(/\b(let|const|class)\s|=>|`|\.\.\./);
    assert.equal(bad, null, `${m.file} 用了新语法「${bad && bad[0]}」，请改成 var / function 写法`);
  }
});

test('DESIGN.md 的配色表与 game.js 的 PAL 一致', () => {
  const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
  const src = read('game.js');
  const pal = src.slice(src.indexOf('var PAL = {'), src.indexOf('};', src.indexOf('var PAL = {')));
  const doc = read('DESIGN.md');
  const table = doc.slice(doc.indexOf('## 配色'), doc.indexOf('## 画法'));
  const missing = table.match(/#[0-9A-F]{6}/g).filter((c) => !pal.includes(c));
  assert.deepEqual(missing, [], '改颜色时 DESIGN.md 与 PAL 要一起改');
});
