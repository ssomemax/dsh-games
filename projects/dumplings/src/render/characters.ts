import type { HelperId } from '../config/balance.ts';
import type { Ctx } from './draw.ts';
import { PAL, fillRound, line, oval, poly, strokeRound, text } from './draw.ts';

export interface CharacterPose {
  t: number;
  scale?: number;
  graduated?: boolean;
  resting?: boolean;
}

/** 6 位帮手 Q 版立绘（奶奶/爸爸/小姑/张叔一家/小区志愿队/食堂大师傅），支持包/歇/出师三态。 */
export function drawHelper(
  c: Ctx,
  id: HelperId,
  x: number,
  y: number,
  pose: CharacterPose,
): void {
  const s = pose.scale ?? 1;
  const speed = pose.resting ? 1.5 : 5.5;
  const bob = Math.sin(pose.t * speed) * (pose.resting ? 1.2 : 3.2);
  const armWave = pose.resting ? 0.1 : Math.sin(pose.t * speed * 1.6) * 0.45;

  c.save();
  c.translate(x, y);
  c.scale(s, s);

  oval(c, 0, 26, 22, 7, 'rgba(59,34,25,0.18)');
  c.translate(0, bob);

  const outfit: Record<HelperId, string> = {
    grandma: '#D64B38',
    dad: '#4F778D',
    aunt: '#7C5BB2',
    zhang: '#D44234',
    volunteers: '#C8322D',
    chef: '#F8F7F2',
  };
  const shirt = outfit[id];

  // 身体与双臂
  fillRound(c, { x: -16, y: -4, w: 32, h: 28 }, 12, shirt);
  strokeRound(c, { x: -16, y: -4, w: 32, h: 28 }, 12, PAL.ink, 2.2);

  // 奶奶碎花围裙 + 袖套
  if (id === 'grandma') {
    fillRound(c, { x: -12, y: 2, w: 24, h: 22 }, 7, '#FBE9D4');
    oval(c, -4, 11, 2.5, 2.5, PAL.red);
    oval(c, 5, 16, 2.5, 2.5, PAL.goldDark);
    oval(c, -16, 8, 5, 6, '#3D6285');
    oval(c, 16, 8, 5, 6, '#3D6285');
  }

  // 志愿队红马甲 V 领
  if (id === 'volunteers') {
    poly(c, [-8, -4, 8, -4, 0, 12], PAL.paper);
    text(c, '志愿', 0, 18, { size: 8, color: PAL.gold, align: 'center' });
  }

  // 大师傅围裙扣子
  if (id === 'chef') {
    oval(c, -4, 6, 2, 2, PAL.ink);
    oval(c, -4, 14, 2, 2, PAL.ink);
  }

  // 摆动双手
  c.save();
  c.translate(-17, 6);
  c.rotate(-0.4 + armWave);
  oval(c, 0, 4, 4.5, 4.5, '#FCD7B6');
  c.restore();

  c.save();
  c.translate(17, 6);
  c.rotate(0.4 - armWave);
  oval(c, 0, 4, 4.5, 4.5, '#FCD7B6');
  // 爸爸拿擀面杖，小姑拿手机
  if (id === 'dad') {
    fillRound(c, { x: -3, y: -12, w: 6, h: 20 }, 3, PAL.wood);
  } else if (id === 'aunt') {
    fillRound(c, { x: -4, y: -8, w: 8, h: 13 }, 2, '#343640');
    fillRound(c, { x: -2.5, y: -6, w: 5, h: 9 }, 1, '#98D5F5');
  }
  c.restore();

  // 大头
  oval(c, 0, -21, 18, 17, '#FCD7B6');
  c.beginPath();
  c.arc(0, -21, 17.5, 0, Math.PI * 2);
  c.strokeStyle = PAL.ink;
  c.lineWidth = 2.2;
  c.stroke();

  drawHairAndHat(c, id);

  // 眼睛（歇息时眯眼）
  if (pose.resting) {
    line(c, [-8, -21, -4, -21], PAL.ink, 2);
    line(c, [4, -21, 8, -21], PAL.ink, 2);
  } else {
    oval(c, -6, -21, 2.2, 2.6, PAL.ink);
    oval(c, 6, -21, 2.2, 2.6, PAL.ink);
  }
  if (id === 'dad' || id === 'grandma') {
    c.strokeStyle = id === 'dad' ? PAL.ink : PAL.goldDark;
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(-6, -21, 4.5, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(6, -21, 4.5, 0, Math.PI * 2);
    c.stroke();
    line(c, [-1.5, -21, 1.5, -21], PAL.ink, 1.5);
  }
  line(c, [-3, -14, 0, -12, 3, -14], PAL.redDark, 1.8);

  if (pose.graduated) {
    // 出师金星徽章
    oval(c, 15, -36, 7.5, 7.5, PAL.gold);
    text(c, '★', 15, -35.5, { size: 11, color: PAL.redDark, align: 'center' });
  }

  c.restore();
}

function drawHairAndHat(c: Ctx, id: HelperId): void {
  switch (id) {
    case 'grandma':
      oval(c, 0, -34, 10, 8, '#D7D2CB');
      oval(c, 0, -31, 17, 7, '#D7D2CB');
      break;
    case 'dad':
      oval(c, 0, -32, 16, 7, '#3D2A22');
      break;
    case 'aunt':
      oval(c, 0, -31, 17, 8, '#4E342A');
      oval(c, -15, -21, 5, 9, '#4E342A');
      oval(c, 15, -21, 5, 9, '#4E342A');
      break;
    case 'zhang':
      oval(c, 0, -32, 16, 6, '#3B2B23');
      poly(c, [-10, -4, 10, -4, 0, 2], '#F9D64A');
      break;
    case 'volunteers':
      oval(c, 0, -32, 17, 7, '#3D2B22');
      fillRound(c, { x: -14, y: -38, w: 28, h: 8 }, 4, '#C8322D');
      break;
    case 'chef':
      fillRound(c, { x: -13, y: -48, w: 26, h: 17 }, 7, '#FFFFFF');
      strokeRound(c, { x: -13, y: -48, w: 26, h: 17 }, 7, PAL.ink, 2);
      oval(c, 0, -48, 14, 6, '#FFFFFF');
      break;
  }
}

/** 窗外春运行人或来串门的好友小人。 */
export function drawVisitorSprite(
  c: Ctx,
  x: number,
  y: number,
  color: string,
  withLuggage: boolean,
  label?: string,
  greeting?: string,
): void {
  c.save();
  c.translate(x, y);
  fillRound(c, { x: -9, y: -6, w: 18, h: 18 }, 6, color);
  oval(c, 0, -14, 9, 9, '#FCD7B6');
  oval(c, 0, -19, 8.5, 4, PAL.ink);
  if (withLuggage) {
    fillRound(c, { x: 10, y: -4, w: 10, h: 14 }, 2, PAL.goldDark);
    line(c, [15, -4, 15, -11], PAL.ink, 2);
  }
  if (label) {
    text(c, label, 0, 19, { size: 14, color: PAL.ink, align: 'center', outline: PAL.paper });
  }
  if (greeting) {
    fillRound(c, { x: -42, y: -44, w: 84, h: 20 }, 10, PAL.paper);
    strokeRound(c, { x: -42, y: -44, w: 84, h: 20 }, 10, PAL.red, 1.5);
    text(c, greeting, 0, -34, { size: 12, color: PAL.redDark, align: 'center', maxWidth: 76 });
  }
  c.restore();
}
