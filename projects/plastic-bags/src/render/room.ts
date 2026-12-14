import type { RoomDef } from '../config/balance.ts';
import { FAMILY, ROOMS } from '../config/balance.ts';
import { GRANDMA_QUOTES } from '../config/dialogue.ts';
import { currentRoomIndex, roomBagsProgress } from '../core/economy.ts';
import { formatRate } from '../core/format.ts';
import type { GameState } from '../core/game.ts';
import { totalFamilyRate } from '../core/economy.ts';
import { drawCharacter, drawSpeechBubble } from './characters.ts';
import type { Ctx, Rect } from './draw.ts';
import { PAL, fillRound, hash, line, mix, oval, strokeRound, text } from './draw.ts';

/** 12 种年代分层塑料袋配色（越往下越泛黄旧）。 */
const BAG_COLORS: readonly { fill: string; stripe?: string; alpha: number }[] = [
  { fill: '#FFFDF8', alpha: 0.94 }, // 超市白
  { fill: '#FFFDF8', stripe: '#E04D42', alpha: 0.95 }, // 红白条纹
  { fill: '#FFFDF8', stripe: '#3A79B8', alpha: 0.95 }, // 蓝白条纹
  { fill: '#F4F7F8', alpha: 0.72 }, // 半透明
  { fill: '#3B3635', alpha: 0.88 }, // 黑色
  { fill: '#FCECD2', stripe: '#D95348', alpha: 0.94 }, // 偏黄红纹
  { fill: '#F9E7BA', alpha: 0.92 }, // 90年代米黄袋
  { fill: '#E9DFC8', stripe: '#4E7D5E', alpha: 0.92 }, // 旧绿条纹
  { fill: '#F5DCE0', alpha: 0.88 }, // 淡粉菜场袋
  { fill: '#DCEAF2', alpha: 0.86 }, // 淡蓝便利袋
  { fill: '#EDE0C2', alpha: 0.90 }, // 老旧泛黄
  { fill: '#DFCFA8', stripe: '#B0593B', alpha: 0.92 }, // 深陈年老袋
];

