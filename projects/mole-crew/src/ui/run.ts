import type { App } from '../app.ts';
import { BALANCE } from '../config/balance.ts';
import { formatNumber } from '../core/format.ts';
import type { Crack, Run } from '../core/run.ts';
import { boostMultiplier, groundValue } from '../core/run.ts';
import type { Rect } from '../render/draw.ts';
import { C, clamp01, fillRound, hash, line, mix, oval, roundRect, text } from '../render/draw.ts';
import { digScreenY, drawRunWorld, PX_PER_M } from '../render/world.ts';
import { coinChip, soundButton } from './nest.ts';

const TREMOR_FROM = BALANCE.run.tremorFrom;

export function cashoutRect(app: App): Rect {
  return { x: 440, y: app.ui.bottom - 142, w: 286, h: 118 };
}

export function digPoint(app: App): { x: number; y: number } {
  return { x: 375, y: digScreenY(app.ui.height) + 40 };
}

/** 裂缝的可点半径，比看到的大一圈，手指粗也点得中 */
export const CRACK_RADIUS = 88;

/** 裂缝落在鼹鼠脚下或洞壁两侧，避开中间的鼹鼠、天空和底部按钮 */
export function crackPoint(app: App, run: Run, crack: Crack): { x: number; y: number } {
  const dig = digPoint(app).y;
  const x = mix01(130, 640, crack.u);
  const beside = Math.abs(x - 375) > 150;
  const top = beside ? dig - Math.min(240, Math.max(0, run.depth * PX_PER_M - 70)) : dig + 80;
  // 可点范围离收工按钮再留 40，手偏一点也不会误收工
  const bottom = cashoutRect(app).y - CRACK_RADIUS - 40;
  return { x, y: mix01(top, bottom, crack.v) };
}

const mix01 = (a: number, b: number, t: number): number => a + (b - a) * t;

function drawCrack(app: App, run: Run, crack: Crack): void {
  const c = app.ui.c;
  const { x, y } = crackPoint(app, run, crack);
  const left = clamp01(crack.left / BALANCE.run.crackLife);
  const grow = Math.min(1, (1 - left) * 12);
  const pulse = 1 + Math.sin(app.clock * 12) * 0.08;
  oval(c, x, y, 74 * pulse * grow, 74 * pulse * grow, 'rgba(255,214,107,0.28)');
  oval(c, x, y, 50 * pulse * grow, 50 * pulse * grow, 'rgba(255,236,170,0.40)');
  for (const [color, width] of [[C.ink, 17], ['#FFD66B', 10], ['#FFFFFF', 4]] as const) {
    for (const arm of CRACK_ARMS) line(c, arm.map((p, i) => (i % 2 ? y : x) + p * grow), color, width);
  }
  // 收缩的外圈就是剩余时间
  c.beginPath();
  c.arc(x, y, 62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left);
  c.strokeStyle = left < 0.35 ? C.radish : '#FFFFFF';
  c.lineWidth = 8;
  c.stroke();
}

const CRACK_ARMS: readonly (readonly number[])[] = [
  [0, 0, -14, -16, -10, -28, -26, -42],
  [0, 0, 18, -10, 24, -26, 40, -30],
  [0, 0, 12, 18, 6, 30, 20, 44],
  [0, 0, -20, 8, -28, 22, -42, 22],
];

/** 狂挖：四周金光加向上飞掠的速度线 */
function drawFrenzy(app: App): void {
  const { ui, clock } = app;
  const c = ui.c;
  const glow = 0.32 + Math.sin(clock * 10) * 0.1;
  for (const [from, to] of [[0, 130], [ui.width, ui.width - 130]] as const) {
    const g = c.createLinearGradient(from, 0, to, 0);
    g.addColorStop(0, `rgba(255,196,60,${glow})`);
    g.addColorStop(1, 'rgba(255,196,60,0)');
    c.fillStyle = g;
    c.fillRect(Math.min(from, to), 0, 130, ui.height);
  }
  for (let i = 0; i < 14; i++) {
    const x = hash(i, 3) * ui.width;
    const length = 90 + hash(i, 5) * 150;
    const y = ui.height - ((clock * (1500 + hash(i, 7) * 900) + hash(i, 9) * 2000) % (ui.height + length));
    line(c, [x, y, x, y + length], 'rgba(255,240,190,0.35)', 4);
  }
}

