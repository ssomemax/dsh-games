import type { App } from '../app.ts';
import type { PerkId } from '../config/balance.ts';
import { BALANCE, PERKS } from '../config/balance.ts';
import { TREASURES } from '../config/treasures.ts';
import { formatDuration, formatNumber } from '../core/format.ts';
import * as P from '../core/progress.ts';
import type { Run, RunResult } from '../core/run.ts';
import { carriedValue, groundValue } from '../core/run.ts';
import type { Rect } from '../render/draw.ts';
import { C, clamp01, fillRound, line, text } from '../render/draw.ts';
import { drawMole } from '../render/mole.ts';
import { drawTreasure } from '../render/treasure.ts';

/** 弹窗底：遮罩 + 垂直居中的面板 */
function openPacket(app: App, height: number, title: string, color: string): Rect {
  const { ui } = app;
  ui.layer();
  ui.dim();
  const r = { x: 45, y: Math.max(ui.top + 10, ui.top + (ui.bottom - ui.top - height) / 2), w: 660, h: height };
  ui.packet(r, title, color);
  return r;
}

const note = (size = 26): { size: number; align: 'center'; color: string; weight: 'normal'; maxWidth: number } =>
  ({ size, align: 'center', color: C.inkSoft, weight: 'normal', maxWidth: 600 });

/** 塌方瞬间：要不要看视频撑住 */
export function drawCaving(app: App, run: Run): void {
  const { ui } = app;
  const c = ui.c;
  const r = openPacket(app, 570, '洞顶要塌了！', C.radishDark);
  drawMole(c, 375, r.y + 186, { pose: 'stand', t: app.clock * 6, scale: 1.3 });
  const risk = groundValue(run) + carriedValue(run);
  text(c, `不撑就丢掉 ${formatNumber(risk)} 的宝物`, 375, r.y + 280, { size: 34, align: 'center', maxWidth: 600 });
  text(c, '已运回的不会丢，撑住时随时能收工', 375, r.y + 326, note());
  ui.button('hold', { x: r.x + 40, y: r.y + 360, w: 580, h: 104 }, '看视频，撑 20 秒', 'ad', () => void app.watchHold(), { size: 36 });
  ui.button('letgo', { x: r.x + 180, y: r.y + 478, w: 300, h: 72 }, '不撑了', 'plain', () => app.endRun('collapse'), { size: 28 });
}

