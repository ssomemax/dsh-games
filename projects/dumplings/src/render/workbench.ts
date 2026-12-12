import {
  AD_BALANCE,
  FEEL,
  MAT_CAPACITY,
  STEPS_PER_DUMPLING,
  TOOLS,
} from '../config/balance.ts';
import { canUseSoup, soupCooldownSec, soupRemainingSec } from '../core/adPolicy.ts';
import { currentFillingDef, stepsPerTap } from '../core/economy.ts';
import { formatClock } from '../core/format.ts';
import type { GameState } from '../core/game.ts';
import { currentStepStage } from '../core/game.ts';
import type { Ui } from '../ui/ui.ts';
import type { Ctx, Rect } from './draw.ts';
import { PAL, drawDumplingIcon, fillRound, line, oval, poly, strokeRound, text } from './draw.ts';

export interface WorkbenchLayout {
  boardCenter: { x: number; y: number };
  matCenter: { x: number; y: number };
}

/** 下半屏木案板操作台：三步包饺动画（擀皮/放馅/捏褶）、桌面工具、饺子汤激励位与百饺盖帘。 */
export function drawWorkbench(
  ui: Ui,
  area: Rect,
  g: GameState,
  now: number,
  clock: number,
  showSoupAd: boolean,
  onSoupClick: () => void,
): WorkbenchLayout {
  const c = ui.c;
  const { save } = g;

  // 暖木案板底座
  fillRound(c, area, 24, PAL.woodDark);
  fillRound(c, { x: area.x + 8, y: area.y + 8, w: area.w - 16, h: area.h - 22 }, 18, PAL.wood);
  line(c, [area.x + 20, area.y + 56, area.x + area.w - 20, area.y + 56], 'rgba(59,34,25,0.2)', 2);

  drawBenchTools(c, area, g, now);

  // 左侧主案板区
  const board: Rect = {
    x: area.x + 20,
    y: area.y + 50,
    w: area.w - 248,
    h: area.h - 74,
  };
  fillRound(c, board, 20, '#F7ECD7');
  strokeRound(c, board, 20, PAL.woodDark, 3);

  const bx = board.x + board.w / 2;
  const by = board.y + board.h * 0.5;
  drawActiveDumpling(c, bx, by, g, clock);

  // 三步圆点提示：擀皮 · 放馅 · 捏褶
  const doneDots = Math.min(STEPS_PER_DUMPLING, Math.floor(g.stepProgress + 1e-6));
  const labels = ['擀皮', '放馅', '捏褶'];
  const gap = 82;
  const startX = bx - gap;
  const dotY = board.y + board.h - 42;
  for (let i = 0; i < STEPS_PER_DUMPLING; i++) {
    const active = i < doneDots;
    const dx = startX + i * gap;
    oval(c, dx - 22, dotY, 8, 8, active ? PAL.red : PAL.paperDeep);
    if (!active) {
      c.beginPath();
      c.arc(dx - 22, dotY, 8, 0, Math.PI * 2);
      c.strokeStyle = PAL.muteDark;
      c.lineWidth = 2;
      c.stroke();
    }
    text(c, labels[i]!, dx + 8, dotY, { size: 17, color: active ? PAL.redDark : PAL.inkSoft, align: 'center' });
  }

  const nextIsCoin = g.mode === 'main' && (save.manualDumplingsTotal + 1) % FEEL.coinInterval === 0;
  const spt = stepsPerTap(save, now);
  const hint = nextIsCoin
    ? '第88个铜钱饺！福字铜钱 ×8'
    : g.nextIsIngot
      ? '满18连击！元宝饺 ×3'
      : save.dumplingsMade < 10
        ? '点按或按住案板 · 擀皮 放馅 捏褶'
        : `每次点按走 ${spt < 10 ? spt.toFixed(1).replace(/\.0$/, '') : Math.floor(spt)} 步 · 长按连包`;
  text(c, hint, bx, board.y + 24, {
    size: 20,
    color: nextIsCoin ? PAL.redDark : PAL.inkSoft,
    align: 'center',
    maxWidth: board.w - 22,
  });

  // 右上：奶奶的饺子汤（激励位 #2）
  const rx = board.x + board.w + 16;
  const rw = area.x + area.w - rx - 18;
  const soupR: Rect = { x: rx, y: area.y + 50, w: rw, h: Math.min(116, (area.h - 86) * 0.45) };
  drawSoupCard(ui, soupR, g, now, showSoupAd, onSoupClick);

  // 右下：百饺竹编盖帘
  const matR: Rect = {
    x: rx,
    y: soupR.y + soupR.h + 12,
    w: rw,
    h: area.y + area.h - 22 - (soupR.y + soupR.h + 12),
  };
  drawMatHolder(c, matR, save.matCount, save.matsCarried, g);

  return {
    boardCenter: { x: bx, y: by },
    matCenter: { x: matR.x + matR.w / 2, y: matR.y + matR.h * 0.48 },
  };
}

