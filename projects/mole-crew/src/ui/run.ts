import type { App } from '../app.ts';
import { BALANCE } from '../config/balance.ts';
import { formatNumber } from '../core/format.ts';
import type { Run } from '../core/run.ts';
import { groundValue } from '../core/run.ts';
import type { Rect } from '../render/draw.ts';
import { C, clamp01, fillRound, line, mix, oval, roundRect, text } from '../render/draw.ts';
import { digScreenY, drawRunWorld } from '../render/world.ts';
import { coinChip, soundButton } from './nest.ts';

const TREMOR_FROM = BALANCE.run.tremorFrom;

export function cashoutRect(app: App): Rect {
  return { x: 440, y: app.ui.bottom - 142, w: 286, h: 118 };
}

export function digPoint(app: App): { x: number; y: number } {
  return { x: 375, y: digScreenY(app.ui.height) + 40 };
}

export function drawRun(app: App, run: Run): void {
  const { ui, fx } = app;
  const c = ui.c;
  const t = app.clock;
  c.save();
  const rumble = run.status === 'digging' ? Math.max(0, run.quake - TREMOR_FROM) * 6 : 0;
  const shake = fx.shake + rumble;
  if (shake > 0.1) c.translate(Math.sin(t * 71) * shake, Math.cos(t * 83) * shake);
  drawRunWorld(c, run, { width: ui.width, height: ui.height, t, digging: run.status === 'digging' });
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
  text(c, full ? '干劲满满！' : '点屏幕，挖得更快', 110, by - 18, { size: 26, color: C.white, outline: C.ink });
  ui.bar({ x: 108, y: by + 8, w: 300, h: 26 }, run.boost, full ? C.gold : '#8CCF7E');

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
