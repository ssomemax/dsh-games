import type { Run } from '../core/run.ts';
import type { Ctx } from './draw.ts';
import { clamp01, hash, line, mix, oval, poly } from './draw.ts';
import { drawMole } from './mole.ts';
import { drawTreasure } from './treasure.ts';

export const PX_PER_M = 34;
const SHAFT_X = 375;
const SHAFT_HALF = 118;

/** 同一个花园地层，越往下颜色越冷越深 */
const SOIL: readonly [depth: number, color: string][] = [
  [0, '#A8714B'], [25, '#935A48'], [70, '#7A4A52'], [140, '#5B4560'],
  [250, '#43406B'], [380, '#2E4365'], [550, '#1E3A52'], [1200, '#152436'],
];

export function soilColor(depth: number): string {
  for (let i = 1; i < SOIL.length; i++) {
    const [d1, c1] = SOIL[i]!;
    const [d0, c0] = SOIL[i - 1]!;
    if (depth <= d1) return mix(c0, c1, clamp01((depth - d0) / (d1 - d0)));
  }
  return SOIL[SOIL.length - 1]![1];
}

export function drawSky(c: Ctx, width: number, horizon: number, t: number): void {
  if (horizon <= 0) return;
  const g = c.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, '#8FD0D8');
  g.addColorStop(1, '#F8E9B8');
  c.fillStyle = g;
  c.fillRect(0, 0, width, horizon + 2);
  for (let i = 0; i < 3; i++) {
    const x = ((i * 310 + t * (5 + i * 2)) % (width + 240)) - 120;
    const y = horizon - 330 + i * 62;
    oval(c, x, y, 56, 18, 'rgba(255,255,255,0.75)');
    oval(c, x + 26, y - 14, 32, 20, 'rgba(255,255,255,0.75)');
  }
  // 远处树篱
  for (let i = 0; i < 11; i++) oval(c, i * 78, horizon - 4, 58, 44 + hash(i, 3) * 34, '#8CC08A');
  // 萝卜叶和小花
  for (let i = 0; i < 15; i++) {
    const x = 18 + i * 52 + hash(i, 1) * 18;
    if (x > 235 && x < 515) continue;
    const sway = Math.sin(t * 1.6 + i) * 4;
    const h = 34 + hash(i, 2) * 34;
    if (i % 3 === 0) {
      for (const k of [-1, 0, 1]) line(c, [x, horizon, x + k * 16 + sway, horizon - h], k ? '#4C9A5F' : '#63B877', 9);
      oval(c, x, horizon + 4, 15, 11, '#E5466F');
    } else {
      line(c, [x, horizon, x + sway, horizon - h], '#2F6E45', 4);
      const petal = i % 2 ? '#FFFFFF' : '#FFD166';
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        oval(c, x + sway + Math.cos(a) * 8, horizon - h + Math.sin(a) * 8, 6, 6, petal);
      }
      oval(c, x + sway, horizon - h, 5, 5, '#F08A4B');
    }
  }
}

/** 草皮：盖在天空和土层交界处，中间留出洞口 */
export function drawGrass(c: Ctx, width: number, horizon: number, gap: boolean): void {
  c.fillStyle = '#5BAA5F';
  if (gap) {
    c.fillRect(0, horizon - 4, SHAFT_X - SHAFT_HALF - 6, 26);
    c.fillRect(SHAFT_X + SHAFT_HALF + 6, horizon - 4, width, 26);
    oval(c, SHAFT_X - SHAFT_HALF - 30, horizon + 2, 52, 26, '#A8714B');
    oval(c, SHAFT_X + SHAFT_HALF + 30, horizon + 2, 52, 26, '#A8714B');
  } else c.fillRect(0, horizon - 4, width, 26);
  for (let x = 6; x < width; x += 24) {
    if (gap && Math.abs(x - SHAFT_X) < SHAFT_HALF + 60) continue;
    poly(c, [x - 12, horizon + 20, x + 12, horizon + 20, x + hash(x, 9) * 8 - 4, horizon + 36], '#5BAA5F');
    poly(c, [x - 7, horizon, x + 7, horizon, x + hash(x, 5) * 14 - 7, horizon - 16], '#77C277');
  }
}

