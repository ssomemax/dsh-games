/** 单局模拟：纯逻辑，不碰画面和平台。画面层每帧调用 stepRun 并读取 run.events。 */
import { BALANCE } from '../config/balance.ts';
import { TREASURES } from '../config/treasures.ts';
import type { RunStats } from './progress.ts';
import type { Rng } from './rng.ts';
import { between, createRng } from './rng.ts';
import type { SaveData } from './save.ts';

const B = BALANCE.run;

export interface Loot {
  id: number;
  kind: number;
  depth: number;
  side: -1 | 1;
  value: number;
  /** 已有搬运鼹鼠认领 */
  claimed: boolean;
}

/** 发光裂缝：u、v 是 0–1 的相对位置，由画面层换算成屏幕坐标 */
export interface Crack { u: number; v: number; left: number }

export interface Hauler {
  phase: 'rest' | 'down' | 'up';
  depth: number;
  rest: number;
  /** 下行时认领的宝物，按深度从深到浅 */
  plan: Loot[];
  cargo: Loot[];
}

export type RunEvent =
  | { type: 'found'; loot: Loot }
  /** 狂挖中挖到：不落地，直接到账 */
  | { type: 'flown'; loot: Loot }
  | { type: 'banked'; value: number; count: number }
  | { type: 'tremor' }
  | { type: 'alarm' }
  | { type: 'collapse' };

/** digging：进行中；caving：洞顶塌下，等玩家决定是否撑住；over：已结算 */
export type RunStatus = 'digging' | 'caving' | 'over';

export interface Run {
  stats: RunStats;
  rng: Rng;
  status: RunStatus;
  time: number;
  depth: number;
  boost: number;
  /** 手指正按着屏幕 */
  holding: boolean;
  /** 裂缝用自己的随机数，点不点都不影响宝物分布 */
  crackRng: Rng;
  crack: Crack | null;
  nextCrack: number;
  combo: number;
  /** 重击后还没冲完的挖掘秒数 */
  dash: number;
  /** 狂挖剩余秒数，0 表示不在狂挖 */
  frenzyLeft: number;
  quake: number;
  nextTremor: number;
  nextLootAt: number;
  nextLootId: number;
  /** 还在洞里的宝物（含已认领、未背走的） */
  ground: Loot[];
  haulers: Hauler[];
  banked: number;
  bankedByKind: number[];
  holdUsed: boolean;
  holdLeft: number;
  alarmUsed: boolean;
  alarmLeft: number;
  events: RunEvent[];
}

export interface RunResult {
  kind: 'cashout' | 'collapse';
  depth: number;
  duration: number;
  banked: number;
  carried: number;
  bonus: number;
  lost: number;
  coins: number;
  byKind: number[];
}

export function createRun(stats: RunStats, seed: number): Run {
  const rng = createRng(seed);
  return {
    stats,
    rng,
    status: 'digging',
    time: 0,
    depth: stats.startDepth,
    boost: 0,
    holding: false,
    crackRng: createRng(seed ^ 0x5f3759df),
    crack: null,
    nextCrack: B.crackFirst,
    combo: 0,
    dash: 0,
    frenzyLeft: 0,
    quake: 0,
    nextTremor: between(rng, B.tremorGap[0], B.tremorGap[1]),
    nextLootAt: stats.startDepth + B.lootSpacing,
    nextLootId: 1,
    ground: [],
    haulers: Array.from({ length: stats.haulers }, (_, i) => ({
      phase: 'rest' as const, depth: 0, rest: i * 0.45, plan: [], cargo: [],
    })),
    banked: 0,
    bankedByKind: TREASURES.map(() => 0),
    holdUsed: false,
    holdLeft: 0,
    alarmUsed: false,
    alarmLeft: 0,
    events: [],
  };
}

export function tapDig(run: Run): void {
  if (run.status === 'digging') run.boost = Math.min(1, run.boost + B.boostPerTap);
}

/** 点中裂缝：往前冲一截并累计连击，攒满进入狂挖。没有裂缝可点时返回 null。 */
export function hitCrack(run: Run): { combo: number; frenzy: boolean } | null {
  if (run.status !== 'digging' || !run.crack) return null;
  run.crack = null;
  run.nextCrack = between(run.crackRng, B.crackGap[0], B.crackGap[1]);
  run.boost = 1;
  run.dash = B.crackSeconds;
  const combo = ++run.combo;
  const frenzy = combo >= B.comboForFrenzy;
  if (frenzy) {
    run.combo = 0;
    run.frenzyLeft = B.frenzySeconds;
  }
  return { combo, frenzy };
}