function drawBenchTools(c: Ctx, area: Rect, g: GameState, now: number): void {
  const { save } = g;
  const active = TOOLS.filter(
    (t) => save.toolsOwned.includes(t.id) || (save.activeTrialTool === t.id && save.activeTrialUntil > now),
  );
  if (active.length === 0) {
    text(c, '奶奶的揉面案板', area.x + 28, area.y + 26, { size: 21, color: PAL.paper });
    return;
  }
  let x = area.x + 24;
  for (const t of active) {
    const isTrial = !save.toolsOwned.includes(t.id);
    const w = 108;
    if (x + w > area.x + area.w - 20) break;
    fillRound(c, { x, y: area.y + 10, w, h: 30 }, 15, isTrial ? PAL.plum : PAL.paper);
    text(c, t.name, x + w / 2, area.y + 25, {
      size: 16,
      color: isTrial ? PAL.white : PAL.ink,
      align: 'center',
      maxWidth: w - 12,
    });
    x += w + 6;
  }
}

function drawActiveDumpling(c: Ctx, x: number, y: number, g: GameState, clock: number): void {
  const stage = currentStepStage(g);
  const pulse = 1 + Math.sin(clock * 4.5) * 0.02;
  const filling = currentFillingDef(g.save);
  const nextIsCoin = g.mode === 'main' && (g.save.manualDumplingsTotal + 1) % FEEL.coinInterval === 0;

  c.save();
  c.translate(x, y);
  c.scale(pulse, pulse);

  // 面粉撒粉底圈
  oval(c, 0, 8, 94, 54, 'rgba(255,255,255,0.65)');

  if (g.mode === 'lantern') {
    // 元宵搓汤圆模式：糯米粉团 -> 芝麻馅 -> 搓圆
    if (stage === 0) {
      oval(c, 0, 0, 56, 36, '#FFFDF9');
      line(c, [-36, -12, 36, 12], '#DDD1BD', 3);
    } else if (stage === 1) {
      oval(c, 0, 0, 58, 38, '#FFFDF9');
      oval(c, 0, 0, 24, 18, '#3B2B23');
    } else {
      drawDumplingIcon(c, 0, 0, 46, '#EADBC1', '#FFFDF9', 'tangyuan');
    }
    c.restore();
    return;
  }

  if (stage === 0) {
    // 1. 擀皮：圆面皮 + 擀面杖咕噜滚动
    oval(c, 0, 4, 68, 48, filling.doughTint);
    c.beginPath();
    c.arc(0, 4, 58, 0, Math.PI * 2);
    c.strokeStyle = '#DFCDB0';
    c.lineWidth = 2.5;
    c.stroke();

    const rollOffset = Math.sin(clock * 7) * 14;
    c.save();
    c.translate(0, rollOffset - 6);
    c.rotate(-0.18);
    fillRound(c, { x: -78, y: -11, w: 156, h: 22 }, 11, PAL.wood);
    strokeRound(c, { x: -78, y: -11, w: 156, h: 22 }, 11, PAL.ink, 2.5);
    fillRound(c, { x: -96, y: -7, w: 18, h: 14 }, 6, PAL.woodDark);
    fillRound(c, { x: 78, y: -7, w: 18, h: 14 }, 6, PAL.woodDark);
    c.restore();
  } else if (stage === 1) {
    // 2. 放馅：展开圆皮 + 中间一勺当前馅料（第88个多一枚福字铜钱）
    oval(c, 0, 4, 74, 52, filling.doughTint);
    c.beginPath();
    c.arc(0, 4, 62, 0, Math.PI * 2);
    c.strokeStyle = filling.rimColor;
    c.lineWidth = 3;
    c.stroke();
    oval(c, 0, 4, 34, 24, filling.fillingColor);
    oval(c, -11, -2, 8, 6, filling.speckColor);
    oval(c, 12, 8, 7, 5, filling.speckColor);
    oval(c, 4, -8, 6, 5, filling.speckColor);
    if (nextIsCoin) {
      oval(c, 0, 2, 16, 16, PAL.gold);
      text(c, '福', 0, 3, { size: 18, color: PAL.redDark, align: 'center' });
    }
    // 放馅铁勺
    line(c, [44, -46, 18, -14], '#8B959E', 6);
    oval(c, 16, -12, 13, 9, '#AEB8C2', 0.4);
  } else {
    // 3. 捏褶：双手对合捏出褶子
    const kind = nextIsCoin ? 'coin' : g.nextIsIngot ? 'ingot' : 'normal';
    drawDumplingIcon(c, 0, 2, 62, filling.rimColor, filling.doughTint, kind);
    // 两侧做收口捏褶动画手势
    const pinch = Math.abs(Math.sin(clock * 8)) * 8;
    poly(c, [-86 + pinch, -12, -62 + pinch, -2, -74 + pinch, 20], '#FCD7B6', PAL.ink, 2);
    poly(c, [86 - pinch, -12, 62 - pinch, -2, 74 - pinch, 20], '#FCD7B6', PAL.ink, 2);
  }

  c.restore();
}