export function drawSettle(app: App, res: RunResult, age: number, doubled: boolean): void {
  const { ui } = app;
  const c = ui.c;
  const safe = res.kind === 'cashout';
  const r = openPacket(app, 840, safe ? '平安收工' : '地洞塌了', safe ? C.leaf : C.radishDark);
  text(c, `挖到 ${Math.floor(res.depth)} 米`, 375, r.y + 150, { size: 34, align: 'center' });
  if (app.settleNewRecord) text(c, '新纪录', r.x + 600, r.y + 150, { size: 26, align: 'right', color: C.radish });

  TREASURES.forEach((_, k) => {
    const x = r.x + 92 + (k % 4) * 159, y = r.y + 226 + Math.floor(k / 4) * 104;
    fillRound(c, { x: x - 66, y: y - 44, w: 132, h: 90 }, 18, C.paperDeep);
    const n = res.byKind[k]!;
    c.globalAlpha = n ? 1 : 0.22;
    drawTreasure(c, k, x - 26, y, 1);
    c.globalAlpha = 1;
    text(c, n ? `×${n}` : '—', x + 30, y + 2, { size: 26, align: 'center', color: n ? C.ink : C.muteDark, maxWidth: 62 });
  });

  const rows: [string, string, string][] = safe
    ? [['已运回窝', formatNumber(res.banked), C.ink], ['背在身上', `+${formatNumber(res.carried)}`, C.ink],
      ['平安奖 20%', `+${formatNumber(res.bonus)}`, C.leafDark], ['没带走', `丢 ${formatNumber(res.lost)}`, C.inkSoft]]
    : [['已运回窝', formatNumber(res.banked), C.ink], ['没运回', `丢 ${formatNumber(res.lost)}`, C.radishDark]];
  rows.forEach(([label, value, color], i) => {
    const y = r.y + 418 + i * 44;
    text(c, label, r.x + 60, y, { size: 28, color: C.inkSoft, weight: 'normal' });
    text(c, value, r.x + 600, y, { size: 30, color, align: 'right' });
  });
  line(c, [r.x + 50, r.y + 588, r.x + 610, r.y + 588], C.paperDeep, 4);
  const k = clamp01(age / 0.8);
  const shown = res.coins * (doubled ? 2 : 1) * (1 - (1 - k) ** 3);
  ui.coin(r.x + 88, r.y + 636, 30);
  text(c, doubled ? '萝卜币（已翻倍）' : '萝卜币', r.x + 132, r.y + 637, { size: 30 });
  text(c, `+${formatNumber(k === 1 ? res.coins * (doubled ? 2 : 1) : shown)}`, r.x + 600, r.y + 637, { size: 52, color: C.radish, align: 'right', maxWidth: 220 });

  const y = r.y + 690;
  if (!doubled && res.coins > 0 && app.ads.canReward('settle_double')) {
    ui.button('double', { x: r.x + 40, y, w: 350, h: 110 }, '看视频，翻倍', 'ad', () => void app.watchDouble(), { size: 34 });
    ui.button('home', { x: r.x + 410, y, w: 210, h: 110 }, '回窝', 'primary', () => void app.leaveSettle(), { size: 36 });
  } else {
    ui.button('home', { x: r.x + 40, y, w: 580, h: 110 }, '回窝', 'primary', () => void app.leaveSettle(), { size: 40 });
  }
}

export function drawOffline(app: App): void {
  const { ui, save } = app;
  const c = ui.c;
  const r = openPacket(app, 570, '留守鼹鼠没闲着', C.leaf);
  drawMole(c, 375, r.y + 190, { pose: 'dig', t: app.clock * 0.6, scale: 1.3 });
  const capped = save.offlineSeconds >= BALANCE.offline.capSeconds;
  text(c, capped ? '已经攒满 8 小时' : `替你挖了 ${formatDuration(save.offlineSeconds)}，最多攒 8 小时`, 375, r.y + 288, note(27));
  ui.coin(r.x + 210, r.y + 356, 32);
  text(c, `+${formatNumber(P.offlineCoins(save))}`, r.x + 260, r.y + 358, { size: 58, color: C.radish, maxWidth: 350 });
  const y = r.y + 424;
  if (app.ads.canReward('offline_double')) {
    ui.button('off2', { x: r.x + 40, y, w: 350, h: 110 }, '看视频，翻倍', 'ad', () => void app.watchOffline(), { size: 32 });
    ui.button('off1', { x: r.x + 410, y, w: 210, h: 110 }, '领取', 'primary', () => app.claimOffline(1), { size: 36 });
  } else ui.button('off1', { x: r.x + 40, y, w: 580, h: 110 }, '领取', 'primary', () => app.claimOffline(1), { size: 40 });
}