export function drawSoil(c: Ctx, width: number, height: number, yOf: (d: number) => number, depthAt: (y: number) => number): void {
  const top = Math.max(0, depthAt(0));
  const yTop = Math.max(0, yOf(0));
  if (yTop >= height) return;
  const bottom = depthAt(height);
  const g = c.createLinearGradient(0, yTop, 0, height);
  for (let i = 0; i <= 4; i++) g.addColorStop(i / 4, soilColor(top + ((bottom - top) * i) / 4));
  c.fillStyle = g;
  c.fillRect(0, yTop, width, height - yTop);

  // 起伏的土层纹
  for (let k = Math.floor(top / 9); k * 9 < bottom; k++) {
    if (k < 1) continue;
    const y = yOf(k * 9);
    c.beginPath();
    c.moveTo(0, y);
    for (let x = 0; x <= width; x += 50) c.lineTo(x, y + Math.sin(x / 90 + k * 2.1) * 13);
    c.strokeStyle = 'rgba(255,235,210,0.10)';
    c.lineWidth = 12 + hash(k, 8) * 14;
    c.stroke();
  }
  // 石子、草根、小虫、亮晶晶
  for (let row = Math.floor(top / 2); row * 2 < bottom; row++) {
    for (let col = 0; col < 6; col++) {
      const r = hash(row, col);
      if (r > 0.62) continue;
      const x = (col + hash(row, col + 20)) * (width / 6);
      const d = (row + hash(row, col + 40)) * 2;
      if (d < 1) continue;
      const y = yOf(d);
      if (r < 0.34) {
        const s = 5 + r * 34;
        oval(c, x, y + 3, s, s * 0.7, 'rgba(20,10,30,0.22)', r * 6);
        oval(c, x, y, s, s * 0.7, d < 140 ? 'rgba(236,205,170,0.35)' : 'rgba(160,180,215,0.28)', r * 6);
      } else if (d < 45 && r < 0.46) {
        line(c, [x, y, x + 14, y + 22, x + 4, y + 44], 'rgba(240,215,170,0.40)', 5);
        line(c, [x + 12, y + 20, x + 30, y + 30], 'rgba(240,215,170,0.40)', 3);
      } else if (d < 90 && r < 0.475 && r > 0.46) {
        c.beginPath();
        c.arc(x, y, 12, 0, Math.PI);
        c.arc(x + 24, y, 12, Math.PI, Math.PI * 1.9);
        c.strokeStyle = '#E58A93';
        c.lineWidth = 8;
        c.lineCap = 'round';
        c.stroke();
      } else if (d > 170 && r < 0.48) {
        poly(c, [x, y - 10, x + 5, y, x, y + 10, x - 5, y], 'rgba(150,215,255,0.65)');
      }
    }
  }
}

const wobble = (d: number, side: number): number => Math.sin(d * 0.9 + side * 2) * 9 + Math.sin(d * 0.37 + side) * 8;

export interface WorldView { width: number; height: number; t: number; digging: boolean }

export function digScreenY(height: number): number { return height * 0.64; }

