import {
  AD_BALANCE,
  BIG_BAG_FOLDS,
  BOX_CAPACITY,
  TOOLS,
} from '../config/balance.ts';
import { canUseSnack, snackCooldownSec, snackRemainingSec } from '../core/adPolicy.ts';
import { foldsPerTap } from '../core/economy.ts';
import { formatClock } from '../core/format.ts';
import type { GameState } from '../core/game.ts';
import { currentFoldStage, requiredFoldsForCurrentBag } from '../core/game.ts';
import type { Ui } from '../ui/ui.ts';
import type { Ctx, Rect } from './draw.ts';
import { PAL, fillRound, line, oval, poly, strokeRound, text } from './draw.ts';

export interface WorkbenchLayout {
  bagCenter: { x: number; y: number };
  boxCenter: { x: number; y: number };
}

const BAG_PALETTES = [
  { body: '#FFFDF7', stripe: '#E04D42', tag: '红条纹袋' },
  { body: '#FFFDF7', stripe: '#3A79B8', tag: '蓝条纹袋' },
  { body: '#FFFDF7', stripe: '', tag: '超市白袋' },
  { body: '#F7E7BE', stripe: '#D67C3B', tag: '老百货袋' },
  { body: '#433C39', stripe: '', tag: '黑塑料袋' },
];

/** 下半屏操作台：正在折的袋子、三折形变、已买工具小装饰、外婆点心盘与百袋收纳箱。 */
export function drawWorkbench(
  ui: Ui,
  area: Rect,
  g: GameState,
  now: number,
  clock: number,
  showSnackAd: boolean,
  onSnackClick: () => void,
): WorkbenchLayout {
  const c = ui.c;
  const { save } = g;

  // 温暖木桌面
  fillRound(c, area, 24, PAL.wood);
  fillRound(c, { x: area.x + 8, y: area.y + 8, w: area.w - 16, h: area.h - 22 }, 18, '#DDA970');
  line(c, [area.x + 20, area.y + 58, area.x + area.w - 20, area.y + 58], 'rgba(154,105,57,0.3)', 2);

  // 已购或试用中的工具，摆在操作台上沿当桌面摆件
  drawTableTools(c, area, g, now);

  // 折袋垫（左侧主力交互区）
  const mat: Rect = {
    x: area.x + 22,
    y: area.y + 52,
    w: area.w - 252,
    h: area.h - 78,
  };
  fillRound(c, mat, 20, '#F5ECD8');
  strokeRound(c, mat, 20, PAL.woodDark, 3);

  const bagX = mat.x + mat.w / 2;
  const bagY = mat.y + mat.h * 0.48;
  drawActiveBag(c, bagX, bagY, g, clock);

  // 三折（或大袋六折）圆点指示
  const req = requiredFoldsForCurrentBag(g);
  const doneDots = Math.min(req, Math.floor(g.foldProgress + 1e-6));
  const dotGap = g.currentBagIsBig ? 26 : 34;
  const dotStartX = bagX - ((req - 1) * dotGap) / 2;
  const dotY = mat.y + mat.h - 46;
  for (let i = 0; i < req; i++) {
    const active = i < doneDots;
    oval(c, dotStartX + i * dotGap, dotY, 9, 9, active ? PAL.terracotta : PAL.paperDeep);
    if (!active) {
      c.beginPath();
      c.arc(dotStartX + i * dotGap, dotY, 9, 0, Math.PI * 2);
      c.strokeStyle = PAL.muteDark;
      c.lineWidth = 2;
      c.stroke();
    }
  }

  const perTap = foldsPerTap(save, now);
  const hint = g.currentBagIsBig
    ? `大编织袋 ×10 · 需折 ${BIG_BAG_FOLDS} 下`
    : save.bagsFolded < 10
      ? '点按或按住折三下 · 越连越快'
      : `每次点按折 ${perTap < 10 ? perTap.toFixed(1).replace(/\.0$/, '') : Math.floor(perTap)} 下 · 长按连叠`;
  text(c, hint, bagX, mat.y + 24, { size: 21, color: PAL.inkSoft, align: 'center', maxWidth: mat.w - 24 });

  // 右侧上：外婆的点心盘（激励位 #2）
  const rightX = mat.x + mat.w + 18;
  const rightW = area.x + area.w - rightX - 18;
  const snackRect: Rect = { x: rightX, y: area.y + 52, w: rightW, h: Math.min(118, (area.h - 90) * 0.46) };
  drawSnackPlate(ui, snackRect, g, now, showSnackAd, onSnackClick);

  // 右侧下：百袋收纳箱
  const boxRect: Rect = {
    x: rightX,
    y: snackRect.y + snackRect.h + 14,
    w: rightW,
    h: area.y + area.h - 24 - (snackRect.y + snackRect.h + 14),
  };
  drawStorageBox(c, boxRect, save.boxCount, save.boxesCarried);

  return {
    bagCenter: { x: bagX, y: bagY },
    boxCenter: { x: boxRect.x + boxRect.w / 2, y: boxRect.y + boxRect.h * 0.45 },
  };
}

