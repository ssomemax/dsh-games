import {
  HELPERS,
  HELPER_GRADUATION_LEVELS,
  LANTERN_TARGET,
  POWU_TARGET,
  VENUES,
} from '../config/balance.ts';
import { NEW_YEAR_GREETINGS } from '../config/dialogue.ts';
import { getFestivalState } from '../core/calendar.ts';
import {
  currentFillingDef,
  currentVenueIndex,
  isAllMade,
  isHelperUnlocked,
  venueProgress,
} from '../core/economy.ts';
import type { GameState } from '../core/game.ts';
import { drawHelper, drawVisitorSprite } from './characters.ts';
import type { Ctx, Rect } from './draw.ts';
import { PAL, drawDumplingIcon, fillRound, hash, line, oval, poly, strokeRound, text } from './draw.ts';

const CLOTH_COLORS = ['#D64B38', '#4F778D', '#D9A13B'] as const;
const LANTERN_COLORS = ['#D64B38', '#E98632', '#C5559E'] as const;

/** 上半屏场地剖面（7 级镜头拉远 + 破五/元宵小场地 + 盖帘摆满动画 + 春运/串门 + 奶奶气泡）。 */
export function drawVenueScene(
  c: Ctx,
  area: Rect,
  g: GameState,
  now: number,
  clock: number,
): void {
  const { save } = g;
  const fest = getFestivalState(now);
  const vIdx = currentVenueIndex(save.dumplingsMade);
  const venue = VENUES[vIdx] ?? VENUES[VENUES.length - 1]!;

  c.save();
  c.beginPath();
  c.rect(area.x, area.y, area.w, area.h);
  c.clip();

  const wallColor =
    g.mode === 'powu' ? '#FCEAD0' : g.mode === 'lantern' ? '#2B243A' : venue.wallColor;
  const dadoColor =
    g.mode === 'powu' ? '#D64B38' : g.mode === 'lantern' ? '#703D56' : venue.dadoColor;
  const floorColor =
    g.mode === 'powu' ? '#B97C4B' : g.mode === 'lantern' ? '#6B5546' : venue.floorColor;

  // 墙面与墙裙
  c.fillStyle = wallColor;
  c.fillRect(area.x, area.y, area.w, area.h);
  const floorY = area.y + area.h * 0.72;
  c.fillStyle = dadoColor;
  c.fillRect(area.x, floorY - 58, area.w, 58);
  c.fillStyle = floorColor;
  c.fillRect(area.x, floorY, area.w, area.y + area.h - floorY);
  line(c, [area.x, floorY, area.x + area.w, floorY], PAL.ink, 2.5);

  // 窗户（含春运返乡窗外拖行李箱行人）
  const winR: Rect = { x: area.x + 28, y: area.y + 62, w: 174, h: 112 };
  const isNight = vIdx === 6 || g.mode === 'lantern' || fest.isNye;
  fillRound(c, winR, 12, isNight ? '#24304B' : '#DCEFF5');
  strokeRound(c, winR, 12, PAL.woodDark, 5);
  if (isNight) {
    oval(c, winR.x + 34, winR.y + 26, 10, 10, '#FBE28A');
    oval(c, winR.x + 128, winR.y + 34, 4, 4, '#FCE8A6');
    oval(c, winR.x + 88, winR.y + 20, 3, 3, '#FCE8A6');
  }
  if (fest.isChunyun || vIdx >= 2) {
    const walkCount = fest.isChunyun ? 3 : 1;
    for (let i = 0; i < walkCount; i++) {
      const px = winR.x + 22 + (((clock * (28 + i * 7) + i * 56) % (winR.w - 44)));
      drawVisitorSprite(
        c,
        px,
        winR.y + winR.h - 24,
        i % 2 === 0 ? '#D64B38' : '#4F778D',
        fest.isChunyun,
      );
    }
  }
  // 窗棂 + 贴窗花
  line(c, [winR.x + winR.w / 2, winR.y, winR.x + winR.w / 2, winR.y + winR.h], PAL.woodDark, 3);
  line(c, [winR.x, winR.y + winR.h / 2, winR.x + winR.w, winR.y + winR.h / 2], PAL.woodDark, 3);
  drawWindowCutout(c, winR.x + winR.w - 28, winR.y + 26, save.tableDecor.cutout);

  // 挂红灯笼（可由摆桌装饰定制颜色）
  const lanternCol = LANTERN_COLORS[save.tableDecor.lantern] ?? PAL.red;
  drawHangingLantern(c, area.x + area.w - 64, area.y + 72, lanternCol, clock);
  if (vIdx >= 1) {
    drawHangingLantern(c, area.x + area.w - 118, area.y + 82, lanternCol, clock + 1.2);
  }

  // 右侧门框与来串门的好友小人
  const doorR: Rect = { x: area.x + area.w - 134, y: floorY - 128, w: 96, h: 128 };
  fillRound(c, doorR, 8, '#A96B3E');
  strokeRound(c, doorR, 8, PAL.ink, 2.5);
  // 门上倒贴福字
  poly(
    c,
    [doorR.x + 48, doorR.y + 26, doorR.x + 68, doorR.y + 46, doorR.x + 48, doorR.y + 66, doorR.x + 28, doorR.y + 46],
    PAL.red,
    PAL.gold,
    2,
  );
  text(c, '福', doorR.x + 48, doorR.y + 47, { size: 18, color: PAL.gold, align: 'center' });

  // 好友串门小人
  const visitors = save.visitors.slice(0, 3);
  visitors.forEach((name, idx) => {
    const vx = area.x + area.w - 168 - idx * 66;
    const vy = floorY + 26;
    const greet = fest.isChuyi ? NEW_YEAR_GREETINGS[idx % NEW_YEAR_GREETINGS.length] : undefined;
    drawVisitorSprite(c, vx, vy, idx % 2 === 0 ? PAL.red : PAL.leaf, false, name, greet);
  });

  // 场景主体：一排排被饺子摆满的竹编盖帘（随 venue.cameraZoom 逐级拉远）
  const clothCol = CLOTH_COLORS[save.tableDecor.cloth] ?? PAL.red;
  const tableR: Rect = { x: area.x + 216, y: floorY - 62, w: area.w - 372, h: 66 };
  fillRound(c, tableR, 10, PAL.woodDark);
  fillRound(c, { x: tableR.x + 4, y: tableR.y + 4, w: tableR.w - 8, h: 18 }, 8, clothCol);

  if (g.mode === 'main') {
    const vp = venueProgress(save.dumplingsMade, vIdx);
    drawMatGrid(c, { x: tableR.x + 12, y: area.y + 84, w: tableR.w - 24, h: floorY - area.y - 102 }, vp.ratio, vIdx, save);
  } else if (g.mode === 'powu') {
    const ratio = Math.min(1, save.powuDumplings / POWU_TARGET);
    drawMatGrid(c, { x: tableR.x + 12, y: area.y + 84, w: tableR.w - 24, h: floorY - area.y - 102 }, ratio, 0, save);
  } else {
    const ratio = Math.min(1, save.lanternTangyuan / LANTERN_TARGET);
    drawTangyuanPot(c, tableR.x + tableR.w / 2, floorY - 66, ratio, clock);
  }

  // 右下冷链保温箱/冻库角（盖帘端走时闪烁）
  const freezerX = area.x + area.w - 92;
  const freezerY = floorY + 12;
  fillRound(c, { x: freezerX, y: freezerY, w: 68, h: 52 }, 10, g.carryTimer > 0 ? '#DDF0EE' : '#EFF5F7');
  strokeRound(c, { x: freezerX, y: freezerY, w: 68, h: 52 }, 10, '#4B7894', 2.5);
  text(c, '冻库', freezerX + 34, freezerY + 18, { size: 16, color: '#375A70', align: 'center' });
  text(c, `${save.matsCarried}帘`, freezerX + 34, freezerY + 38, { size: 15, color: PAL.ink, align: 'center' });

  // 已解锁帮手站位
  const unlockedHelpers = HELPERS.filter((h) => isHelperUnlocked(save, h) && (h.id === 'grandma' || save.helperLevels[h.id] > 0));
  const spots = [
    { x: 108, y: floorY + 26 },
    { x: 215, y: floorY + 32 },
    { x: 320, y: floorY + 30 },
    { x: 420, y: floorY + 32 },
    { x: 515, y: floorY + 28 },
    { x: 600, y: floorY + 24 },
  ];
  unlockedHelpers.forEach((h, idx) => {
    const pt = spots[idx] ?? spots[spots.length - 1]!;
    const lv = save.helperLevels[h.id];
    const grad = lv >= HELPER_GRADUATION_LEVELS[0]!;
    const resting = lv === 0 || isAllMade(save.dumplingsMade);
    drawHelper(c, h.id, pt.x, pt.y, { t: clock + idx * 0.9, scale: 0.96, graduated: grad, resting });
  });

  // 场地名徽章 + 今日节气小签
  const titleTag =
    g.mode === 'powu' ? '破五小灶' : g.mode === 'lantern' ? '元宵搓汤圆' : `${vIdx + 1}/7 ${venue.name}`;
  fillRound(c, { x: area.x + 18, y: area.y + 12, w: 244, h: 38 }, 19, PAL.paper);
  strokeRound(c, { x: area.x + 18, y: area.y + 12, w: 244, h: 38 }, 19, PAL.ink, 2);
  text(c, titleTag, area.x + 140, area.y + 31, { size: 20, color: PAL.redDark, align: 'center', maxWidth: 224 });

  fillRound(c, { x: area.x + 272, y: area.y + 12, w: 184, h: 38 }, 19, fest.isNye ? PAL.red : PAL.paperDeep);
  strokeRound(c, { x: area.x + 272, y: area.y + 12, w: 184, h: 38 }, 19, PAL.ink, 2);
  text(c, fest.lunarLabel, area.x + 364, area.y + 31, {
    size: 17,
    color: fest.isNye ? PAL.gold : PAL.ink,
    align: 'center',
    maxWidth: 168,
  });

  // 奶奶冒泡台词
  if (g.quoteText) {
    const bubble: Rect = { x: area.x + 22, y: floorY - 122, w: 296, h: 66 };
    fillRound(c, bubble, 16, PAL.paper);
    strokeRound(c, bubble, 16, PAL.red, 2);
    poly(c, [bubble.x + 68, bubble.y + bubble.h, bubble.x + 86, bubble.y + bubble.h, bubble.x + 76, bubble.y + bubble.h + 14], PAL.paper, PAL.red, 2);
    drawWrappedBubble(c, g.quoteText, bubble.x + 14, bubble.y + 21, bubble.w - 28);
  }

  c.restore();
}