export function drawRunWorld(c: Ctx, run: Run, v: WorldView): void {
  const digY = digScreenY(v.height);
  const yOf = (d: number): number => digY + (d - run.depth) * PX_PER_M;
  const depthAt = (y: number): number => run.depth + (y - digY) / PX_PER_M;
  const surface = yOf(0);
  drawSky(c, v.width, Math.min(surface, v.height), v.t);
  drawSoil(c, v.width, v.height, yOf, depthAt);

  // 竖井
  const from = Math.max(0, depthAt(-40));
  const steps = Math.max(2, Math.ceil((run.depth - from) * 1.6));
  const edge = (side: -1 | 1, grow: number): number[] => {
    const pts: number[] = [];
    for (let i = 0; i <= steps; i++) {
      const d = from + ((run.depth - from) * i) / steps;
      pts.push(SHAFT_X + side * (SHAFT_HALF + grow + wobble(d, side)), yOf(d));
    }
    return pts;
  };
  const shaft = (grow: number, color: string): void => {
    const l = edge(-1, grow), r = edge(1, grow);
    c.beginPath();
    c.moveTo(l[0]!, l[1]!);
    for (let i = 2; i < l.length; i += 2) c.lineTo(l[i]!, l[i + 1]!);
    const end = digY + 52 + grow;
    c.bezierCurveTo(l[l.length - 2]! + 10, end, r[r.length - 2]! - 10, end, r[r.length - 2]!, r[r.length - 1]!);
    for (let i = r.length - 4; i >= 0; i -= 2) c.lineTo(r[i]!, r[i + 1]!);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  };
  // 壁龛：宝物待在洞壁两侧
  const visible = run.ground.filter((l) => { const y = yOf(l.depth); return y > -60 && y < v.height + 60; });
  for (const l of visible) oval(c, SHAFT_X + l.side * (SHAFT_HALF + 40), yOf(l.depth), 46, 34, '#231A30');
  shaft(10, 'rgba(25,14,32,0.35)');
  shaft(0, '#231A30');

  // 藤蔓梯子
  line(c, [SHAFT_X, Math.max(-20, surface - 20), SHAFT_X, digY + 10], '#587B45', 7);
  for (let d = Math.ceil(Math.max(0, from)); d < run.depth; d += 1.5) {
    const k = Math.round(d / 1.5) * 1.5;
    const s = Math.round(d / 1.5) % 2 ? 1 : -1;
    oval(c, SHAFT_X + s * 11, yOf(k), 11, 5, '#79A65B', s * 0.5);
  }
  for (const l of visible) {
    const x = SHAFT_X + l.side * (SHAFT_HALF + 34);
    if (l.value > 0 && l.kind >= 5) oval(c, x, yOf(l.depth), 40, 40, 'rgba(190,220,255,0.12)');
    drawTreasure(c, l.kind, x, yOf(l.depth), 1.05);
  }
  if (surface > -60 && surface < v.height + 40) drawGrass(c, v.width, surface, true);

  // 刨土的两只
  const speed = v.digging ? 1 + run.boost * 1.2 : 0;
  for (const side of [-1, 1] as const) {
    drawMole(c, SHAFT_X + side * 56, digY, {
      pose: v.digging ? 'dig' : 'stand', t: v.t * (speed || 1) + (side > 0 ? 0.22 : 0), scale: 1.12, flip: side < 0,
      gold: run.stats.goldShovel, hat: side < 0 ? '#B5763A' : '#9C5A4A',
    });
  }
  // 搬运鼹鼠：下行靠左，上行靠右
  run.haulers.forEach((h, i) => {
    const jitter = ((i % 5) - 2) * 9;
    if (h.phase === 'rest') {
      if (surface > -40 && surface < v.height) {
        drawMole(c, SHAFT_X - 170 - (i % 5) * 40, surface - 22 - Math.floor(i / 5) * 6, { pose: 'stand', t: v.t + i, scale: 0.72 });
      }
      return;
    }
    const y = yOf(h.depth);
    if (y < -60 || y > v.height + 60) return;
    const best = h.cargo.length ? Math.max(...h.cargo.map((l) => l.kind)) : undefined;
    drawMole(c, SHAFT_X + (h.phase === 'down' ? -62 : 62) + jitter, y, {
      pose: 'climb', t: v.t + i * 0.3, scale: 0.8, ...(best === undefined ? {} : { cargo: best }),
    });
  });
}