function drawTableTools(c: Ctx, area: Rect, g: GameState, now: number): void {
  const { save } = g;
  const active = TOOLS.filter(
    (t) => save.toolsOwned.includes(t.id) || (save.activeTrialTool === t.id && save.activeTrialUntil > now),
  );
  if (active.length === 0) {
    text(c, '外婆的小方桌', area.x + 30, area.y + 28, { size: 22, color: PAL.paper });
    return;
  }
  let x = area.x + 28;
  for (const t of active) {
    const isTrial = !save.toolsOwned.includes(t.id);
    const w = 110;
    fillRound(c, { x, y: area.y + 11, w, h: 32 }, 16, isTrial ? PAL.plum : PAL.paper);
    text(c, t.name, x + w / 2, area.y + 27, {
      size: 18,
      color: isTrial ? PAL.white : PAL.ink,
      align: 'center',
      maxWidth: w - 14,
    });
    x += w + 8;
  }
}

function drawActiveBag(c: Ctx, x: number, y: number, g: GameState, clock: number): void {
  const stage = currentFoldStage(g);
  const pulse = 1 + Math.sin(clock * 4) * 0.015;
  c.save();
  c.translate(x, y);
  c.scale(pulse, pulse);

  if (g.currentBagIsBig) {
    // 经典红白蓝编织袋
    const w = stage === 0 ? 186 : stage === 1 ? 116 : 110;
    const h = stage === 0 ? 150 : stage === 1 ? 140 : 96;
    if (stage < 2) {
      fillRound(c, { x: -w / 2, y: -h / 2, w, h }, 14, '#F5F1E6');
      c.fillStyle = '#3162A6';
      c.fillRect(-w * 0.42, -h * 0.42, w * 0.24, h * 0.84);
      c.fillStyle = '#D14B3C';
      c.fillRect(w * 0.18, -h * 0.42, w * 0.24, h * 0.84);
      strokeRound(c, { x: -w / 2, y: -h / 2, w, h }, 14, PAL.ink, 3);
      // 双提手
      line(c, [-44, -h / 2, -32, -h / 2 - 22, -16, -h / 2], '#D14B3C', 6);
      line(c, [16, -h / 2, 32, -h / 2 - 22, 44, -h / 2], '#3162A6', 6);
    } else {
      poly(c, [0, -68, 76, 52, -76, 52], '#F5F1E6', PAL.ink, 3);
      poly(c, [0, -40, 44, 34, -44, 34], '#3162A6');
      poly(c, [0, -14, 22, 24, -22, 24], '#D14B3C');
    }
    text(c, '大袋×10', 0, stage === 2 ? 22 : 0, {
      size: 22,
      color: PAL.ink,
      align: 'center',
      outline: PAL.white,
    });
    c.restore();
    return;
  }

  const pal = BAG_PALETTES[g.currentBagStyle % BAG_PALETTES.length]!;
  if (stage === 0) {
    // 第一折前：哗啦摊平的整只塑料袋
    fillRound(c, { x: -78, y: -56, w: 156, h: 124 }, 20, pal.body);
    strokeRound(c, { x: -78, y: -56, w: 156, h: 124 }, 20, PAL.ink, 3);
    // 提手
    line(c, [-54, -54, -42, -92, -22, -54], pal.body, 14);
    line(c, [-54, -54, -42, -92, -22, -54], PAL.ink, 3);
    line(c, [22, -54, 42, -92, 54, -54], pal.body, 14);
    line(c, [22, -54, 42, -92, 54, -54], PAL.ink, 3);
    if (pal.stripe) {
      c.fillStyle = pal.stripe;
      c.fillRect(-48, -48, 16, 108);
      c.fillRect(32, -48, 16, 108);
    }
    line(c, [-30, 8, 30, -8], 'rgba(59,43,35,0.2)', 3);
  } else if (stage === 1) {
    // 第二折：对折成整齐长条
    fillRound(c, { x: -46, y: -76, w: 92, h: 152 }, 14, pal.body);
    strokeRound(c, { x: -46, y: -76, w: 92, h: 152 }, 14, PAL.ink, 3);
    if (pal.stripe) {
      c.fillStyle = pal.stripe;
      c.fillRect(-16, -68, 32, 136);
    }
    // 虚线折痕
    line(c, [-40, -10, 40, -10], PAL.terracotta, 3);
    line(c, [-40, 28, 40, 28], PAL.terracotta, 3);
  } else {
    // 第三折：卷成三角塞紧角
    poly(c, [0, -68, 66, 48, -66, 48], pal.body, PAL.ink, 3);
    if (pal.stripe) {
      poly(c, [0, -34, 34, 28, -34, 28], pal.stripe);
    }
    line(c, [-26, 20, 0, -24, 26, 20], 'rgba(59,43,35,0.26)', 2.5);
  }

  c.restore();
}

