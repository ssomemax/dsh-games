import type { HeirloomIcon } from '../config/collection.ts';
import type { Ctx } from './draw.ts';
import { PAL, fillRound, line, oval, poly, strokeRound } from './draw.ts';

/** 30 件老物件的复古手绘小图标。严禁真实证件、钱币与票证图样。 */
export function drawHeirloomIcon(c: Ctx, icon: HeirloomIcon, x: number, y: number, scale = 1): void {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);

  switch (icon) {
    case 'cup':
      fillRound(c, { x: -16, y: -14, w: 30, h: 32 }, 6, '#F7F1E1');
      strokeRound(c, { x: -16, y: -14, w: 30, h: 32 }, 6, PAL.ink, 2.5);
      line(c, [14, -8, 22, -8, 22, 10, 14, 10], PAL.ink, 3);
      line(c, [-15, -13, 13, -13], '#D9483B', 4);
      oval(c, -2, 2, 7, 7, '#E04D42');
      oval(c, -2, 2, 2.5, 2.5, '#F3C74D');
      break;
    case 'spoon':
      line(c, [-16, 16, 6, -6], '#B7C2C9', 5);
      oval(c, 11, -11, 10, 7, '#CFD8DF', -0.7);
      break;
    case 'jar':
      fillRound(c, { x: -15, y: -10, w: 30, h: 28 }, 8, '#CBE2DC');
      strokeRound(c, { x: -15, y: -10, w: 30, h: 28 }, 8, PAL.ink, 2.2);
      fillRound(c, { x: -12, y: -18, w: 24, h: 8 }, 3, '#A65638');
      fillRound(c, { x: -10, y: 0, w: 20, h: 12 }, 4, '#E89B4D');
      break;
    case 'apron':
      poly(c, [-12, -16, 12, -16, 18, 18, -18, 18], '#E67A6B', PAL.ink, 2);
      fillRound(c, { x: -9, y: 2, w: 18, h: 11 }, 3, '#F9EFE2');
      oval(c, 0, -4, 3, 3, '#FFF');
      break;
    case 'scale':
      line(c, [-20, -6, 20, -10], '#8D5B34', 4);
      line(c, [-12, -8, -16, 12], PAL.ink, 2);
      line(c, [-12, -8, -8, 12], PAL.ink, 2);
      oval(c, -12, 13, 8, 3, '#D5A95A');
      fillRound(c, { x: 10, y: -4, w: 7, h: 12 }, 2, '#5C554E');
      break;
    case 'tape':
      fillRound(c, { x: -20, y: -13, w: 40, h: 26 }, 4, '#3D3532');
      fillRound(c, { x: -15, y: -8, w: 30, h: 11 }, 2, '#F0DFBA');
      oval(c, -8, -2, 4, 4, '#3D3532');
      oval(c, 8, -2, 4, 4, '#3D3532');
      break;
    case 'candy':
      poly(c, [-20, -8, -10, 0, -20, 8], '#F06A78');
      poly(c, [20, -8, 10, 0, 20, 8], '#F06A78');
      fillRound(c, { x: -11, y: -9, w: 22, h: 18 }, 6, '#F4C64E');
      strokeRound(c, { x: -11, y: -9, w: 22, h: 18 }, 6, '#D9483B', 2);
      break;
    case 'candle':
      fillRound(c, { x: -7, y: -8, w: 14, h: 26 }, 3, '#EFE2C2');
      strokeRound(c, { x: -7, y: -8, w: 14, h: 26 }, 3, PAL.ink, 2);
      oval(c, 0, -15, 4, 7, '#F5A623');
      oval(c, 0, -14, 2, 4, '#FFF2A6');
      break;
    case 'thermos':
      fillRound(c, { x: -11, y: -10, w: 22, h: 28 }, 5, '#D14B3C');
      strokeRound(c, { x: -11, y: -10, w: 22, h: 28 }, 5, PAL.ink, 2.2);
      fillRound(c, { x: -8, y: -18, w: 16, h: 8 }, 3, '#E8D9B8');
      line(c, [-10, 0, 10, 0], '#F4C64E', 3);
      break;
    case 'tin':
      fillRound(c, { x: -18, y: -12, w: 36, h: 24 }, 5, '#C95A49');
      strokeRound(c, { x: -18, y: -12, w: 36, h: 24 }, 5, PAL.ink, 2.2);
      fillRound(c, { x: -19, y: -14, w: 38, h: 7 }, 3, '#E2A84B');
      oval(c, 0, 2, 7, 5, '#F9EFE2');
      break;
    case 'marble':
      oval(c, -6, 2, 10, 10, '#4FA3B8');
      oval(c, 7, -4, 9, 9, '#6BBF73');
      oval(c, -8, -1, 3, 3, '#D8F6FA');
      oval(c, 5, -7, 3, 3, '#E2FCE5');
      break;
    case 'needle':
      line(c, [-16, 16, 16, -14], '#D9A962', 3.5);
      line(c, [-16, -14, 16, 16], '#D9A962', 3.5);
      oval(c, 0, 4, 11, 10, '#D95D4B');
      break;
    case 'button':
      oval(c, -7, -4, 9, 9, '#E2A84B');
      oval(c, 8, 5, 8, 8, '#5E9887');
      oval(c, -9, -4, 1.5, 1.5, PAL.ink);
      oval(c, -5, -4, 1.5, 1.5, PAL.ink);
      oval(c, 6, 5, 1.5, 1.5, PAL.ink);
      oval(c, 10, 5, 1.5, 1.5, PAL.ink);
      break;
    case 'fan':
      oval(c, 0, -3, 16, 15, '#E4BE7B');
      line(c, [0, 10, 0, 20], '#8D5B34', 4);
      line(c, [-10, -4, 0, 8, 10, -4], '#B57B3C', 2);
      break;
    case 'scarf':
      fillRound(c, { x: -16, y: -12, w: 32, h: 12 }, 5, '#C9443A');
      fillRound(c, { x: -12, y: -2, w: 12, h: 18 }, 4, '#D95348');
      fillRound(c, { x: 2, y: -2, w: 12, h: 16 }, 4, '#B5382F');
      break;
    case 'calendar':
      fillRound(c, { x: -16, y: -16, w: 32, h: 32 }, 4, '#FAF3E3');
      strokeRound(c, { x: -16, y: -16, w: 32, h: 32 }, 4, PAL.ink, 2);
      fillRound(c, { x: -16, y: -16, w: 32, h: 10 }, 3, '#D14B3C');
      fillRound(c, { x: -6, y: 0, w: 12, h: 10 }, 2, '#D14B3C');
      break;
    case 'alarm':
      oval(c, -12, -14, 6, 5, '#D4983B');
      oval(c, 12, -14, 6, 5, '#D4983B');
      oval(c, 0, 2, 15, 15, '#598D79');
      oval(c, 0, 2, 11, 11, '#FFF9EC');
      line(c, [0, 2, 0, -5], PAL.ink, 2.5);
      line(c, [0, 2, 6, 4], PAL.ink, 2.5);
      break;
    case 'award':
      fillRound(c, { x: -18, y: -13, w: 36, h: 26 }, 3, '#F8E7B9');
      strokeRound(c, { x: -18, y: -13, w: 36, h: 26 }, 3, '#C9443A', 3);
      oval(c, 0, -2, 6, 6, '#E2A84B');
      line(c, [-10, 7, 10, 7], PAL.inkSoft, 2.5);
      break;
    case 'radio':
      fillRound(c, { x: -18, y: -11, w: 36, h: 24 }, 5, '#5B7F8D');
      strokeRound(c, { x: -18, y: -11, w: 36, h: 24 }, 5, PAL.ink, 2);
      line(c, [10, -11, 18, -20], PAL.ink, 2.5);
      oval(c, -6, 1, 7, 7, '#F2E5C4');
      fillRound(c, { x: 4, y: -5, w: 10, h: 12 }, 2, '#3B2B23');
      break;
    case 'album':
      fillRound(c, { x: -17, y: -14, w: 34, h: 28 }, 4, '#A85746');
      strokeRound(c, { x: -17, y: -14, w: 34, h: 28 }, 4, PAL.ink, 2);
      fillRound(c, { x: -9, y: -7, w: 18, h: 14 }, 2, '#F7EFE0');
      oval(c, 0, 0, 4, 4, '#5C9076');
      break;
    case 'wrench':
      line(c, [-14, 14, 14, -14], '#98A4AE', 7);
      oval(c, 14, -14, 7, 7, '#98A4AE');
      oval(c, 16, -16, 3, 3, PAL.paper);
      break;
    case 'bell':
      oval(c, 0, 2, 15, 13, '#D7A548');
      strokeRound(c, { x: -15, y: -11, w: 30, h: 26 }, 13, PAL.ink, 2);
      fillRound(c, { x: 10, y: 6, w: 9, h: 5 }, 2, '#6E5A4F');
      break;
    case 'flashlight':
      fillRound(c, { x: -16, y: -5, w: 22, h: 10 }, 3, '#A6B2BA');
      poly(c, [6, -8, 16, -11, 16, 11, 6, 8], '#D95348', PAL.ink, 2);
      break;
    case 'pump':
      line(c, [-10, 15, 10, 15], PAL.ink, 4);
      line(c, [0, 15, 0, -12], '#C95A49', 6);
      line(c, [-9, -12, 9, -12], PAL.ink, 4);
      break;
    case 'plate':
      fillRound(c, { x: -20, y: -12, w: 40, h: 24 }, 4, '#3D6E96');
      strokeRound(c, { x: -20, y: -12, w: 40, h: 24 }, 4, '#FFF9EC', 2.5);
      line(c, [-10, 0, 10, 0], '#FFF9EC', 3);
      break;
    case 'lantern':
      oval(c, 0, 0, 14, 16, '#D94336');
      fillRound(c, { x: -8, y: -18, w: 16, h: 5 }, 2, '#E6B245');
      fillRound(c, { x: -8, y: 13, w: 16, h: 5 }, 2, '#E6B245');
      line(c, [0, 18, 0, 23], '#E6B245', 3);
      break;
    case 'abacus':
      strokeRound(c, { x: -18, y: -13, w: 36, h: 26 }, 3, '#7C4D2B', 4);
      line(c, [-16, -4, 16, -4], '#7C4D2B', 2);
      for (const bx of [-9, 0, 9]) {
        oval(c, bx, -8, 3, 3, '#D89E4A');
        oval(c, bx, 4, 3, 3, '#D89E4A');
      }
      break;
    case 'chess':
      oval(c, -6, -2, 11, 11, '#E8C58E');
      strokeRound(c, { x: -17, y: -13, w: 22, h: 22 }, 11, PAL.ink, 2);
      oval(c, 8, 4, 11, 11, '#E8C58E');
      oval(c, 8, 4, 6, 6, '#C9443A');
      break;
    case 'teapot':
      oval(c, 0, 3, 14, 11, '#8C523E');
      oval(c, 0, -8, 7, 3, '#6F3E2D');
      line(c, [-13, 0, -20, -6], '#8C523E', 4);
      line(c, [13, -2, 19, 4, 12, 8], '#8C523E', 3.5);
      break;
    case 'portrait':
      fillRound(c, { x: -18, y: -14, w: 36, h: 28 }, 4, '#F7EFE0');
      strokeRound(c, { x: -18, y: -14, w: 36, h: 28 }, 4, '#8D5B34', 3);
      oval(c, -7, -2, 4, 4, '#594A42');
      oval(c, 7, -2, 4, 4, '#594A42');
      oval(c, 0, 1, 3.5, 3.5, '#D96846');
      break;
  }

  c.restore();
}
