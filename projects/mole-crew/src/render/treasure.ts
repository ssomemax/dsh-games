import type { Ctx } from './draw.ts';
import { line, oval, poly } from './draw.ts';

/** 画一件宝物，原点在中心，基准大小约 44×44。kind 对应 TREASURES 的下标。 */
export function drawTreasure(c: Ctx, kind: number, x: number, y: number, scale = 1): void {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  PAINTERS[kind]!(c);
  c.restore();
}

const PAINTERS: ((c: Ctx) => void)[] = [
  // 南瓜籽
  (c) => {
    c.rotate(0.5);
    c.beginPath();
    c.moveTo(0, -20);
    c.bezierCurveTo(18, -6, 15, 18, 0, 19);
    c.bezierCurveTo(-15, 18, -18, -6, 0, -20);
    c.fillStyle = '#F3E3B5';
    c.fill();
    c.strokeStyle = '#C9A860';
    c.lineWidth = 3;
    c.stroke();
    line(c, [0, -10, 0, 9], '#DCC384', 2.5);
  },
  // 旧瓶盖
  (c) => {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      oval(c, Math.cos(a) * 18, Math.sin(a) * 18, 4.5, 4.5, '#A9432F');
    }
    oval(c, 0, 0, 18, 18, '#CF5A3E');
    oval(c, 0, 0, 12, 12, '#F2C9A0');
    poly(c, [0, -8, 7, 0, 0, 8, -7, 0], '#CF5A3E');
    oval(c, 9, 10, 4, 3, '#8C5A3A');
  },
  // 胖萝卜根
  (c) => {
    line(c, [0, -12, -9, -22], '#4C9A5F', 5);
    line(c, [0, -12, 1, -24], '#63B877', 5);
    line(c, [0, -12, 10, -20], '#4C9A5F', 5);
    c.beginPath();
    c.moveTo(0, -14);
    c.bezierCurveTo(22, -14, 18, 8, 2, 22);
    c.bezierCurveTo(-18, 10, -22, -14, 0, -14);
    c.fillStyle = '#E5466F';
    c.fill();
    c.beginPath();
    c.moveTo(-11, 6);
    c.bezierCurveTo(-4, 10, 5, 10, 11, 6);
    c.bezierCurveTo(8, 14, 5, 18, 2, 22);
    c.bezierCurveTo(-4, 18, -9, 13, -11, 6);
    c.fillStyle = '#FBE4EA';
    c.fill();
    oval(c, -7, -5, 3, 5, 'rgba(255,255,255,0.5)', 0.4);
  },
  // 玻璃弹珠
  (c) => {
    oval(c, 0, 0, 19, 19, '#4FB3C9');
    c.save();
    c.beginPath();
    c.arc(0, 0, 19, 0, Math.PI * 2);
    c.clip();
    c.beginPath();
    c.moveTo(-20, 8);
    c.bezierCurveTo(-6, -14, 6, 18, 20, -8);
    c.strokeStyle = '#F6B73C';
    c.lineWidth = 8;
    c.stroke();
    c.restore();
    oval(c, -7, -8, 5, 4, 'rgba(255,255,255,0.85)', -0.6);
  },
  // 哑铃铛
  (c) => {
    c.beginPath();
    c.moveTo(-19, 12);
    c.bezierCurveTo(-12, 6, -14, -16, 0, -17);
    c.bezierCurveTo(14, -16, 12, 6, 19, 12);
    c.closePath();
    c.fillStyle = '#6FA08C';
    c.fill();
    line(c, [-19, 13, 19, 13], '#4D7A69', 6);
    oval(c, 0, -19, 5, 5, '#4D7A69');
    line(c, [-6, -8, -9, 5], '#A9D0BE', 4);
    line(c, [5, -4, 9, 2, 5, 7], '#4D7A69', 2);
  },
  // 露水晶
  (c) => {
    poly(c, [-18, 18, -22, 0, -13, -10, -5, 18], '#5E8BE0');
    poly(c, [18, 18, 22, 4, 14, -5, 5, 18], '#4A72C4');
    poly(c, [-9, 20, -10, -12, 0, -24, 10, -12, 9, 20], '#8DB8FF');
    poly(c, [0, -24, 10, -12, 9, 20, 1, 20], '#6C9AF0');
    line(c, [-5, -9, -5, 8], '#E4F0FF', 3);
  },
  // 卷卷化石
  (c) => {
    oval(c, 0, 0, 22, 20, '#9C8B78');
    c.beginPath();
    for (let i = 0; i <= 60; i++) {
      const a = i * 0.21;
      const r = 17 - i * 0.26;
      const px = Math.cos(a) * r, py = Math.sin(a) * r * 0.92;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.strokeStyle = '#EFE2C6';
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.stroke();
  },
  // 萤火灯笼
  (c) => {
    oval(c, 0, 2, 25, 25, 'rgba(200,255,120,0.22)');
    line(c, [-8, -18, 0, -24, 8, -18], '#E9C46A', 3.5);
    oval(c, 0, 3, 16, 18, '#D6F36B');
    oval(c, 0, 5, 9, 11, '#FBFFD2');
    line(c, [-15, 3, -9, -13], '#7D6230', 2.5);
    line(c, [15, 3, 9, -13], '#7D6230', 2.5);
    line(c, [0, -14, 0, 20], 'rgba(125,98,48,0.55)', 2);
    line(c, [-10, -15, 10, -15], '#7D6230', 6);
    line(c, [-9, 20, 9, 20], '#7D6230', 6);
  },
];