export function drawMove(app: App): void {
  const { ui, save } = app;
  const c = ui.c;
  const r = openPacket(app, 950, '搬家', C.violet);
  ui.close(r, () => app.openPanel(null));
  const { unlockDepth } = BALANCE.move;
  text(c, '换一座花园，从头再挖', 375, r.y + 150, { size: 32, align: 'center' });
  text(c, '清空萝卜币和升级，换永久生效的爪印强化', 375, r.y + 194, note(25));
  if (P.canMove(save)) {
    ui.button('domove', { x: r.x + 40, y: r.y + 224, w: 580, h: 108 }, `搬家，换 ${P.printsForMove(save)} 枚爪印`, 'leaf', () => app.openPanel('confirm-move'), { size: 36, sub: '挖得越深，换得越多' });
  } else {
    const bar = { x: r.x + 40, y: r.y + 248, w: 580, h: 56 };
    ui.bar(bar, save.bestDepth / unlockDepth, '#B3A5EA', C.paperDeep);
    text(c, `最深 ${Math.floor(save.bestDepth)} / ${unlockDepth} 米`, 375, bar.y + 29, { size: 27, align: 'center' });
  }
  line(c, [r.x + 40, r.y + 356, r.x + 620, r.y + 356], C.paperDeep, 4);
  text(c, '祖传爪印', r.x + 44, r.y + 402, { size: 34 });
  text(c, String(save.prints), r.x + 616, r.y + 404, { size: 38, align: 'right', color: C.violetDark });
  ui.print(r.x + 580 - String(save.prints).length * 22, r.y + 402, 24);

  PERKS.forEach((p, i) => {
    const y = r.y + 446 + i * 160;
    const level = save.perks[p.id];
    fillRound(c, { x: r.x + 30, y, w: 600, h: 144 }, 22, C.paperDeep);
    text(c, p.name, r.x + 56, y + 48, { size: 34 });
    text(c, perkText(p.id, level), r.x + 56, y + 98, { size: 26, color: C.inkSoft, weight: 'normal', maxWidth: 370 });
    const btn = { x: r.x + 446, y: y + 30, w: 162, h: 86 };
    if (level >= p.max) {
      text(c, p.max === 1 ? '已学会' : '已满级', btn.x + 81, y + 72, { size: 28, align: 'center', color: C.inkSoft });
      return;
    }
    const cost = P.perkCost(p.id, level);
    ui.button(`perk-${p.id}`, btn, '', save.prints >= cost ? 'primary' : 'off', () => app.buyPerk(p.id));
    const by = btn.y + 40 + (ui.isDown(`perk-${p.id}`) ? 6 : 0);
    ui.print(btn.x + 56, by, 20);
    text(c, String(cost), btn.x + 88, by, { size: 34 });
  });
}

function perkText(id: PerkId, level: number): string {
  const def = PERKS.find((p) => p.id === id)!;
  if (id === 'alarm') return def.desc;
  const at = (n: number): string => {
    if (id === 'start') return `${def.step * n} 米`;
    const x = def.step ** n;
    return `×${x >= 100 ? formatNumber(x) : Math.round(x * 100) / 100}`;
  };
  return level >= def.max ? `${def.desc} ${at(level)}` : `${def.desc} ${at(level)} → ${at(level + 1)}`;
}

export function drawConfirmMove(app: App): void {
  const { ui, save } = app;
  const c = ui.c;
  const r = openPacket(app, 470, '确定搬家？', C.violet);
  text(c, `会清空 ${formatNumber(save.coins)} 萝卜币、全部升级和最深纪录`, 375, r.y + 170, { size: 32, align: 'center', maxWidth: 600 });
  text(c, `换来 ${P.printsForMove(save)} 枚祖传爪印`, 375, r.y + 222, { size: 32, align: 'center', color: C.violetDark });
  text(c, '搬走后不能撤销', 375, r.y + 272, note());
  ui.button('move-no', { x: r.x + 40, y: r.y + 324, w: 270, h: 104 }, '再挖挖', 'plain', () => app.openPanel('move'), { size: 34 });
  ui.button('move-yes', { x: r.x + 330, y: r.y + 324, w: 290, h: 104 }, '搬家', 'leaf', () => app.moveHouse(), { size: 36 });
}

/** 看视频期间的等待层，挡住重复点击 */
export function drawWaiting(app: App): void {
  app.ui.layer();
  app.ui.dim(0.5);
  text(app.ui.c, '正在打开视频…', 375, app.ui.height / 2, { size: 36, color: C.white, align: 'center' });
}