export function drawRun(app: App, run: Run): void {
  const { ui, fx } = app;
  const c = ui.c;
  const t = app.clock;
  c.save();
  const rumble = run.status === 'digging' ? Math.max(0, run.quake - TREMOR_FROM) * 6 : 0;
  const shake = fx.shake + rumble;
  if (shake > 0.1) c.translate(Math.sin(t * 71) * shake, Math.cos(t * 83) * shake);
  drawRunWorld(c, run, { width: ui.width, height: ui.height, t, digging: run.status === 'digging', digPhase: app.digPhase });
  const frenzy = run.status === 'digging' && run.frenzyLeft > 0;
  if (frenzy) drawFrenzy(app);
  if (run.status === 'digging' && run.crack) drawCrack(app, run, run.crack);
  fx.draw(c);
  c.restore();

  const danger = clamp01((run.quake - 0.8) / 0.2);
  if (danger > 0) {
    const g = c.createLinearGradient(0, 0, 0, ui.height);
    const a = danger * (0.28 + Math.sin(t * 8) * 0.12);
    g.addColorStop(0, `rgba(229,50,70,${a})`);
    g.addColorStop(0.3, 'rgba(229,50,70,0)');
    g.addColorStop(0.75, 'rgba(229,50,70,0)');
    g.addColorStop(1, `rgba(229,50,70,${a})`);
    c.fillStyle = g;
    c.fillRect(0, 0, ui.width, ui.height);
  }

  const rowY = (ui.menuTop + ui.top - 18) / 2;
  coinChip(ui, run.banked, 24, rowY);
  soundButton(app, 480, rowY);
  drawQuakeBar(app, run);
  drawShaftMap(app, run);

  text(c, `${Math.floor(run.depth)} 米`, 726, ui.top + 112, { size: 64, color: C.white, align: 'right', outline: C.ink });
  const left = groundValue(run);
  if (left > 0) text(c, `洞里还有 ${formatNumber(left)}`, 726, ui.top + 164, { size: 25, color: '#FFE9A8', align: 'right', outline: C.ink });

  const by = ui.bottom - 92;
  const full = run.boost > 0.85;
  drawCombo(app, run, by - 66);
  text(c, frenzy ? '宝物直飞回窝！' : full ? '干劲满满！' : '点屏幕，挖得更快', 110, by - 18, { size: 26, color: C.white, outline: C.ink });
  const speedUp = boostMultiplier(run);
  if (speedUp >= 1.1) text(c, `×${speedUp.toFixed(1)}`, 408, by - 18, { size: 34, color: C.gold, align: 'right', outline: C.ink });
  ui.bar({ x: 108, y: by + 8, w: 300, h: 26 }, frenzy ? run.frenzyLeft / BALANCE.run.frenzySeconds : run.boost, full ? C.gold : '#8CCF7E');

  if (run.status !== 'digging') return;
  const r = cashoutRect(app);
  if (run.quake > 0.85) {
    const k = 6 + Math.sin(t * 9) * 5;
    roundRect(c, { x: r.x - k, y: r.y - k, w: r.w + 2 * k, h: r.h + 2 * k }, 30);
    c.strokeStyle = '#FFE9A8';
    c.lineWidth = 5;
    c.stroke();
  }
  ui.button('cashout', r, '收工', 'leaf', () => app.cashout(), { size: 46, sub: '背上的全算，再加 20%' });
}

/** 攒满就狂挖的连击格 */
function drawCombo(app: App, run: Run, y: number): void {
  const c = app.ui.c;
  const need = BALANCE.run.comboForFrenzy;
  const lit = run.frenzyLeft > 0 ? need : run.combo;
  text(c, '狂挖', 110, y, { size: 26, color: lit > 0 ? C.gold : C.white, outline: C.ink });
  for (let i = 0; i < need; i++) {
    const on = i < lit;
    const r = on ? 14 + Math.sin(app.clock * 9 + i) * 1.5 : 12;
    oval(c, 196 + i * 42, y, r + 4, r + 4, C.ink);
    oval(c, 196 + i * 42, y, r, r, on ? C.gold : 'rgba(255,255,255,0.22)');
  }
}

function drawQuakeBar(app: App, run: Run): void {
  const { ui } = app;
  const c = ui.c;
  const r = { x: 24, y: ui.top, w: 702, h: 50 };
  let value = run.quake;
  let color = run.quake < TREMOR_FROM
    ? mix('#8CCF7E', '#F6B73C', run.quake / TREMOR_FROM)
    : mix('#F6B73C', '#E5323E', (run.quake - TREMOR_FROM) / (1 - TREMOR_FROM));
  let label = `${run.quake >= TREMOR_FROM ? '余震中' : '地震值'} ${Math.floor(run.quake * 100)}%`;
  const countdown = run.holdLeft > 0 || run.alarmLeft > 0;
  if (run.holdLeft > 0) {
    value = run.holdLeft / BALANCE.run.holdSeconds;
    color = C.violet;
    label = `撑住洞顶 ${Math.ceil(run.holdLeft)} 秒`;
  } else if (run.alarmLeft > 0) {
    value = run.alarmLeft / BALANCE.run.alarmSeconds;
    label = `塌方哨响了！还剩 ${Math.ceil(run.alarmLeft)} 秒`;
  }
  ui.bar(r, value, color);
  if (!countdown) {
    const x = r.x + 4 + (r.w - 8) * TREMOR_FROM;
    line(c, [x, r.y + 10, x, r.y + r.h - 10], 'rgba(255,255,255,0.55)', 3);
  }
  text(c, label, 375, r.y + r.h / 2 + 1, { size: 27, color: C.white, align: 'center', outline: C.ink });
}

/** 左侧整条竖井缩略图：看清搬运队跑到哪、宝物堆在哪 */
function drawShaftMap(app: App, run: Run): void {
  const { ui } = app;
  const c = ui.c;
  const x = 44, top = ui.top + 92, bottom = ui.bottom - 40;
  const y = (d: number): number => top + (bottom - top) * clamp01(d / Math.max(run.depth, 20));
  fillRound(c, { x: x - 18, y: top - 18, w: 36, h: bottom - top + 36 }, 18, 'rgba(30,18,40,0.55)');
  line(c, [x, top, x, y(run.depth)], 'rgba(255,255,255,0.25)', 4);
  for (const l of run.ground) {
    c.fillStyle = l.kind >= 5 ? '#9CC8FF' : '#F6B73C';
    c.fillRect(x + (l.side > 0 ? 5 : -13), y(l.depth) - 2, 8, 4);
  }
  for (const h of run.haulers) {
    if (h.phase !== 'rest') oval(c, x, y(h.depth), 7, 7, h.phase === 'up' ? '#FFFFFF' : '#B7A8D6');
  }
  oval(c, x, y(run.depth), 10, 10, C.radish);
}
