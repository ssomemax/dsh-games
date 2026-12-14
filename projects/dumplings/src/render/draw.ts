import { LINE, PX, drawSpriteMid, scanPoly, shade, snap, sprite } from './pixel.ts';
/** 画布基础工具：暖调像素年味色板 + 微信全版本兼容的 2D API（不用 roundRect / ellipse / reset）。 */
export const PAL = {
  ink: LINE,
  inkSoft: '#74432E',
  paper: '#FFF1C7',
  paperDeep: '#F8DFA6',
  wall: '#AD6036',
  wood: '#DA8840',
  woodDark: '#843D26',
  red: '#CB3827',
  redDark: '#922633',
  terracotta: '#CB3827',
  terracottaDark: '#922633',
  leaf: '#377557',
  leafDark: '#20524A',
  gold: '#FFBD37',
  goldDark: '#AC511D',
  plum: '#794F93',
  plumDark: '#553B8B',
  mute: '#CBBCA8',
  muteDark: '#968674',
  white: '#FFFFFF',
  sky: '#DFEEF0',
} as const;

const FONT = '"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type Ctx = CanvasRenderingContext2D;

// 同色扫描线合在一条路径里，避免非整数 DPR 下出现横缝。
function stepped(c: Ctx, r: Rect, radius: number, color: string, border = 0): void {
  if (r.w <= 0 || r.h <= 0) return;
  const x = snap(r.x), y = snap(r.y);
  const w = Math.max(PX, snap(r.w)), h = Math.max(PX, snap(r.h));
  const k = Math.min(3, Math.floor(radius / 5), Math.floor(Math.min(w,h) / (2 * PX)));
  const b = border ? Math.max(PX, snap(border)) : 0;
  c.beginPath();
  const row = (offset: number, inset: number, height: number) => {
    const len = w - inset * 2;
    if (b && offset >= b && offset + height <= h - b && len > 2*b) {
      c.rect(x + inset, y + offset, b, height);
      c.rect(x + w - inset - b, y + offset, b, height);
    } else c.rect(x + inset, y + offset, len, height);
  };
  const end = Math.min(Math.max(k * PX, b), Math.floor(h / (2*PX))*PX);
  for (let i = 0; i < end; i += PX) {
    const inset = Math.max(0, k * PX - i);
    row(i, inset, PX);
    row(h - i - PX, inset, PX);
  }
  if (h > end*2) row(end, 0, h - end*2);
  c.fillStyle = color;
  c.fill();
}

export function fillRound(c: Ctx, r: Rect, radius: number, color: string): void {
  stepped(c, r, radius, color);
}

export function strokeRound(c: Ctx, r: Rect, radius: number, color: string, width: number): void {
  stepped(c, r, radius, color, width);
}

export function oval(c: Ctx, x: number, y: number, rx: number, ry: number, color: string, angle = 0): void {
  if (rx <= 0 || ry <= 0) return;
  const a = Math.sin(angle), b = Math.cos(angle);
  const height = Math.hypot(rx*a, ry*b);
  const slope = a*b*(rx*rx - ry*ry)/(height*height);
  c.beginPath();
  for (let j = 0; j < height; j += PX) {
    const span = rx*ry / height * Math.sqrt(1 - (j/height)**2);
    for (const dy of j ? [-j, j] : [0]) {
      c.rect(snap(x + dy*slope - span), snap(y) + dy, Math.max(PX, snap(span*2)), PX);
    }
  }
  c.fillStyle = color;
  c.fill();
}

export function line(c: Ctx, points: readonly number[], color: string, width: number): void {
  const d = Math.max(PX, snap(width));
  c.fillStyle = color;
  for (let i = 2; i < points.length; i += 2) {
    const x = points[i-2]!, y = points[i-1]!;
    const dx = points[i]! - x, dy = points[i+1]! - y;
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/PX));
    for (let j = 0; j <= n; j++) c.fillRect(snap(x + dx*j/n - d/2), snap(y + dy*j/n - d/2), d, d);
  }
}

export function poly(c: Ctx, points: readonly number[], color: string, stroke?: string, lineWidth = 2): void {
  if (points.length < 6) return;
  c.beginPath();
  scanPoly(points.map(v => v/PX), (x,y,w) => c.rect(x*PX,y*PX,w*PX,PX));
  c.fillStyle = color;
  c.fill();
  if (stroke) line(c, [...points, ...points.slice(0,2)], stroke, lineWidth);
}