function drawSnackPlate(
  ui: Ui,
  r: Rect,
  g: GameState,
  now: number,
  showSnackAd: boolean,
  onSnackClick: () => void,
): void {
  const c = ui.c;
  const activeLeft = snackRemainingSec(g.save, now);
  const coolLeft = snackCooldownSec(g.save, now);
  const ready = canUseSnack(g.save, now);

  if (activeLeft > 0) {
    fillRound(c, r, 18, PAL.gold);
    strokeRound(c, r, 18, PAL.goldDark, 3);
    text(c, '点心生效 ×2', r.x + r.w / 2, r.y + r.h * 0.36, { size: 22, color: PAL.ink, align: 'center', maxWidth: r.w - 16 });
    text(c, formatClock(activeLeft), r.x + r.w / 2, r.y + r.h * 0.72, { size: 30, color: PAL.ink, align: 'center' });
    return;
  }

  if (!showSnackAd) {
    // 正式版无广告位时画成一盘安静的小点心摆设
    fillRound(c, r, 18, '#EFE3CA');
    oval(c, r.x + r.w / 2, r.y + r.h * 0.45, 42, 22, PAL.white);
    oval(c, r.x + r.w / 2 - 12, r.y + r.h * 0.42, 12, 10, '#E87352');
    oval(c, r.x + r.w / 2 + 12, r.y + r.h * 0.42, 12, 10, '#F0B43C');
    text(c, '茶歇小点心', r.x + r.w / 2, r.y + r.h * 0.82, { size: 19, color: PAL.inkSoft, align: 'center' });
    return;
  }

  if (ready) {
    ui.button('snack', r, '外婆的点心', 'ad', onSnackClick, {
      size: 22,
      sub: `3分钟 ×2 (${AD_BALANCE.snackDailyLimit - g.save.snackUsedToday}次)`,
    });
  } else {
    const sub = coolLeft > 0 ? `冷却 ${formatClock(coolLeft)}` : '明日再来';
    fillRound(c, r, 18, PAL.paperDeep);
    strokeRound(c, r, 18, PAL.muteDark, 2);
    text(c, '点心盘空了', r.x + r.w / 2, r.y + r.h * 0.36, { size: 21, color: PAL.inkSoft, align: 'center' });
    text(c, sub, r.x + r.w / 2, r.y + r.h * 0.7, { size: 20, color: PAL.muteDark, align: 'center' });
  }
}

function drawStorageBox(c: Ctx, r: Rect, boxCount: number, boxesCarried: number): void {
  fillRound(c, r, 18, '#F6ECD4');
  strokeRound(c, r, 18, PAL.woodDark, 2.5);

  const cx = r.x + r.w / 2;
  const bx = r.x + 24;
  const bw = r.w - 48;
  const by = r.y + 38;
  const bh = Math.max(48, r.h - 84);

  // 纸箱本体与箱内小三角堆积进度
  fillRound(c, { x: bx, y: by, w: bw, h: bh }, 8, '#D7A366');
  const fillH = Math.max(0, (bh - 8) * Math.min(1, boxCount / BOX_CAPACITY));
  if (fillH > 2) {
    fillRound(c, { x: bx + 6, y: by + bh - 4 - fillH, w: bw - 12, h: fillH }, 5, '#FFFDF7');
  }
  strokeRound(c, { x: bx, y: by, w: bw, h: bh }, 8, PAL.ink, 2.5);

  // 小纸条贴在箱子正面
  fillRound(c, { x: cx - 44, y: by + bh * 0.32, w: 88, h: 34 }, 4, PAL.paper);
  text(c, `${boxCount}/${BOX_CAPACITY}`, cx, by + bh * 0.32 + 17, { size: 21, color: PAL.ink, align: 'center' });

  text(c, '百袋收纳箱', cx, r.y + 20, { size: 20, color: PAL.ink, align: 'center' });
  text(c, `外公已搬 ${boxesCarried} 箱`, cx, r.y + r.h - 20, { size: 19, color: PAL.inkSoft, align: 'center', maxWidth: r.w - 16 });
}