/** 画出上半屏房间剖面、墙上露出的老物件装饰、袋子山剖面与家人们。 */
export function drawRoomScene(
  c: Ctx,
  area: Rect,
  g: GameState,
  now: number,
  clock: number,
): void {
  const { save } = g;
  const rIdx = currentRoomIndex(save.bagsFolded);
  const room = ROOMS[rIdx] ?? ROOMS[ROOMS.length - 1]!;
  const prog = roomBagsProgress(save.bagsFolded, rIdx);
  const remainRatio = Math.max(0, 1 - prog.ratio);

  c.save();
  c.beginPath();
  c.rect(area.x, area.y, area.w, area.h);
  c.clip();

  // 墙面与绿墙裙
  c.fillStyle = room.wallColor;
  c.fillRect(area.x, area.y, area.w, area.h);

  const floorH = 66;
  const floorY = area.y + area.h - floorH;
  const dadoTop = floorY - 120;

  c.fillStyle = room.dadoColor;
  c.fillRect(area.x, dadoTop, area.w, 120);
  c.fillStyle = 'rgba(59,43,35,0.16)';
  c.fillRect(area.x, dadoTop, area.w, 6);

  // 地板
  c.fillStyle = room.floorColor;
  c.fillRect(area.x, floorY, area.w, floorH);
  line(c, [area.x, floorY, area.x + area.w, floorY], PAL.ink, 3);
  for (let px = 60; px < area.w; px += 110) {
    line(c, [area.x + px, floorY + 2, area.x + px - 24, area.y + area.h], 'rgba(59,43,35,0.16)', 2);
  }

  // 墙上老物件随清空逐步露出
  drawWallProps(c, area, room, floorY);

  // 袋子山剖面：按年代分层叠堆，山顶随进度平滑下降
  drawBagMountain(c, area, floorY, remainRatio, room.index);

  // 已解锁家人站在地板两侧干活
  const unlocked = FAMILY.filter((f) => rIdx >= f.unlockRoom);
  const spots = [115, 625, 220, 525, 365];
  let grandmaX = 115;
  let grandmaY = floorY - 26;

  unlocked.forEach((f, idx) => {
    const lv = save.familyLevels[f.id];
    const x = spots[idx] ?? 375;
    const y = floorY - 26;
    if (f.id === 'grandma') {
      grandmaX = x;
      grandmaY = y;
    }
    const carrying = f.id === 'grandpa' && g.grandpaCarryTimer > 0;
    const carryOffset = carrying ? Math.sin(g.grandpaCarryTimer * 2.5) * 45 : 0;
    drawCharacter(c, f.id, x + carryOffset, y, {
      t: clock + idx * 0.8,
      scale: f.id === 'grandma' ? 1.08 : 0.94,
      graduated: lv >= 10,
      resting: lv === 0,
      carryingBox: carrying,
    });
  });

  // 外婆气泡（始终在安全区域内，不挡顶部胶囊与下方倒计时）
  const quote = GRANDMA_QUOTES[g.quoteIndex % GRANDMA_QUOTES.length]!;
  drawSpeechBubble(c, grandmaX + 20, Math.max(area.y + 132, grandmaY - 40), quote, 20, 730);

  // 房间标签与自动化速度条
  fillRound(c, { x: 20, y: area.y + 12, w: 280, h: 46 }, 23, 'rgba(59,43,35,0.82)');
  text(c, `第${room.index + 1}间 · ${room.name}`, 40, area.y + 35, {
    size: 24,
    color: PAL.paper,
    maxWidth: 240,
  });

  const famRate = totalFamilyRate(save, now);
  const rateText = famRate > 0 ? `家人 ${formatRate(famRate)}` : '先点按试试手感';
  fillRound(c, { x: 492, y: area.y + 12, w: 238, h: 46 }, 23, 'rgba(255,249,236,0.92)');
  strokeRound(c, { x: 492, y: area.y + 12, w: 238, h: 46 }, 23, PAL.ink, 2);
  text(c, rateText, 611, area.y + 35, { size: 22, color: PAL.ink, align: 'center', maxWidth: 214 });

  c.restore();
}

function drawWallProps(c: Ctx, area: Rect, room: RoomDef, floorY: number): void {
  const cy = area.y + 130;
  // 老式窗户（带斜照日光）
  fillRound(c, { x: 490, y: cy - 40, w: 148, h: 150 }, 8, PAL.sky);
  strokeRound(c, { x: 490, y: cy - 40, w: 148, h: 150 }, 8, '#8E623D', 7);
  line(c, [564, cy - 38, 564, cy + 108], '#8E623D', 5);
  line(c, [492, cy + 35, 636, cy + 35], '#8E623D', 5);

  // 挂历
  fillRound(c, { x: 142, y: cy - 26, w: 72, h: 90 }, 6, PAL.paper);
  strokeRound(c, { x: 142, y: cy - 26, w: 72, h: 90 }, 6, PAL.ink, 2.5);
  fillRound(c, { x: 142, y: cy - 26, w: 72, h: 26 }, 5, room.accentColor);
  text(c, '1996', 178, cy - 13, { size: 17, color: PAL.white, align: 'center' });
  text(c, '吉', 178, cy + 30, { size: 32, color: room.accentColor, align: 'center' });

  // 奖状 / 相框
  fillRound(c, { x: 268, y: cy - 16, w: 112, h: 78 }, 6, '#F8E6B8');
  strokeRound(c, { x: 268, y: cy - 16, w: 112, h: 78 }, 6, '#B84739', 4);
  oval(c, 324, cy + 14, 14, 14, '#E8A83A');
  line(c, [292, cy + 40, 356, cy + 40], PAL.inkSoft, 3);

  // 房间特色家具轮廓（在墙根附近）
  if (room.index === 0) {
    // 厨房木橱柜
    fillRound(c, { x: 540, y: floorY - 96, w: 170, h: 96 }, 6, '#B37A48');
    strokeRound(c, { x: 540, y: floorY - 96, w: 170, h: 96 }, 6, PAL.ink, 2.5);
    line(c, [550, floorY - 64, 700, floorY - 64], PAL.ink, 2);
  } else if (room.index >= 4) {
    // 车库卷帘门横纹 / 地下室置物架
    for (let y = area.y + 70; y < floorY - 80; y += 26) {
      line(c, [30, y, 120, y], 'rgba(59,43,35,0.1)', 3);
    }
  }
}

