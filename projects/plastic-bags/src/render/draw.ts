/** 画布基础工具：只用微信全版本支持的 Canvas 2D API（不用 roundRect / ellipse / reset）。 */
export const PAL = {
  ink: '#3B2B23',
  inkSoft: '#735E52',
  paper: '#FFF9EC',
  paperDeep: '#EFE3CA',
  wall: '#F6EED9',
  wood: '#C9935B',
  woodDark: '#9A6939',
  terracotta: '#D96846',
  terracottaDark: '#A8482C',
  leaf: '#4E946C',
  leafDark: '#326B4A',
  gold: '#F0B43C',
  goldDark: '#C4831D',
  plum: '#7A63B8',
  plumDark: '#574391',
  mute: '#C6BAA8',
  muteDark: '#998C7A',
  white: '#FFFFFF',
  sky: '#DDF0EE',
} as const;

const FONT = '"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type Ctx = CanvasRenderingContext2D;

export function roundRect(c: Ctx, r: Rect, radius: number): void {
  const k = Math.min(radius, r.w / 2, r.h / 2);
  c.beginPath();
  c.moveTo(r.x + k, r.y);
  c.arcTo(r.x + r.w, r.y, r.x + r.w, r.y + r.h, k);
  c.arcTo(r.x + r.w, r.y + r.h, r.x, r.y + r.h, k);
  c.arcTo(r.x, r.y + r.h, r.x, r.y, k);
  c.arcTo(r.x, r.y, r.x + r.w, r.y, k);
  c.closePath();
}

export function fillRound(c: Ctx, r: Rect, radius: number, color: string): void {
  if (r.w <= 0 || r.h <= 0) return;
  roundRect(c, r, radius);
  c.fillStyle = color;
  c.fill();
}

export function strokeRound(c: Ctx, r: Rect, radius: number, color: string, width: number): void {
  if (r.w <= 0 || r.h <= 0) return;
  roundRect(c, r, radius);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

export function oval(
  c: Ctx,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: string,
  angle = 0,
): void {
  if (rx <= 0 || ry <= 0) return;
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(rx, ry);
  c.beginPath();
  c.arc(0, 0, 1, 0, Math.PI * 2);
  c.restore();
  c.fillStyle = color;
  c.fill();
}

export function line(c: Ctx, points: readonly number[], color: string, width: number): void {
  if (points.length < 4) return;
  c.beginPath();
  c.moveTo(points[0]!, points[1]!);
  for (let i = 2; i < points.length; i += 2) {
    c.lineTo(points[i]!, points[i + 1]!);
  }
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.stroke();
}

export function poly(c: Ctx, points: readonly number[], color: string, stroke?: string, lineWidth = 2): void {
  if (points.length < 6) return;
  c.beginPath();
  c.moveTo(points[0]!, points[1]!);
  for (let i = 2; i < points.length; i += 2) {
    c.lineTo(points[i]!, points[i + 1]!);
  }
  c.closePath();
  c.fillStyle = color;
  c.fill();
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lineWidth;
    c.lineJoin = 'round';
    c.stroke();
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
    c.strokeText(s, x, y);
  }
  c.fillStyle = st.color ?? PAL.ink;
  c.fillText(s, x, y);
}

export function textWidth(c: Ctx, s: string, size: number, weight: 'normal' | 'bold' = 'bold'): number {
  c.font = `${weight} ${size}px ${FONT}`;
  return c.measureText(s).width;
}

export function hash(a: number, b: number): number {
  let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function mix(a: string, b: string, t: number): string {
  const k = clamp01(t);
  const p = (s: string, i: number): number => parseInt(s.slice(i, i + 2), 16);
  const ch = (i: number): number => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k);
  return `rgb(${ch(1)},${ch(3)},${ch(5)})`;
}

export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