function drawSoupCard(
  ui: Ui,
  r: Rect,
  g: GameState,
  now: number,
  showSoupAd: boolean,
  onSoupClick: () => void,
): void {
  const c = ui.c;
  const activeLeft = soupRemainingSec(g.save, now);
  const coolLeft = soupCooldownSec(g.save, now);
  const ready = canUseSoup(g.save, now);

  if (activeLeft > 0) {
    fillRound(c, r, 18, PAL.gold);
    strokeRound(c, r, 18, PAL.goldDark, 3);
    text(c, '饺子汤 ×2', r.x + r.w / 2, r.y + r.h * 0.36, { size: 21, color: PAL.ink, align: 'center', maxWidth: r.w - 16 });
    text(c, formatClock(activeLeft), r.x + r.w / 2, r.y + r.h * 0.72, { size: 28, color: PAL.redDark, align: 'center' });
    return;
  }

  if (!showSoupAd) {
    fillRound(c, r, 18, '#F2E3CB');
    oval(c, r.x + r.w / 2, r.y + r.h * 0.46, 36, 18, PAL.white);
    oval(c, r.x + r.w / 2, r.y + r.h * 0.44, 28, 12, '#F6D98D');
    text(c, '热饺子汤', r.x + r.w / 2, r.y + r.h * 0.82, { size: 18, color: PAL.inkSoft, align: 'center' });
    return;
  }

  if (ready) {
    ui.button('soup', r, '喝饺子汤', 'ad', onSoupClick, {
      size: 21,
      sub: `3分×2 (${AD_BALANCE.soupDailyLimit - g.save.soupUsedToday}次)`,
    });
  } else {
    const sub = coolLeft > 0 ? `冷却 ${formatClock(coolLeft)}` : '明日再来';
    fillRound(c, r, 18, PAL.paperDeep);
    strokeRound(c, r, 18, PAL.muteDark, 2);
    text(c, '汤锅熬着呢', r.x + r.w / 2, r.y + r.h * 0.36, { size: 20, color: PAL.inkSoft, align: 'center' });
    text(c, sub, r.x + r.w / 2, r.y + r.h * 0.7, { size: 19, color: PAL.muteDark, align: 'center' });
  }
}

function drawMatHolder(c: Ctx, r: Rect, matCount: number, matsCarried: number, g: GameState): void {
  fillRound(c, r, 18, '#FAF0DC');
  strokeRound(c, r, 18, PAL.woodDark, 2.5);

  const cx = r.x + r.w / 2;
  const cy = r.y + r.h * 0.48;
  const rad = Math.min(r.w * 0.36, (r.h - 68) * 0.5);
  const filling = currentFillingDef(g.save);

  // 竹编圆盖帘
  oval(c, cx, cy, rad + 6, rad * 0.76, '#D9AF65');
  c.beginPath();
  c.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
  c.strokeStyle = '#9F6D2F';
  c.lineWidth = 2;
  c.stroke();

  // 按进度铺小饺子圆点
  const dots = Math.min(18, Math.floor((matCount / MAT_CAPACITY) * 18));
  for (let i = 0; i < dots; i++) {
    const a = i * 2.399;
    const dist = Math.sqrt((i + 0.5) / 18) * (rad * 0.65);
    oval(c, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist * 0.75, 5, 3.6, filling.doughTint);
  }

  fillRound(c, { x: cx - 44, y: cy - 16, w: 88, h: 32 }, 6, PAL.paper);
  text(c, `${matCount}/${MAT_CAPACITY}`, cx, cy, { size: 20, color: PAL.ink, align: 'center' });

  text(c, '百饺盖帘', cx, r.y + 18, { size: 19, color: PAL.ink, align: 'center' });
  text(c, `已入库 ${matsCarried} 帘`, cx, r.y + r.h - 18, {
    size: 18,
    color: PAL.inkSoft,
    align: 'center',
    maxWidth: r.w - 14,
  });
}
