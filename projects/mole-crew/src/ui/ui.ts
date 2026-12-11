/** 立即模式界面：每帧重画并登记可点区域，弹窗用 layer() 盖住下面的点击。 */
import type { Ctx, Rect } from '../render/draw.ts';
import { C, clamp01, fillRound, oval, poly, text, textWidth } from '../render/draw.ts';

export type Tone = 'primary' | 'ad' | 'leaf' | 'plain' | 'off';

const TONES: Record<Tone, { face: string; edge: string; ink: string }> = {
  primary: { face: C.gold, edge: C.goldDark, ink: C.ink },
  ad: { face: C.violet, edge: C.violetDark, ink: C.white },
  leaf: { face: C.leaf, edge: C.leafDark, ink: C.white },
  plain: { face: '#EFE7D2', edge: '#CFC3A6', ink: C.ink },
  off: { face: C.mute, edge: C.muteDark, ink: C.ink },
};

interface Hit { id: string; rect: Rect; fn: () => void }

export class Ui {
  c: Ctx;
  width = 750;
  height = 1334;
  /** 胶囊按钮上沿 / 下沿、底部安全区，设计坐标 */
  menuTop = 48;
  top = 120;
  bottom = 1334;
  private hits: Hit[] = [];
  private pressed = new Map<number, string>();
  constructor(c: Ctx) { this.c = c; }

  begin(): void { this.hits = []; }
  layer(): void { this.hits = []; }

  hit(id: string, rect: Rect, fn: () => void): void { this.hits.push({ id, rect, fn }); }

  /** 返回 true 表示按在了控件上 */
  down(pointer: number, x: number, y: number): boolean {
    const h = this.find(x, y);
    if (!h) return false;
    this.pressed.set(pointer, h.id);
    return true;
  }

  up(pointer: number, x: number, y: number): void {
    const id = this.pressed.get(pointer);
    this.pressed.delete(pointer);
    const h = this.find(x, y);
    if (id !== undefined && h?.id === id) h.fn();
  }

  cancel(pointer: number): void { this.pressed.delete(pointer); }

  isDown(id: string): boolean {
    for (const v of this.pressed.values()) if (v === id) return true;
    return false;
  }

  private find(x: number, y: number): Hit | undefined {
    for (let i = this.hits.length - 1; i >= 0; i--) {
      const { rect: r } = this.hits[i]!;
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return this.hits[i];
    }
    return undefined;
  }

  button(id: string, r: Rect, label: string, tone: Tone, fn: () => void, opt: { sub?: string; size?: number } = {}): void {
    const c = this.c;
    const t = TONES[tone];
    const face = { ...r, y: r.y + (this.isDown(id) ? 6 : 0), h: r.h - 8 };
    fillRound(c, { ...r, y: r.y + 4, h: r.h - 4 }, 24, t.edge);
    fillRound(c, face, 24, t.face);
    const cx = r.x + r.w / 2;
    const cy = face.y + face.h / 2;
    const size = opt.size ?? 32;
    const icon = tone === 'ad' ? size * 1.5 : 0;
    const max = r.w - 36 - icon;
    const ly = opt.sub ? cy - size * 0.42 : cy;
    const w = Math.min(max, textWidth(c, label, size));
    if (icon) this.adIcon(cx - w / 2 - icon / 2 + 4, ly, size);
    text(c, label, cx + icon / 2, ly, { size, color: t.ink, align: 'center', maxWidth: max });
    if (opt.sub) text(c, opt.sub, cx, cy + size * 0.68, { size: 22, color: t.ink, align: 'center', weight: 'normal', maxWidth: r.w - 28 });
    this.hit(id, r, fn);
  }

  /** 看视频标记：统一的小屏幕图标 */
  adIcon(x: number, y: number, size: number): void {
    const w = size * 1.1, h = size * 0.82;
    fillRound(this.c, { x: x - w / 2, y: y - h / 2, w, h }, 6, C.white);
    poly(this.c, [x - h * 0.2, y - h * 0.28, x - h * 0.2, y + h * 0.28, x + h * 0.32, y], C.violet);
  }

  bar(r: Rect, value: number, color: string, back = 'rgba(30,18,40,0.55)'): void {
    fillRound(this.c, r, r.h / 2, back);
    const w = (r.w - 8) * clamp01(value);
    if (w > 2) fillRound(this.c, { x: r.x + 4, y: r.y + 4, w, h: r.h - 8 }, (r.h - 8) / 2, color);
  }

  coin(x: number, y: number, r: number): void {
    const c = this.c;
    oval(c, x, y, r, r, C.goldDark);
    oval(c, x, y - r * 0.08, r * 0.88, r * 0.88, C.gold);
    // 币面是一颗小萝卜
    c.beginPath();
    c.moveTo(x, y - r * 0.3);
    c.bezierCurveTo(x + r * 0.62, y - r * 0.3, x + r * 0.4, y + r * 0.3, x, y + r * 0.6);
    c.bezierCurveTo(x - r * 0.4, y + r * 0.3, x - r * 0.62, y - r * 0.3, x, y - r * 0.3);
    c.fillStyle = C.radish;
    c.fill();
    poly(c, [x, y - r * 0.2, x - r * 0.34, y - r * 0.64, x, y - r * 0.5, x + r * 0.34, y - r * 0.64], C.leaf);
  }

  print(x: number, y: number, r: number): void {
    const dot = (dx: number, dy: number, k: number): void => oval(this.c, x + dx * r, y + dy * r, k * r, k * r, C.violet);
    dot(0, 0.3, 0.52);
    dot(-0.66, -0.2, 0.22);
    dot(-0.24, -0.58, 0.24);
    dot(0.24, -0.58, 0.24);
    dot(0.66, -0.2, 0.22);
  }

  dim(alpha = 0.62): void {
    this.c.fillStyle = `rgba(22,12,32,${alpha})`;
    this.c.fillRect(0, 0, this.width, this.height);
  }

  /** 种子袋样式的面板：顶部锯齿封口 */
  packet(r: Rect, title: string, color: string): void {
    const c = this.c;
    fillRound(c, { ...r, y: r.y + 50, h: r.h - 40 }, 26, 'rgba(15,8,22,0.45)');
    fillRound(c, { ...r, y: r.y + 40, h: r.h - 40 }, 26, C.paper);
    c.beginPath();
    c.moveTo(r.x, r.y + 110);
    c.lineTo(r.x, r.y + 14);
    const teeth = Math.round(r.w / 30);
    const w = r.w / teeth;
    for (let i = 0; i < teeth; i++) {
      c.lineTo(r.x + w * (i + 0.5), r.y - 4);
      c.lineTo(r.x + w * (i + 1), r.y + 14);
    }
    c.lineTo(r.x + r.w, r.y + 110);
    c.closePath();
    c.fillStyle = color;
    c.fill();
    text(c, title, r.x + r.w / 2, r.y + 64, { size: 46, color: C.white, align: 'center', maxWidth: r.w - 150 });
  }

  close(r: Rect, fn: () => void): void {
    text(this.c, '×', r.x + r.w - 52, r.y + 62, { size: 56, color: C.white, align: 'center' });
    this.hit('close', { x: r.x + r.w - 100, y: r.y + 14, w: 92, h: 92 }, fn);
  }
}