/** 当前点击加速倍率，1 表示没有加速 */
export function boostMultiplier(run: Run): number {
  const tapped = 1 + run.boost * (B.boostBonus + B.boostShallowBonus * Math.exp(-run.depth / B.boostShallowDepth));
  return run.frenzyLeft > 0 ? tapped * B.frenzyDig : tapped;
}

export function digRate(run: Run): number {
  return (run.stats.digSpeed * boostMultiplier(run)) / (1 + run.depth / B.hardnessDepth);
}

export function quakeRate(run: Run): number {
  return (B.quakeRate * (1 + run.depth / B.quakeDepth) * run.stats.quakePace) / run.stats.resist;
}

/** 帧间隔可能很大（切后台回来、低端机掉帧），按固定小步推进保证结果稳定。 */
export function stepRun(run: Run, dt: number): void {
  let left = Math.min(dt, 0.25);
  while (left > 0 && run.status === 'digging') {
    const h = Math.min(left, 1 / 30);
    tick(run, h);
    left -= h;
  }
}

function tick(run: Run, dt: number): void {
  run.time += dt;
  const dash = Math.min(run.dash, dt * B.dashSpeed);
  run.dash -= dash;
  run.depth += digRate(run) * (dt + dash);
  while (run.nextLootAt <= run.depth) {
    spawnLoot(run, run.nextLootAt);
    run.nextLootAt += B.lootSpacing * between(run.rng, 0.7, 1.3);
  }
  stepRhythm(run, dt);
  for (const h of run.haulers) moveHauler(run, h, dt);
  stepQuake(run, dt);
}

/** 干劲流失、裂缝出没、狂挖倒计时 */
function stepRhythm(run: Run, dt: number): void {
  if (run.frenzyLeft > 0) {
    run.boost = 1;
    run.frenzyLeft = Math.max(0, run.frenzyLeft - dt);
    return;
  }
  if (run.holding && run.boost < B.holdBoost) run.boost = Math.min(B.holdBoost, run.boost + B.holdRise * dt);
  else run.boost *= Math.exp(-B.boostDecay * dt);
  if (run.crack) {
    run.crack.left -= dt;
    if (run.crack.left > 0) return;
    run.crack = null;
    run.combo = Math.max(0, run.combo - B.comboMiss);
    run.nextCrack = between(run.crackRng, B.crackGap[0], B.crackGap[1]);
    return;
  }
  run.nextCrack -= dt;
  if (run.nextCrack <= 0) run.crack = { u: run.crackRng(), v: run.crackRng(), left: B.crackLife };
}

export function lootWeight(kind: number, depth: number): number {
  const t = TREASURES[kind]!;
  if (depth < t.minDepth) return 0;
  if (depth <= t.peak) return 0.25 + 0.75 * ((depth - t.minDepth) / (t.peak - t.minDepth));
  return Math.max(0.04, Math.exp(-(depth - t.peak) / (40 + t.peak * 0.6)));
}

function spawnLoot(run: Run, depth: number): void {
  const weights = TREASURES.map((_, k) => lootWeight(k, depth));
  let roll = run.rng() * weights.reduce((a, b) => a + b, 0);
  let kind = 0;
  for (let k = 0; k < weights.length; k++) {
    if (weights[k]! <= 0) continue;
    kind = k;
    roll -= weights[k]!;
    if (roll <= 0) break;
  }
  const id = run.nextLootId++;
  const loot: Loot = {
    id, kind, depth, side: id % 2 === 0 ? 1 : -1, value: TREASURES[kind]!.value * run.stats.value, claimed: false,
  };
  if (run.frenzyLeft > 0) {
    run.banked += loot.value;
    run.bankedByKind[kind]! += 1;
    run.events.push({ type: 'flown', loot });
    return;
  }
  run.ground.push(loot);
  run.events.push({ type: 'found', loot });
}

/** 从没人认领的宝物里挑最值钱的，写进计划 */
function claim(run: Run, h: Hauler, maxDepth: number): void {
  const room = B.haulCapacity - h.plan.length;
  if (room <= 0) return;
  const free = run.ground.filter((l) => !l.claimed && l.depth <= maxDepth);
  free.sort((a, b) => b.value - a.value || a.depth - b.depth);
  for (const loot of free.slice(0, room)) {
    loot.claimed = true;
    h.plan.push(loot);
  }
  h.plan.sort((a, b) => b.depth - a.depth);
}