function drawMatGrid(c: Ctx, rect: Rect, ratio: number, vIdx: number, save: GameState['save']): void {
  const filling = currentFillingDef(save);
  const cols = Math.min(6, 2 + vIdx);
  const rows = Math.min(5, 2 + Math.floor(vIdx / 2));
  const totalMats = cols * rows;
  const filledMats = Math.floor(ratio * totalMats);
  const partial = ratio * totalMats - filledMats;

  const gap = 8;
  const mw = (rect.w - gap * (cols - 1)) / cols;
  const mh = Math.min(44, (rect.h - gap * (rows - 1)) / rows);
  const startY = rect.y + rect.h - (rows * mh + (rows - 1) * gap);

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const idx = r * cols + col;
      const mx = rect.x + col * (mw + gap);
      const my = startY + (rows - 1 - r) * (mh + gap);
      fillRound(c, { x: mx, y: my, w: mw, h: mh }, 8, '#E6C27D');
      strokeRound(c, { x: mx, y: my, w: mw, h: mh }, 8, '#A57538', 1.8);

      const matFill = idx < filledMats ? 1 : idx === filledMats ? partial : 0;
      if (matFill <= 0.02) continue;

      // 镜头越远饺子越像一片密密麻麻的白点
      const dCols = vIdx >= 4 ? 6 : 4;
      const dRows = vIdx >= 4 ? 3 : 2;
      const maxDots = dCols * dRows;
      const showDots = Math.max(1, Math.round(matFill * maxDots));
      const dotR = Math.max(3, Math.min(7.5, mw / (dCols * 2.5)));

      for (let d = 0; d < showDots; d++) {
        const dc = d % dCols;
        const dr = Math.floor(d / dCols);
        const dx = mx + 8 + ((mw - 16) * (dc + 0.5)) / dCols;
        const dy = my + 7 + ((mh - 14) * (dr + 0.5)) / dRows;
        if (vIdx >= 4) {
          oval(c, dx, dy, dotR, dotR * 0.72, filling.doughTint);
          oval(c, dx, dy - dotR * 0.2, dotR * 0.6, dotR * 0.25, filling.rimColor);
        } else {
          drawDumplingIcon(
            c,
            dx,
            dy,
            dotR,
            filling.rimColor,
            filling.doughTint,
            hash(idx, d) > 0.94 ? 'ingot' : 'normal',
          );
        }
      }
    }
  }
}

