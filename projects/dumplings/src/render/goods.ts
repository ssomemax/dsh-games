import type { GoodsIconKind } from '../config/goods.ts';
import type { Ctx } from './draw.ts';
import { PAL, drawDumplingIcon, fillRound, line, oval, poly, strokeRound, text } from './draw.ts';

/** 绘制 21 件年货与小年隐藏年货的矢量小图标（无人民币、无真实商标）。 */
export function drawGoodsIcon(c: Ctx, kind: GoodsIconKind, x: number, y: number, scale = 1): void {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);

  switch (kind) {
    case 'garlic_jar':
      fillRound(c, { x: -14, y: -12, w: 28, h: 30 }, 6, '#DCEFE8');
      strokeRound(c, { x: -14, y: -12, w: 28, h: 30 }, 6, PAL.ink, 2);
      fillRound(c, { x: -10, y: -18, w: 20, h: 7 }, 3, PAL.red);
      oval(c, -5, 4, 4, 6, '#50A267');
      oval(c, 5, 6, 4, 6, '#50A267');
      oval(c, 0, -1, 4, 5, '#6EC17E');
      break;
    case 'bamboo_mat':
      oval(c, 0, 0, 21, 15, '#E2BA74');
      line(c, [-18, -5, 18, -5], '#B5843D', 2);
      line(c, [-20, 0, 20, 0], '#B5843D', 2);
      line(c, [-18, 5, 18, 5], '#B5843D', 2);
      drawDumplingIcon(c, -5, 0, 5, '#7FA96B', PAL.paper);
      drawDumplingIcon(c, 6, 2, 5, '#7FA96B', PAL.paper);
      break;
    case 'kitchen_god':
    case 'newyear_print':
      fillRound(c, { x: -15, y: -18, w: 30, h: 36 }, 4, '#FCE4AE');
      strokeRound(c, { x: -15, y: -18, w: 30, h: 36 }, 4, PAL.redDark, 2);
      fillRound(c, { x: -11, y: -14, w: 22, h: 28 }, 2, PAL.red);
      text(c, kind === 'kitchen_god' ? '灶' : '鱼', 0, 0, { size: 17, color: PAL.gold, align: 'center' });
      break;
    case 'paper_cut':
      oval(c, 0, 0, 18, 18, PAL.red);
      text(c, '春', 0, 1, { size: 19, color: PAL.paper, align: 'center' });
      break;
    case 'maltose':
      oval(c, 0, 2, 16, 13, '#F6E7C3');
      line(c, [-12, -4, 12, -4], '#DFBA75', 2);
      line(c, [-14, 2, 14, 2], '#DFBA75', 2);
      line(c, [-11, 8, 11, 8], '#DFBA75', 2);
      break;
    case 'pastry_box':
      fillRound(c, { x: -18, y: -12, w: 36, h: 24 }, 5, '#F5D692');
      strokeRound(c, { x: -18, y: -12, w: 36, h: 24 }, 5, PAL.ink, 2);
      line(c, [-18, 0, 18, 0], PAL.red, 3);
      line(c, [0, -12, 0, 12], PAL.red, 3);
      break;
    case 'couplet':
      fillRound(c, { x: -16, y: -16, w: 9, h: 32 }, 2, PAL.red);
      fillRound(c, { x: 7, y: -16, w: 9, h: 32 }, 2, PAL.red);
      fillRound(c, { x: -8, y: -18, w: 16, h: 8 }, 2, PAL.red);
      line(c, [-11, -10, -11, 10], PAL.ink, 2);
      line(c, [11, -10, 11, 10], PAL.ink, 2);
      break;
    case 'red_envelope':
      fillRound(c, { x: -13, y: -18, w: 26, h: 36 }, 4, PAL.red);
      strokeRound(c, { x: -13, y: -18, w: 26, h: 36 }, 4, PAL.gold, 2);
      oval(c, 0, -2, 7, 7, PAL.gold);
      text(c, '福', 0, -1, { size: 10, color: PAL.redDark, align: 'center' });
      break;
    case 'thermos':
      fillRound(c, { x: -10, y: -12, w: 20, h: 30 }, 4, PAL.red);
      fillRound(c, { x: -7, y: -19, w: 14, h: 8 }, 2, '#D7A366');
      oval(c, 0, 2, 5, 5, '#FCE2AE');
      break;
    case 'lantern':
      line(c, [0, -20, 0, -14], PAL.goldDark, 2);
      oval(c, 0, 0, 16, 14, PAL.red);
      fillRound(c, { x: -8, y: -15, w: 16, h: 4 }, 2, PAL.gold);
      fillRound(c, { x: -8, y: 11, w: 16, h: 4 }, 2, PAL.gold);
      line(c, [0, 15, 0, 22], PAL.gold, 3);
      break;
    case 'peanut_candy':
      fillRound(c, { x: -14, y: -12, w: 28, h: 26 }, 6, '#F2C97D');
      strokeRound(c, { x: -14, y: -12, w: 28, h: 26 }, 6, PAL.ink, 2);
      fillRound(c, { x: -11, y: -17, w: 22, h: 7 }, 3, PAL.red);
      oval(c, -4, 2, 4, 3, '#A96B3D');
      oval(c, 5, 4, 4, 3, '#A96B3D');
      break;
    case 'folding_stool':
      fillRound(c, { x: -16, y: -10, w: 32, h: 8 }, 3, PAL.red);
      line(c, [-12, -2, 12, 16], '#6D7682', 3);
      line(c, [12, -2, -12, 16], '#6D7682', 3);
      break;
    case 'apron':
      poly(c, [-10, -15, 10, -15, 14, 16, -14, 16], PAL.red, PAL.ink, 1.8);
      oval(c, -4, 0, 2.5, 2.5, PAL.paper);
      oval(c, 5, 6, 2.5, 2.5, PAL.gold);
      break;
    case 'tea_tin':
      fillRound(c, { x: -12, y: -14, w: 24, h: 30 }, 4, '#3F835C');
      fillRound(c, { x: -10, y: -18, w: 20, h: 6 }, 2, PAL.gold);
      text(c, '茶', 0, 2, { size: 14, color: PAL.paper, align: 'center' });
      break;
    case 'calendar':
      fillRound(c, { x: -14, y: -16, w: 28, h: 32 }, 3, PAL.paper);
      fillRound(c, { x: -14, y: -16, w: 28, h: 10 }, 3, PAL.red);
      text(c, '廿九', 0, 5, { size: 13, color: PAL.redDark, align: 'center' });
      break;
    case 'gong':
      oval(c, 0, 0, 17, 17, PAL.gold, 0);
      oval(c, 0, 0, 6, 6, PAL.goldDark);
      break;
    case 'banner':
      fillRound(c, { x: -20, y: -9, w: 40, h: 18 }, 3, PAL.red);
      text(c, '一亿', 0, 0, { size: 13, color: PAL.gold, align: 'center' });
      break;
    case 'cold_box':
      fillRound(c, { x: -17, y: -12, w: 34, h: 24 }, 4, '#DDF0EE');
      strokeRound(c, { x: -17, y: -12, w: 34, h: 24 }, 4, '#4B7894', 2);
      line(c, [-8, 0, 8, 0], '#4B7894', 2);
      line(c, [0, -8, 0, 8], '#4B7894', 2);
      break;
    case 'firecracker_dummy':
      fillRound(c, { x: -10, y: -14, w: 8, h: 10 }, 2, PAL.red);
      fillRound(c, { x: 2, y: -6, w: 8, h: 10 }, 2, PAL.red);
      fillRound(c, { x: -10, y: 4, w: 8, h: 10 }, 2, PAL.red);
      line(c, [0, -18, 0, 16], PAL.gold, 2);
      break;
    case 'family_badge':
      oval(c, 0, 0, 17, 17, PAL.gold);
      drawDumplingIcon(c, 0, 0, 10, PAL.red, PAL.paper);
      break;
    case 'sweep_broom':
      line(c, [-10, -16, 6, 6], '#A26A39', 3.5);
      poly(c, [1, 2, 16, 10, 8, 18, -4, 8], '#E2B459', PAL.ink, 1.5);
      break;
  }

  c.restore();
}
