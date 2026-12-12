/** 画布基础工具：暖红米白年味色板 + 微信全版本兼容的 2D API（不用 roundRect / ellipse / reset）。 */
export const PAL = {
  ink: '#3B2219',
  inkSoft: '#75584E',
  paper: '#FFF9EE',
  paperDeep: '#F2E3CB',
  wall: '#FFF3DF',
  wood: '#C78A52',
  woodDark: '#935F33',
  red: '#D64B38',
  redDark: '#A12E22',
  terracotta: '#D64B38',
  terracottaDark: '#A12E22',
  leaf: '#4A8E66',
  leafDark: '#2F6546',
  gold: '#F0B43C',
  goldDark: '#C4831D',
  plum: '#7A5BB5',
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
  if (kind === 'tangyuan') {
    oval(c, x, y, r * 0.88, r * 0.84, '#FFFDF9');
    c.beginPath();
    c.arc(x, y, r * 0.86, 0, Math.PI * 2);
    c.strokeStyle = PAL.ink;
    c.lineWidth = Math.max(1.5, r * 0.12);
    c.stroke();
    oval(c, x - r * 0.28, y - r * 0.25, r * 0.2, r * 0.14, 'rgba(255,255,255,0.85)');
    return;
  }

  if (kind === 'ingot') {
    poly(
      c,
      [x - r, y + r * 0.2, x - r * 0.65, y - r * 0.35, x + r * 0.65, y - r * 0.35, x + r, y + r * 0.2, x + r * 0.5, y + r * 0.55, x - r * 0.5, y + r * 0.55],
      '#F8CE5B',
      PAL.ink,
      Math.max(1.5, r * 0.12),
    );
    oval(c, x, y - r * 0.25, r * 0.45, r * 0.26, '#FFE694');
    return;
  }

  const body = kind === 'coin' ? '#FBE394' : doughTint;
  const edge = kind === 'coin' ? PAL.goldDark : rimColor;
  // 月牙胖肚
  oval(c, x, y + r * 0.12, r * 0.96, r * 0.56, body);
  c.beginPath();
  c.arc(x, y + r * 0.12, r * 0.84, Math.PI * 1.05, Math.PI * 1.95);
  c.strokeStyle = edge;
  c.lineWidth = Math.max(2, r * 0.24);
  c.lineCap = 'round';
  c.stroke();

  c.beginPath();
  c.arc(x, y + r * 0.12, r * 0.88, Math.PI * 1.02, Math.PI * 1.98);
  c.strokeStyle = PAL.ink;
  c.lineWidth = Math.max(1.5, r * 0.12);
  c.stroke();
  line(c, [x - r * 0.86, y + r * 0.2, x, y + r * 0.64, x + r * 0.86, y + r * 0.2], PAL.ink, Math.max(1.5, r * 0.12));

  if (kind === 'coin') {
    oval(c, x, y + r * 0.1, r * 0.34, r * 0.34, PAL.gold);
    text(c, '福', x, y + r * 0.12, { size: Math.max(10, Math.round(r * 0.52)), color: PAL.redDark, align: 'center' });
  }
}

export function hash(a: number, b: number): number {
  let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
