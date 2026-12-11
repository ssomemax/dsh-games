/** 画布小工具。只用微信各版本画布都支持的基础接口（不依赖 roundRect / ellipse）。 */
export const C = {
  ink: '#2E2138',
  inkSoft: '#6B5B70',
  paper: '#F7F3E6',
  paperDeep: '#E6DFCB',
  radish: '#E5466F',
  radishDark: '#B02A52',
  leaf: '#4C9A5F',
  leafDark: '#2F6E45',
  gold: '#F6B73C',
  goldDark: '#C9821B',
  violet: '#7765C4',
  violetDark: '#544596',
  mute: '#B7AFA6',
  muteDark: '#8E857C',
  white: '#FFFFFF',
} as const;

const FONT = '"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';
export interface Rect { x: number; y: number; w: number; h: number }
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

export function oval(c: Ctx, x: number, y: number, rx: number, ry: number, color: string, angle = 0): void {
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
  c.beginPath();
  c.moveTo(points[0]!, points[1]!);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i]!, points[i + 1]!);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.stroke();
}

export function poly(c: Ctx, points: readonly number[], color: string): void {
  c.beginPath();
  c.moveTo(points[0]!, points[1]!);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i]!, points[i + 1]!);
  c.closePath();
  c.fillStyle = color;
  c.fill();
}

export interface TextStyle {
  size: number;
  color?: string;
  align?: CanvasTextAlign;
  weight?: 'normal' | 'bold';
  outline?: string;
  /** 超宽时等比缩小，保证不溢出 */
  maxWidth?: number;
}

/** y 为文字垂直中心 */
export function text(c: Ctx, s: string, x: number, y: number, st: TextStyle): void {
  let size = st.size;
  const weight = st.weight ?? 'bold';
  c.font = `${weight} ${size}px ${FONT}`;
  if (st.maxWidth) {
    const w = c.measureText(s).width;
    if (w > st.maxWidth) {
      size = Math.floor((size * st.maxWidth) / w);
      c.font = `${weight} ${size}px ${FONT}`;
    }
  }
  c.textAlign = st.align ?? 'left';
  c.textBaseline = 'middle';
  if (st.outline) {
    c.strokeStyle = st.outline;
    c.lineWidth = Math.max(4, size * 0.2);
    c.lineJoin = 'round';
    c.strokeText(s, x, y);
  }
  c.fillStyle = st.color ?? C.ink;
  c.fillText(s, x, y);
}

export function textWidth(c: Ctx, s: string, size: number): number {
  c.font = `bold ${size}px ${FONT}`;
  return c.measureText(s).width;
}

/** 稳定的伪随机：同一格子每帧画出来都一样 */
export function hash(a: number, b: number): number {
  let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function mix(a: string, b: string, t: number): string {
  const p = (s: string, i: number): number => parseInt(s.slice(i, i + 2), 16);
  const ch = (i: number): number => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t);
  return `rgb(${ch(1)},${ch(3)},${ch(5)})`;
}

export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