export function woodFrame(c: Ctx, r: Rect): void {
  fillRound(c, r, 16, PAL.wood);
  strokeRound(c, r, 16, LINE, 3);
  const paper = { x:r.x+9, y:r.y+9, w:r.w-18, h:r.h-18 };
  fillRound(c, paper, 9, PAL.paper);
  strokeRound(c, paper, 9, PAL.woodDark, 3);
  fillRound(c, {x:r.x+12,y:r.y+3,w:r.w-24,h:3},0,'#FFCE77');
  for (const x of [r.x+5,r.x+r.w-8]) for (const y of [r.y+12,r.y+r.h-15]) {
    fillRound(c,{x,y,w:3,h:3},0,PAL.gold);
  }
}

export interface TextStyle {
  size: number;
  color?: string;
  align?: CanvasTextAlign;
  weight?: 'normal' | 'bold';
  outline?: string;
  maxWidth?: number;
}

export function text(c: Ctx, s: string, x: number, y: number, st: TextStyle): void {
  let size = st.size;
  const weight = st.weight ?? 'bold';
  c.font = `${weight} ${size}px ${FONT}`;
  if (st.maxWidth) {
    const w = c.measureText(s).width;
    if (w > st.maxWidth && w > 0) {
      size = Math.max(12, Math.floor((size * st.maxWidth) / w));
      c.font = `${weight} ${size}px ${FONT}`;
    }
  }
  c.textAlign = st.align ?? 'left';
  c.textBaseline = 'middle';
  if (st.outline) {
    c.strokeStyle = st.outline;
    c.lineWidth = Math.max(4, size * 0.18);
    c.lineJoin = 'round';
    if (st.maxWidth) c.strokeText(s, x, y, st.maxWidth);
    else c.strokeText(s, x, y);
  }
  c.fillStyle = st.color ?? PAL.ink;
  if (st.maxWidth) c.fillText(s, x, y, st.maxWidth);
  else c.fillText(s, x, y);
}

export function textWidth(c: Ctx, s: string, size: number, weight: 'normal' | 'bold' = 'bold'): number {
  c.font = `${weight} ${size}px ${FONT}`;
  return c.measureText(s).width;
}

/** 按宽度逐字折行；标点不落行首，连同前一个字一起移到下一行。 */
export function wrapLines(str: string, maxWidth: number, measure: (s: string) => number): string[] {
  const lines: string[] = [];
  let cur = '';
  for (const ch of str) {
    if (cur && measure(cur + ch) > maxWidth) {
      let cut = cur.length;
      if (/[，。！？、；：”’」）…]/.test(ch)) {
        do cut--; while (cut > 0 && /[，。！？、；：”’」）…]/.test(cur[cut]!));
        if (cut <= 0) cut = cur.length;
      }
      lines.push(cur.slice(0, cut));
      cur = cur.slice(cut) + ch;
    } else {
      cur += ch;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/** 通用 Q 版小饺子图标绘制（支持馅料色与元宝/铜钱样式）。 */
export function drawDumplingIcon(
  c: Ctx,
  x: number,
  y: number,
  r: number,
  rimColor: string,
  doughTint: string,
  kind: 'normal' | 'ingot' | 'coin' | 'tangyuan' = 'normal',
): void {
  const s = sprite('food'+kind+rimColor+doughTint, 25, 19, p => {
    if (kind === 'tangyuan') {
      p.disc(12,9,8,8,'#CEAAC0');
      p.disc(12,8,8,7,'#FFEFDC');
      p.disc(10,6,5,4,PAL.white);
      p.rect(14,12,3,1,'#FFCEAC');
    } else if (kind === 'ingot') {
      p.poly([1,5,12,9,24,5,19,16,6,16], '#D36620');
      p.disc(12,7,6,5,PAL.gold);
      p.disc(11,5,4,2,'#FFF487');
      p.poly([1,5,12,9,24,5,19,13,6,13],PAL.gold);
      p.line(2,5,12,9,'#FFF594');
      p.line(12,9,22,5,'#FFF594');
    } else {
      const rim = kind === 'coin' ? PAL.gold : rimColor;
      const dark = shade(rim,-0.31);
      p.disc(12,11,11,5,dark);
      for (let i=-3;i<=3;i++) {
        const x=12+i*3, y=4+Math.round(i*i*0.66);
        p.disc(x,y,2,2,rim);
        p.line(x-1,y-1,x,y+2,dark);
        p.set(x+1,y-1,PAL.white);
      }
      p.disc(12,11,9,4,shade(doughTint,-0.15));
      p.disc(12,10,8,4,doughTint);
      p.rect(9,14,7,1,rim);
      if (kind === 'coin') {
        p.disc(12,10,5,5,PAL.redDark);
        p.disc(12,10,4,4,PAL.gold);
      }
    }
    p.outline();
  });
  drawSpriteMid(c,s,x,y,r/12);
  if (kind === 'coin' && r >= 15) text(c,'福',x,y+r/12,{size:r*0.6,color:PAL.redDark,align:'center'});
}

export function hash(a: number, b: number): number {
  let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
