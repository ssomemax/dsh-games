import type { FamilyId } from '../config/balance.ts';
import type { Ctx } from './draw.ts';
import { PAL, fillRound, line, oval, poly, roundRect, text } from './draw.ts';

export interface CharOpts {
  t: number;
  scale?: number;
  graduated?: boolean;
  resting?: boolean;
  carryingBox?: boolean;
}

/** 5 位家人的暖萌 Q 版大头角色，含叠袋、休息、Lv.10 出师光环三种状态。 */
export function drawCharacter(c: Ctx, id: FamilyId, x: number, y: number, opts: CharOpts): void {
  const scale = opts.scale ?? 1;
  const bob = opts.resting ? Math.sin(opts.t * 1.4) * 1.5 : Math.sin(opts.t * 6.5) * 3.5;

  c.save();
  c.translate(x, y + bob);
  c.scale(scale, scale);

  // 地上阴影
  oval(c, 0, 44 - bob * 0.4, 24, 7, 'rgba(59,43,35,0.22)');

  // Lv.10 出师金色小星环
  if (opts.graduated) {
    oval(c, 0, -34, 24, 6, 'rgba(240,180,60,0.28)');
    poly(
      c,
      [0, -48, 3, -40, 11, -40, 5, -35, 7, -27, 0, -32, -7, -27, -5, -35, -11, -40, -3, -40],
      PAL.gold,
      PAL.ink,
      1.5,
    );
  }

  switch (id) {
    case 'grandma':
      drawGrandma(c, opts);
      break;
    case 'grandpa':
      drawGrandpa(c, opts);
      break;
    case 'mom':
      drawMom(c, opts);
      break;
    case 'cousin':
      drawCousin(c, opts);
      break;
    case 'auntie':
      drawAuntie(c, opts);
      break;
  }

  c.restore();
}

function drawHeadBase(c: Ctx, skin = '#F8D4B8', eyesClosed = false): void {
  oval(c, 0, -10, 21, 19, skin);
  // 腮红
  oval(c, -11, -5, 4, 2.5, 'rgba(229,110,95,0.45)');
  oval(c, 11, -5, 4, 2.5, 'rgba(229,110,95,0.45)');
  if (eyesClosed) {
    line(c, [-10, -11, -5, -11], PAL.ink, 2.5);
    line(c, [5, -11, 10, -11], PAL.ink, 2.5);
  } else {
    oval(c, -7.5, -11, 2.6, 3, PAL.ink);
    oval(c, 7.5, -11, 2.6, 3, PAL.ink);
  }
  // 微笑
  c.beginPath();
  c.arc(0, -6, 4.5, 0.2, Math.PI - 0.2);
  c.strokeStyle = PAL.ink;
  c.lineWidth = 2;
  c.stroke();
}

function drawHandsAndBag(c: Ctx, t: number, resting: boolean, bagColor = '#FFFDF7'): void {
  if (resting) return;
  const swing = Math.sin(t * 9) * 3;
  poly(c, [-8, 22 + swing, 8, 22 - swing, 0, 11], bagColor, PAL.ink, 1.5);
  oval(c, -14, 24 + swing, 5.5, 4.5, '#F8D4B8');
  oval(c, 14, 24 - swing, 5.5, 4.5, '#F8D4B8');
}

function drawGrandma(c: Ctx, opts: CharOpts): void {
  // 灰色短卷发
  oval(c, 0, -18, 24, 16, '#A6A4A1');
  oval(c, -17, -14, 8, 10, '#A6A4A1');
  oval(c, 17, -14, 8, 10, '#A6A4A1');
  oval(c, 0, -31, 11, 8, '#959390');
  drawHeadBase(c, '#F7D2B6', Boolean(opts.resting));
  // 老花镜挂链与镜框
  c.beginPath();
  c.arc(-7, -10, 5.5, 0, Math.PI * 2);
  c.strokeStyle = '#6D543E';
  c.lineWidth = 2;
  c.stroke();
  c.beginPath();
  c.arc(7, -10, 5.5, 0, Math.PI * 2);
  c.stroke();
  line(c, [-1.5, -10, 1.5, -10], '#6D543E', 2);

  // 身子 + 花围裙
  fillRound(c, { x: -17, y: 8, w: 34, h: 32 }, 10, '#9E6155');
  fillRound(c, { x: -12, y: 12, w: 24, h: 27 }, 6, '#F4E5CE');
  oval(c, 0, 26, 5, 4, '#D96846');
  drawHandsAndBag(c, opts.t, Boolean(opts.resting), '#FFF7E8');
}