function moveHauler(run: Run, h: Hauler, dt: number): void {
  const reach = run.stats.haulSpeed * dt;
  if (h.phase === 'rest') {
    h.rest -= dt;
    if (h.rest > 0) return;
    claim(run, h, Infinity);
    if (h.plan.length > 0) h.phase = 'down';
    return;
  }
  if (h.phase === 'down') {
    const bottom = h.plan[0]!.depth;
    h.depth = Math.min(bottom, h.depth + reach);
    if (h.depth < bottom) return;
    claim(run, h, h.depth);
    h.phase = 'up';
  } else {
    h.depth = Math.max(0, h.depth - reach);
  }
  while (h.plan.length > 0 && h.plan[0]!.depth >= h.depth) {
    const loot = h.plan.shift()!;
    run.ground.splice(run.ground.indexOf(loot), 1);
    h.cargo.push(loot);
  }
  if (h.depth > 0) return;
  const value = sum(h.cargo);
  for (const l of h.cargo) run.bankedByKind[l.kind]! += 1;
  run.banked += value;
  run.events.push({ type: 'banked', value, count: h.cargo.length });
  h.cargo = [];
  h.phase = 'rest';
  h.rest = B.unloadTime;
}

function stepQuake(run: Run, dt: number): void {
  if (run.holdLeft > 0) {
    run.holdLeft = Math.max(0, run.holdLeft - dt);
    if (run.holdLeft === 0) cave(run);
    return;
  }
  if (run.alarmLeft > 0) {
    run.alarmLeft = Math.max(0, run.alarmLeft - dt);
    if (run.alarmLeft === 0) cave(run);
    return;
  }
  run.quake += quakeRate(run) * dt;
  if (run.quake >= B.tremorFrom) {
    run.nextTremor -= dt;
    if (run.nextTremor <= 0) {
      run.quake += between(run.rng, B.tremorJump[0], B.tremorJump[1]);
      run.nextTremor = between(run.rng, B.tremorGap[0], B.tremorGap[1]);
      run.events.push({ type: 'tremor' });
    }
  }
  if (run.quake < 1) return;
  run.quake = 1;
  if (run.stats.alarm && !run.alarmUsed) {
    run.alarmUsed = true;
    run.alarmLeft = B.alarmSeconds;
    run.events.push({ type: 'alarm' });
    return;
  }
  cave(run);
}

function cave(run: Run): void {
  run.status = 'caving';
  run.events.push({ type: 'collapse' });
}

export const canHold = (run: Run): boolean => run.status === 'caving' && !run.holdUsed;

/** 看完视频：撑住洞顶，再挖 20 秒。这 20 秒内仍可随时收工。 */
export function holdRoof(run: Run): boolean {
  if (!canHold(run)) return false;
  run.holdUsed = true;
  run.holdLeft = B.holdSeconds;
  run.status = 'digging';
  return true;
}

const sum = (list: readonly Loot[]): number => list.reduce((a, l) => a + l.value, 0);
export const carriedValue = (run: Run): number => run.haulers.reduce((a, h) => a + sum(h.cargo), 0);
export const groundValue = (run: Run): number => sum(run.ground);

/** 结束一局。收工：已运回 + 背上的 + 平安奖；塌方：只有已运回的。 */
export function finishRun(run: Run, kind: RunResult['kind']): RunResult {
  if (run.status === 'over') throw new Error('这一局已经结算过了');
  if (kind === 'cashout' && run.status !== 'digging') throw new Error('塌方后不能再收工');
  run.status = 'over';
  const safe = kind === 'cashout';
  const onBacks = carriedValue(run);
  const carried = safe ? onBacks : 0;
  const bonus = safe ? (run.banked + carried) * B.safeBonus : 0;
  const byKind = [...run.bankedByKind];
  if (safe) for (const h of run.haulers) for (const l of h.cargo) byKind[l.kind]! += 1;
  return {
    kind,
    depth: run.depth,
    duration: run.time,
    banked: run.banked,
    carried,
    bonus,
    lost: groundValue(run) + (safe ? 0 : onBacks),
    coins: Math.floor(run.banked + carried + bonus),
    byKind,
  };
}

/** 把一局结果写进存档。翻倍奖励由看完视频后另外发放。 */
export function settleRun(save: SaveData, result: RunResult): void {
  save.coins += result.coins;
  save.bestDepth = Math.max(save.bestDepth, result.depth);
  save.recordDepth = Math.max(save.recordDepth, result.depth);
  save.bestRunCoins = Math.max(save.bestRunCoins, result.coins);
  save.runsTotal += 1;
  save.runsSinceInterstitial += 1;
  save.unfinishedBanked = 0;
}
