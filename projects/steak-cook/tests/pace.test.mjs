import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { root } from './strategies.mjs';

const { createPace } = createRequire(import.meta.url)(path.join(root, 'play/pace.js'));

const sear = (lead = 0) => {
  const p = createPace();
  p.reset('sear', lead);
  return p;
};

test('煎制默认 4 倍、醒肉默认 15 倍，开头可留几秒正常速度', () => {
  assert.equal(sear().scale(), 4);
  const p = sear(1.5);
  assert.equal(p.scale(), 1);
  p.tick(1.6);
  assert.equal(p.scale(), 4);
  p.reset('rest', 0);
  assert.equal(p.scale(), 15);
});

test('普通提示减速 2.5 秒后自己恢复', () => {
  const p = sear();
  assert.equal(p.brake('notice'), true);
  assert.equal(p.scale(), 1);
  p.tick(2.4);
  assert.equal(p.scale(), 1);
  p.tick(0.2);
  assert.equal(p.scale(), 4);
});

test('临近起锅：减速后只回到 2 倍；余温达峰：停在 1 倍', () => {
  const p = sear();
  p.brake('near');
  p.tick(3);
  assert.equal(p.scale(), 2);
  p.brake('notice');
  p.tick(3);
  assert.equal(p.scale(), 2);

  p.reset('rest', 0);
  assert.equal(p.brake('final'), true);
  p.tick(60);
  assert.equal(p.scale(), 1);
});

test('玩家关掉快进后不再自动恢复，提示也不重复刹车', () => {
  const p = sear();
  p.toggle();
  assert.equal(p.scale(), 1);
  assert.equal(p.brake('notice'), false);
  p.tick(30);
  assert.equal(p.scale(), 1);
  p.toggle();
  assert.equal(p.scale(), 4);
});

test('减速期间点按钮立即恢复快进，而不是把它关掉', () => {
  const p = sear();
  p.brake('notice');
  p.toggle();
  assert.equal(p.scale(), 4);
});

test('按住按钮临时快进，松手回到原状态', () => {
  const p = sear();
  p.toggle();
  p.press(true);
  assert.equal(p.scale(), 4);
  p.press(false);
  assert.equal(p.scale(), 1);
});

test('手动关快进时经过临近起锅，再开快进也只有 2 倍', () => {
  const p = sear();
  p.toggle();
  p.brake('near');
  p.toggle();
  assert.equal(p.scale(), 2);
});

test('换阶段清空上一阶段的减速，但保留玩家关掉快进的选择', () => {
  const p = sear();
  p.toggle();
  p.reset('rest', 0);
  assert.equal(p.scale(), 1);
});