function drawGrandpa(c: Ctx, opts: CharOpts): void {
  fillRound(c, { x: -18, y: 8, w: 36, h: 32 }, 10, '#4E6F7D');
  drawHeadBase(c, '#F2C7A6', Boolean(opts.resting));
  // 鸭舌帽
  oval(c, 0, -23, 21, 9, '#6C5949');
  fillRound(c, { x: -18, y: -23, w: 36, h: 7 }, 3, '#544336');
  fillRound(c, { x: -4, y: -19, w: 26, h: 5 }, 2.5, '#46372C');
  // 小胡子
  oval(c, 0, -6.5, 8, 2.5, '#B2B0AC');

  if (opts.carryingBox) {
    // 抱着装满一百个的收纳箱
    fillRound(c, { x: -20, y: 6, w: 40, h: 28 }, 6, '#D99E5B');
    fillRound(c, { x: -14, y: 12, w: 18, h: 10 }, 2, '#FFF9EC');
    oval(c, -21, 20, 5, 5, '#F2C7A6');
    oval(c, 21, 20, 5, 5, '#F2C7A6');
  } else {
    // 旁放一个小收音机
    fillRound(c, { x: 14, y: 24, w: 15, h: 12 }, 3, '#6F4E37');
    drawHandsAndBag(c, opts.t, Boolean(opts.resting), '#F9D6CE');
  }
}

function drawMom(c: Ctx, opts: CharOpts): void {
  // 高马尾
  oval(c, 16, -24, 8, 12, '#3D2C26');
  oval(c, 0, -18, 22, 16, '#3D2C26');
  fillRound(c, { x: -16, y: 8, w: 32, h: 32 }, 10, '#7A63B8');
  drawHeadBase(c, '#FADAC2', Boolean(opts.resting));
  poly(c, [-14, -22, 0, -26, 14, -22, 14, -17, -14, -17], '#3D2C26');
  drawHandsAndBag(c, opts.t * 1.4, Boolean(opts.resting), '#DCEEF8');
}

function drawCousin(c: Ctx, opts: CharOpts): void {
  fillRound(c, { x: -16, y: 8, w: 32, h: 32 }, 10, '#4E946C');
  oval(c, 0, -19, 22, 14, '#3A2E2A');
  drawHeadBase(c, '#F7D2B6', Boolean(opts.resting));
  // 耳机
  c.beginPath();
  c.arc(0, -14, 23, Math.PI, 0);
  c.strokeStyle = '#3B2B23';
  c.lineWidth = 4;
  c.stroke();
  fillRound(c, { x: -25, y: -16, w: 7, h: 13 }, 3, '#E8704A');
  fillRound(c, { x: 18, y: -16, w: 7, h: 13 }, 3, '#E8704A');
  drawHandsAndBag(c, opts.t, Boolean(opts.resting), '#FFF8EC');
}

function drawAuntie(c: Ctx, opts: CharOpts): void {
  oval(c, 0, -20, 23, 15, '#4A3832');
  oval(c, 0, -33, 10, 8, '#4A3832');
  fillRound(c, { x: -17, y: 8, w: 34, h: 32 }, 10, '#E07058');
  drawHeadBase(c, '#F7D2B6', Boolean(opts.resting));
  // 小红扇子贴身侧
  poly(c, [14, 24, 28, 12, 28, 28], '#F0B43C', PAL.ink, 1.5);
  drawHandsAndBag(c, opts.t * 1.15, Boolean(opts.resting), '#FFF1E0');
}

/** 说话气泡，自动贴在屏幕边界内不溢出。 */
export function drawSpeechBubble(
  c: Ctx,
  anchorX: number,
  anchorY: number,
  quote: string,
  minX = 18,
  maxX = 732,
): void {
  const maxW = 360;
  c.font = 'bold 22px "PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';
  // 自动折成两行
  const lines: string[] = [];
  let cur = '';
  for (const ch of quote) {
    if (c.measureText(cur + ch).width > maxW - 36) {
      lines.push(cur);
      cur = ch;
    } else {
      cur += ch;
    }
  }
  if (cur) lines.push(cur);
  const shown = lines.slice(0, 2);
  if (lines.length > 2 && shown[1]) {
    shown[1] = shown[1].slice(0, Math.max(1, shown[1].length - 1)) + '…';
  }

  let widest = 0;
  for (const ln of shown) widest = Math.max(widest, c.measureText(ln).width);
  const w = Math.max(120, Math.min(maxW, widest + 34));
  const h = shown.length === 1 ? 46 : 74;

  const bx = Math.max(minX, Math.min(maxX - w, anchorX - w * 0.4));
  const by = anchorY - h - 14;

  fillRound(c, { x: bx, y: by + 3, w, h }, 16, 'rgba(59,43,35,0.14)');
  fillRound(c, { x: bx, y: by, w, h }, 16, PAL.paper);
  roundRect(c, { x: bx, y: by, w, h }, 16);
  c.strokeStyle = PAL.ink;
  c.lineWidth = 2;
  c.stroke();

  // 指向外婆的小三角
  const tipX = Math.max(bx + 20, Math.min(bx + w - 20, anchorX));
  poly(c, [tipX - 8, by + h - 1, tipX + 8, by + h - 1, tipX, by + h + 11], PAL.paper);
  line(c, [tipX - 8, by + h, tipX, by + h + 11, tipX + 8, by + h], PAL.ink, 2);

  for (let i = 0; i < shown.length; i++) {
    const ty = by + (shown.length === 1 ? h / 2 : 24 + i * 28);
    text(c, shown[i]!, bx + 17, ty, { size: 22, color: PAL.ink, weight: 'normal' });
  }
}
