import { shade } from '../render/pixel.ts';
import type { Ctx, Rect } from '../render/draw.ts';
import { PAL, woodFrame, clamp01, drawDumplingIcon, fillRound, poly, strokeRound, text, textWidth } from '../render/draw.ts';

export type Tone = 'primary' | 'ad' | 'leaf' | 'plain' | 'off';

const TONES: Record<Tone, { face: string; edge: string; ink: string }> = {
  primary: { face: PAL.gold, edge: PAL.goldDark, ink: PAL.ink },
  ad: { face: PAL.plum, edge: PAL.plumDark, ink: PAL.white },
  leaf: { face: PAL.leaf, edge: PAL.leafDark, ink: PAL.white },
  plain: { face: PAL.paperDeep, edge: PAL.muteDark, ink: PAL.ink },
  off: { face: PAL.mute, edge: PAL.muteDark, ink: PAL.inkSoft },
};

interface Hit {
  id: string;
  rect: Rect;
  fn: () => void;
}

/** 立即模式画布 UI：每帧重绘并登记可点击矩形，弹窗调用 layer() 屏蔽底层穿透。 */
export class Ui {
  c: Ctx;
  width = 750;
  height = 1334;
  menuTop = 44;
  top = 112;
  bottom = 1334;
  private hits: Hit[] = [];
  private pressed = new Map<number, string>();

  constructor(c: Ctx) {
    this.c = c;
  }

  begin(): void {
    this.hits = [];
  }

  layer(): void {
    this.hits = [];
  }

  hit(id: string, rect: Rect, fn: () => void): void {
    this.hits.push({ id, rect, fn });
  }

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

  cancel(pointer: number): void {
    this.pressed.delete(pointer);
  }

  isDown(id: string): boolean {
    for (const v of this.pressed.values()) {
      if (v === id) return true;
    }
    return false;
  }

  private find(x: number, y: number): Hit | undefined {
    for (let i = this.hits.length - 1; i >= 0; i--) {
      const { rect: r } = this.hits[i]!;
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return this.hits[i];
    }
    return undefined;
  }

  button(
    id: string,
    r: Rect,
    label: string,
    tone: Tone,
    fn: () => void,
    opt: { contentOffset?: number; sub?: string; size?: number; radius?: number } = {},
  ): void {
    const c = this.c;
    const t = TONES[tone];
    const rad = opt.radius ?? 18;
    const pressOffset = this.isDown(id) ? 6 : 0;
    const face = { ...r, y: r.y + pressOffset, h: Math.max(8, r.h - 6) };
    fillRound(c, { ...r, y: r.y + 4, h: Math.max(8, r.h - 4) }, rad, t.edge);
    fillRound(c, face, rad, t.face);
    strokeRound(c,{ ...r, y:face.y, h:r.h-pressOffset },rad,PAL.ink,3);
    fillRound(c,{x:r.x+10,y:face.y+4,w:r.w-20,h:3},0,shade(t.face,0.65));

    const cx = r.x + r.w / 2;
    const cy = face.y + face.h / 2 + (opt.contentOffset ?? 0);
    const size = opt.size ?? 26;
    const icon = tone === 'ad' ? size * 1.25 : 0;
    const max = Math.max(24, r.w - 22 - icon);
    const ly = opt.sub ? cy - size * 0.42 : cy;
    const w = Math.min(max, textWidth(c, label, size));
    if (icon) this.adIcon(cx - w / 2 - icon * 0.42, ly, size);
    if (label) {
      text(c, label, cx + icon * 0.35, ly, {
        size,
        color: t.ink,
        align: 'center',
        maxWidth: max,
      });
    }
    if (opt.sub) {
      text(c, opt.sub, cx, cy + size * 0.68, {
        size: Math.max(15, Math.min(19, size - 4)),
        color: t.ink,
        align: 'center',
        weight: 'bold',
        maxWidth: r.w - 16,
      });
    }
    this.hit(id, r, fn);
  }

  adIcon(x: number, y: number, size: number): void {
    const w = size * 1.05;
    const h = size * 0.78;
    fillRound(this.c, { x: x - w / 2, y: y - h / 2, w, h }, 5, PAL.white);
    poly(
      this.c,
      [x - h * 0.18, y - h * 0.28, x - h * 0.18, y + h * 0.28, x + h * 0.3, y],
      PAL.plum,
    );
  }

  /** 年味小饺子徽章 */
  nianweiIcon(x: number, y: number, r: number): void {
    drawDumplingIcon(this.c, x, y, r, PAL.red, PAL.paper);
  }

  bar(r: Rect, value: number, color: string, back = 'rgba(59,34,25,0.16)'): void {
    fillRound(this.c, r, r.h / 2, back);
    const w = (r.w - 6) * clamp01(value);
    if (w > 2) {
      fillRound(this.c, { x: r.x + 3, y: r.y + 3, w, h: r.h - 6 }, (r.h - 6) / 2, color);
    }
  }

  dim(alpha = 0.58): void {
    this.c.fillStyle = `rgba(38,20,16,${alpha})`;
    this.c.fillRect(0, 0, this.width, this.height);
  }

  card(r: Rect, title: string, headerColor: string): void {
    const c = this.c;
    fillRound(c, { ...r, y: r.y + 6 }, 24, 'rgba(38,20,16,0.35)');
    woodFrame(c,r);
    const banner = {x:r.x+10,y:r.y+9,w:r.w-20,h:66};
    fillRound(c,banner,10,headerColor);
    strokeRound(c,banner,10,PAL.ink,3);
    fillRound(c,{x:r.x+16,y:r.y+12,w:r.w-32,h:3},0,shade(headerColor,0.45));
    for (const x of [r.x+34,r.x+54]) {
      poly(c,[x-7,r.y+40,x,r.y+32,x+7,r.y+40,x,r.y+48],PAL.gold);
    }
    text(c, title, r.x + r.w / 2, r.y + 38, {
      size: 30,
      color: PAL.white,
      align: 'center',
      maxWidth: r.w - 130,
    });
  }

  close(r: Rect, fn: () => void, color: string = PAL.white): void {
    text(this.c, '×', r.x + r.w - 40, r.y + 38, { size: 42, color, align: 'center' });
    this.hit('close', { x: r.x + r.w - 80, y: r.y, w: 80, h: 76 }, fn);
  }
}