function drawTangyuanPot(c: Ctx, cx: number, cy: number, ratio: number, clock: number): void {
  oval(c, cx, cy + 28, 92, 26, '#504652');
  fillRound(c, { x: cx - 84, y: cy - 26, w: 168, h: 62 }, 22, '#D64B38');
  strokeRound(c, { x: cx - 84, y: cy - 26, w: 168, h: 62 }, 22, PAL.ink, 3);
  oval(c, cx, cy - 24, 78, 22, '#FFF3DF');
  const count = Math.max(3, Math.round(ratio * 14));
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + clock * 0.4;
    const rad = 18 + (i % 3) * 18;
    const tx = cx + Math.cos(a) * rad * 1.1;
    const ty = cy - 24 + Math.sin(a) * rad * 0.35;
    drawDumplingIcon(c, tx, ty, 9, '#EADBC1', '#FFFDF9', 'tangyuan');
  }
}

function drawWindowCutout(c: Ctx, x: number, y: number, kind: number): void {
  oval(c, x, y, 16, 16, PAL.red);
  const glyph = kind === 1 ? '鱼' : kind === 2 ? '福' : '春';
  text(c, glyph, x, y + 1, { size: 17, color: PAL.paper, align: 'center' });
}

function drawHangingLantern(c: Ctx, x: number, y: number, color: string, clock: number): void {
  const sway = Math.sin(clock * 2.1) * 0.06;
  c.save();
  c.translate(x, y - 30);
  c.rotate(sway);
  line(c, [0, 0, 0, 14], PAL.goldDark, 2);
  oval(c, 0, 30, 19, 16, color);
  fillRound(c, { x: -10, y: 13, w: 20, h: 5 }, 2, PAL.gold);
  fillRound(c, { x: -10, y: 44, w: 20, h: 5 }, 2, PAL.gold);
  line(c, [0, 49, 0, 62], PAL.gold, 3);
  c.restore();
}

function drawWrappedBubble(c: Ctx, str: string, x: number, topY: number, maxW: number): void {
  c.font = 'bold 17px "PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';
  const lines: string[] = [];
  let cur = '';
  for (const ch of str) {
    if (c.measureText(cur + ch).width > maxW) {
      lines.push(cur);
      cur = ch;
    } else {
      cur += ch;
    }
  }
  if (cur) lines.push(cur);
  lines.slice(0, 2).forEach((ln, i) => {
    text(c, ln, x, topY + i * 24, { size: 17, color: PAL.ink, maxWidth: maxW });
  });
}