function drawBagMountain(
  c: Ctx,
  area: Rect,
  floorY: number,
  remainRatio: number,
  roomIndex: number,
): void {
  if (remainRatio <= 0.001) return;

  const maxH = area.h - 130;
  const h = Math.max(18, maxH * Math.pow(remainRatio, 0.72));
  const peakY = floorY - h;

  // 底层山体剪影，保证无论缩放都不漏白缝
  c.beginPath();
  c.moveTo(40, floorY + 2);
  c.quadraticCurveTo(180, peakY + h * 0.25, 375, peakY);
  c.quadraticCurveTo(570, peakY + h * 0.25, 710, floorY + 2);
  c.closePath();
  c.fillStyle = mix('#EFE5CE', '#D2BC8C', roomIndex / 5);
  c.fill();
  c.strokeStyle = 'rgba(59,43,35,0.28)';
  c.lineWidth = 3;
  c.stroke();

  // 用 12 种小塑料袋按年代分层铺满山体
  const rows = Math.max(2, Math.min(11, Math.ceil(h / 28)));
  for (let row = 0; row < rows; row++) {
    const tY = row / rows; // 0 为山顶新袋，1 为山底老袋
    const y = peakY + 14 + tY * (h - 24);
    const widthFactor = Math.sin((tY * 0.85 + 0.15) * Math.PI * 0.5);
    const halfW = 55 + widthFactor * 275;
    const cols = Math.max(2, Math.floor((halfW * 2) / 52));

    for (let col = 0; col < cols; col++) {
      const frac = cols === 1 ? 0.5 : col / (cols - 1);
      const jitterX = (hash(row * 31 + col, roomIndex + 7) - 0.5) * 26;
      const jitterY = (hash(col * 17 + row, roomIndex + 19) - 0.5) * 14;
      const bx = 375 - halfW + frac * halfW * 2 + jitterX;
      const by = Math.min(floorY - 12, Math.max(peakY + 10, y + jitterY));

      // 越靠近底部、越后面的房间，选越旧泛黄的袋子
      const ageBias = Math.floor(tY * 7 + roomIndex * 0.8);
      const styleIdx = Math.min(
        BAG_COLORS.length - 1,
        Math.floor(hash(row * 13 + col * 7, roomIndex + 3) * 5) + ageBias,
      );
      const style = BAG_COLORS[styleIdx]!;
      const angle = (hash(col, row + roomIndex) - 0.5) * 0.7;
      drawMiniBag(c, bx, by, 26, angle, style);
    }
  }
}

function drawMiniBag(
  c: Ctx,
  x: number,
  y: number,
  size: number,
  angle: number,
  style: { fill: string; stripe?: string; alpha: number },
): void {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.globalAlpha = style.alpha;

  // 提手
  line(c, [-size * 0.45, -size * 0.35, -size * 0.3, -size * 0.78, -size * 0.1, -size * 0.35], style.fill, 4);
  line(c, [size * 0.1, -size * 0.35, size * 0.3, -size * 0.78, size * 0.45, -size * 0.35], style.fill, 4);

  // 袋身
  oval(c, 0, 0, size * 0.72, size * 0.56, style.fill);
  if (style.stripe) {
    c.fillStyle = style.stripe;
    c.fillRect(-size * 0.36, -size * 0.38, size * 0.14, size * 0.76);
    c.fillRect(size * 0.22, -size * 0.38, size * 0.14, size * 0.76);
  }
  c.beginPath();
  c.arc(0, 0, size * 0.54, 0.3, 1.8);
  c.strokeStyle = 'rgba(59,43,35,0.25)';
  c.lineWidth = 1.6;
  c.stroke();

  c.restore();
}
