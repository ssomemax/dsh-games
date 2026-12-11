import type { Ctx } from './draw.ts';
import { line, oval, poly } from './draw.ts';
import { drawTreasure } from './treasure.ts';

export interface MolePose {
  /** dig：正面刨土；climb：背着核桃壳爬；stand：站着 */
  pose: 'dig' | 'climb' | 'stand';
  /** 动作相位（秒） */
  t: number;
  scale?: number;
  flip?: boolean;
  /** 背上最值钱的宝物种类 */
  cargo?: number;
  hat?: string;
  gold?: boolean;
}

const FUR = '#5D5073';
const FUR_DARK = '#453A5A';
const BELLY = '#8C7DA3';
const PINK = '#F08FA3';
const PINK_DARK = '#CF6580';

/** 原创角色：戴橡果帽、背核桃壳的紫灰色小鼹鼠。原点在身体中心，身高约 80。 */
export function drawMole(c: Ctx, x: number, y: number, p: MolePose): void {
  const s = p.scale ?? 1;
  c.save();
  c.translate(x, y);
  c.scale(p.flip ? -s : s, s);
  const swing = Math.sin(p.t * 14);
  if (p.pose === 'climb') c.rotate(swing * 0.07);
  else if (p.pose === 'dig') c.translate(0, Math.abs(swing) * 4);
  else c.translate(0, Math.sin(p.t * 3) * 1.5);

  if (p.pose === 'climb') {
    oval(c, -15, 34 + swing * 4, 9, 6, PINK_DARK);
    oval(c, 15, 34 - swing * 4, 9, 6, PINK_DARK);
    paw(c, -25, -16 + swing * 8, -0.4);
    paw(c, 25, -16 - swing * 8, 0.4);
    oval(c, 0, 4, 27, 33, FUR);
    // 核桃壳背篓
    if (p.cargo !== undefined) drawTreasure(c, p.cargo, 0, -10, 0.85);
    oval(c, 0, 12, 22, 21, '#A86E3C');
    oval(c, 0, 10, 17, 16, '#C68B52');
    line(c, [0, -4, 0, 26], '#8A5529', 3);
    line(c, [-10, 2, -7, 10, -11, 18], '#8A5529', 2.5);
    line(c, [10, 2, 7, 10, 11, 18], '#8A5529', 2.5);
    hat(c, -27, p.hat);
  } else {
    oval(c, -13, 36, 12, 6, PINK_DARK);
    oval(c, 13, 36, 12, 6, PINK_DARK);
    oval(c, 0, 4, 31, 35, FUR_DARK);
    oval(c, 0, 2, 30, 34, FUR);
    oval(c, 0, 16, 19, 19, BELLY);
    // 眯着的眼睛
    line(c, [-15, -8, -11, -11, -7, -8], '#221830', 3);
    line(c, [7, -8, 11, -11, 15, -8], '#221830', 3);
    oval(c, 0, 1, 11, 8, '#F7B4BF');
    oval(c, 0, -2, 7.5, 5.5, PINK);
    oval(c, -2, -4, 2.4, 1.6, '#FFE3E8');
    line(c, [-13, 2, -25, 0], '#B9AECb', 1.5);
    line(c, [-13, 5, -24, 8], '#B9AECb', 1.5);
    line(c, [13, 2, 25, 0], '#B9AECb', 1.5);
    line(c, [13, 5, 24, 8], '#B9AECb', 1.5);
    const reach = p.pose === 'dig' ? swing * 12 : 0;
    const base = p.pose === 'dig' ? 20 : 12;
    if (p.gold) {
      shovel(c, 27, base + reach);
    }
    paw(c, -27, base - reach, -0.5);
    paw(c, 27, base + reach, 0.5);
    hat(c, -26, p.hat);
  }
  c.restore();
}

function paw(c: Ctx, x: number, y: number, angle: number): void {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  for (const dx of [-6, 0, 6]) poly(c, [dx - 3, 6, dx + 3, 6, dx, 16], '#FFF1E0');
  oval(c, 0, 0, 11, 10, PINK);
  oval(c, 0, 2, 6, 5, '#F7B4BF');
  c.restore();
}

function hat(c: Ctx, y: number, color = '#B5763A'): void {
  oval(c, 0, y + 4, 24, 8, '#6E431F');
  c.save();
  c.beginPath();
  c.rect(-30, y - 30, 60, 33);
  c.clip();
  oval(c, 0, y + 3, 22, 20, color);
  for (let i = -2; i <= 2; i++) line(c, [i * 8, y, i * 4, y - 13], 'rgba(60,30,10,0.28)', 2);
  c.restore();
  line(c, [0, y - 16, 3, y - 24], '#6E431F', 5);
  oval(c, 0, y - 3, 10, 10, 'rgba(255,230,120,0.28)');
  oval(c, 0, y - 3, 5.5, 5.5, '#FFE887');
}

function shovel(c: Ctx, x: number, y: number): void {
  line(c, [x, y - 26, x, y + 12], '#8A5529', 5);
  poly(c, [x - 10, y + 10, x + 10, y + 10, x + 8, y + 26, x, y + 34, x - 8, y + 26], '#F6B73C');
  line(c, [x - 4, y + 14, x - 3, y + 24], '#FFE9A8', 3);
}
