/**
 * 像素底座：所有美术先画进低分辨率像素缓冲（纯 JS，可在 Node 里单测），
 * 再按整数倍贴到画布。1 个美术像素 = PX 个设计单位，全游戏只用这一种网格。
 */
import type { Ctx } from './draw.ts';

export const PX = 3;
/** 贴图烘焙倍率：留 2 倍，旧机型不支持关闭平滑时边缘也不至于糊掉。 */
const BAKE = 2;
const CLEAR = -1;

export const snap = (v: number): number => Math.round(v / PX) * PX;

/* ---------- 颜色：明暗阶带色相偏移 ---------- */

const parsed = new Map<string, number>();
export function rgb(hex: string): number {
  let v = parsed.get(hex);
  if (v === undefined) {
    v = Number.parseInt(hex.slice(1), 16);
    parsed.set(hex, v);
  }
  return v;
}
export const hexOf = (v: number): string => `#${v.toString(16).padStart(6, '0').toUpperCase()}`;

function toHsl(v: number): [number, number, number] {
  const r = ((v >> 16) & 255) / 255;
  const g = ((v >> 8) & 255) / 255;
  const b = (v & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [30, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function fromHsl(h: number, s: number, l: number): number {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number): number => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return (f(0) << 16) | (f(8) << 8) | f(4);
}

const toward = (h: number, target: number, step: number): number => {
  const d = ((target - h + 540) % 360) - 180;
  return (h + Math.sign(d) * Math.min(Math.abs(d), step) + 360) % 360;
};

/**
 * 变暗 / 变亮不掺黑白，而是转色相：绿的暗部偏青蓝、黄的暗部偏橙棕、红的暗部偏酒红、蓝的暗部偏紫；
 * 亮部统一朝暖黄走。amount 取 -1..1。
 */
export function shade(hex: string, amount: number): string {
  const key = `${hex}${amount}`;
  const hit = shaded.get(key);
  if (hit) return hit;
  const [h, s, l] = toHsl(rgb(hex));
  const k = Math.abs(amount);
  let out: number;
  if (amount < 0) {
    const target = h >= 70 && h < 180 ? 195 : h >= 18 && h < 70 ? 14 : h >= 180 && h < 290 ? 262 : 335;
    out = fromHsl(toward(h, target, 55 * k), Math.min(1, s * (1 + 0.15 * k) + 0.1 * k), l * (1 - 0.85 * k));
  } else {
    out = fromHsl(toward(h, 50, 40 * k), s, l + (1 - l) * k * 0.8);
  }
  const res = hexOf(out);
  shaded.set(key, res);
  return res;
}
const shaded = new Map<string, string>();

/* ---------- 像素缓冲 ---------- */

export class Pix {
  readonly w: number;
  readonly h: number;
  readonly data: Int32Array;

  constructor(w: number, h: number) {
    this.w = Math.max(1, Math.round(w));
    this.h = Math.max(1, Math.round(h));
    this.data = new Int32Array(this.w * this.h).fill(CLEAR);
  }

  get(x: number, y: number): number {
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? CLEAR : this.data[y * this.w + x]!;
  }

  set(x: number, y: number, color: string): void {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    this.data[y * this.w + x] = rgb(color);
  }

  rect(x: number, y: number, w: number, h: number, color: string): void {
    const x0 = Math.max(0, Math.round(x));
    const y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(this.w, Math.round(x + w));
    const y1 = Math.min(this.h, Math.round(y + h));
    const v = rgb(color);
    for (let j = y0; j < y1; j++) if (x1 > x0) this.data.fill(v, j * this.w + x0, j * this.w + x1);
  }

  /** 带高光、暗边与深棕描边的方块：建筑和家具的基本件。 */
  box(x: number, y: number, w: number, h: number, color: string, line: string = LINE): void {
    this.rect(x, y, w, h, line);
    this.rect(x + 1, y + 1, w - 2, h - 2, color);
    this.rect(x + 1, y + 1, w - 2, 1, shade(color, 0.3));
    this.rect(x + 1, y + h - 2, w - 2, 1, shade(color, -0.25));
  }

  /** 椭圆，rx / ry 为半径（可带 .5）。 */
  disc(cx: number, cy: number, rx: number, ry: number, color: string): void {
    for (let y = Math.ceil(cy - ry); y <= Math.floor(cy + ry); y++) {
      const k = 1 - ((y - cy) / (ry + 0.25)) ** 2;
      if (k <= 0) continue;
      const half = (rx + 0.25) * Math.sqrt(k);
      const a = Math.ceil(cx - half);
      const b = Math.floor(cx + half);
      if (b >= a) this.rect(a, y, b - a + 1, 1, color);
    }
  }

  line(x0: number, y0: number, x1: number, y1: number, color: string, thick = 1): void {
    const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= n; i++) {
      this.rect(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), thick, thick, color);
    }
  }

  poly(pts: readonly number[], color: string): void {
    scanPoly(pts, (x, y, w) => this.rect(x, y, w, 1, color));
  }

  /** 字符画：每个字符对应调色表里的颜色，'.' 和空格透明。 */
  rows(x: number, y: number, rows: readonly string[], pal: Record<string, string>): void {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const col = pal[row[i]!];
        if (col) this.set(x + i, y + j, col);
      }
    });
  }

  /** 在已有像素上压一层影子（转色相变暗，不盖灰黑）。 */
  darken(x: number, y: number, w: number, h: number, amount = 0.2): void {
    for (let j = Math.max(0, Math.round(y)); j < Math.min(this.h, Math.round(y + h)); j++) {
      for (let i = Math.max(0, Math.round(x)); i < Math.min(this.w, Math.round(x + w)); i++) {
        const v = this.get(i, j);
        if (v !== CLEAR) this.data[j * this.w + i] = rgb(shade(hexOf(v), -amount));
      }
    }
  }

  shadow(cx: number, cy: number, rx: number, ry: number, amount = 0.22): void {
    for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) {
      const k = 1 - ((y - cy) / (ry + 0.25)) ** 2;
      if (k <= 0) continue;
      const half = Math.floor(rx * Math.sqrt(k));
      this.darken(Math.round(cx) - half, y, half * 2 + 1, 1, amount);
    }
  }

  /** 给不透明区域外圈补一圈深棕描边，让物件从背景里剥出来。 */
  outline(color: string = LINE): void {
    const v = rgb(color);
    const src = this.data.slice();
    const on = (x: number, y: number): boolean =>
      x >= 0 && y >= 0 && x < this.w && y < this.h && src[y * this.w + x] !== CLEAR;
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) {
          this.data[y * this.w + x] = v;
        }
      }
    }
  }

  stamp(src: Pix, x: number, y: number): void {
    x = Math.round(x);
    y = Math.round(y);
    for (let j = 0; j < src.h; j++) {
      for (let i = 0; i < src.w; i++) {
        const v = src.data[j * src.w + i]!;
        if (v === CLEAR || x + i < 0 || y + j < 0 || x + i >= this.w || y + j >= this.h) continue;
        this.data[(y + j) * this.w + x + i] = v;
      }
    }
  }

  /** 按行合并同色像素后画到画布。 */
  flush(c: Ctx, ox: number, oy: number, size: number): void {
    let last = CLEAR;
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; ) {
        const v = this.data[y * this.w + x]!;
        let n = x + 1;
        while (n < this.w && this.data[y * this.w + n] === v) n++;
        if (v !== CLEAR) {
          if (v !== last) {
            c.fillStyle = hexOf(v);
            last = v;
          }
          c.fillRect(ox + x * size, oy + y * size, (n - x) * size, size);
        }
        x = n;
      }
    }
  }
}

/** 主描边：深棕，不用纯黑。 */
export const LINE = '#4A2A20';

/** 多边形扫描线，回调给出每行的起点与宽度。 */
export function scanPoly(pts: readonly number[], emit: (x: number, y: number, w: number) => void): void {
  let top = Infinity;
  let bottom = -Infinity;
  for (let i = 1; i < pts.length; i += 2) {
    top = Math.min(top, pts[i]!);
    bottom = Math.max(bottom, pts[i]!);
  }
  for (let y = Math.floor(top); y < Math.ceil(bottom); y++) {
    const xs: number[] = [];
    const yc = y + 0.5;
    for (let i = 0; i < pts.length; i += 2) {
      const k = (i + 2) % pts.length;
      const [x0, y0, x1, y1] = [pts[i]!, pts[i + 1]!, pts[k]!, pts[k + 1]!];
      if (y0 <= yc !== y1 <= yc) xs.push(x0 + ((yc - y0) / (y1 - y0)) * (x1 - x0));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.round(xs[i]!);
      const b = Math.round(xs[i + 1]!);
      if (b > a) emit(a, y, b - a);
    }
  }
}

/* ---------- 贴图缓存：一张图集 + 一张场景底图 ---------- */

export interface Layer {
  ctx: Ctx;
  raw: unknown;
}
type LayerFactory = (w: number, h: number) => Layer | null;

const ATLAS = 1024;

export interface Sprite {
  pix: Pix;
  sx: number;
  sy: number;
  layer: Layer | null;
}

let factory: LayerFactory | null = null;
let atlas: Layer | null = null;
let sprites = new Map<string, Sprite>();
let shelf = { x: 0, y: 0, h: 0 };
let backdrop: { key: string; sprite: Sprite; w: number; h: number } | null = null;

/** 启动时注入平台的离屏画布；没有离屏画布时逐像素直接画，画面一致只是慢一些。 */
export function initSprites(make: LayerFactory): void {
  factory = make;
  atlas = make(ATLAS, ATLAS);
  sprites = new Map();
  shelf = { x: 0, y: 0, h: 0 };
  backdrop = null;
}

export function sprite(key: string, w: number, h: number, paint: (p: Pix) => void): Sprite {
  const hit = sprites.get(key);
  if (hit) return hit;
  const pix = new Pix(w, h);
  paint(pix);
  const bw = pix.w * BAKE + 2;
  const bh = pix.h * BAKE + 2;
  if (shelf.x + bw > ATLAS) shelf = { x: 0, y: shelf.y + shelf.h, h: 0 };
  if (shelf.y + bh > ATLAS) {
    // 图集满了就整张重来，用到的贴图会在下一次取用时补画
    atlas?.ctx.clearRect(0, 0, ATLAS, ATLAS);
    sprites.clear();
    shelf = { x: 0, y: 0, h: 0 };
  }
  const s: Sprite = { pix, sx: shelf.x, sy: shelf.y, layer: atlas };
  if (atlas) pix.flush(atlas.ctx, s.sx, s.sy, BAKE);
  shelf.x += bw;
  shelf.h = Math.max(shelf.h, bh);
  sprites.set(key, s);
  return s;
}

export function drawSprite(c: Ctx, s: Sprite, x: number, y: number, size = PX): void {
  const px = snap(x);
  const py = snap(y);
  if (!s.layer) {
    s.pix.flush(c, px, py, size);
    return;
  }
  const { w, h } = s.pix;
  c.drawImage(s.layer.raw as CanvasImageSource, s.sx, s.sy, w * BAKE, h * BAKE, px, py, w * size, h * size);
}

/** 以底边中点为锚点贴图。 */
export function drawSpriteAt(c: Ctx, s: Sprite, cx: number, footY: number, size = PX): void {
  drawSprite(c, s, cx - (s.pix.w * size) / 2, footY - s.pix.h * size, size);
}

/** 以中心为锚点贴图。 */
export function drawSpriteMid(c: Ctx, s: Sprite, cx: number, cy: number, size = PX): void {
  drawSprite(c, s, cx - (s.pix.w * size) / 2, cy - (s.pix.h * size) / 2, size);
}

/** 整幅场景底图：只保留当前一张，key 变了才重画。 */
export function drawBackdrop(c: Ctx, key: string, w: number, h: number, x: number, y: number, paint: (p: Pix) => void): void {
  if (!backdrop || backdrop.key !== key || backdrop.w !== Math.round(w) || backdrop.h !== Math.round(h)) {
    const pix = new Pix(w, h);
    paint(pix);
    let layer = backdrop?.sprite.layer ?? null;
    if (!backdrop || backdrop.w !== pix.w || backdrop.h !== pix.h) layer = factory?.(pix.w * BAKE, pix.h * BAKE) ?? null;
    if (layer) {
      layer.ctx.clearRect(0, 0, pix.w * BAKE, pix.h * BAKE);
      pix.flush(layer.ctx, 0, 0, BAKE);
    }
    backdrop = { key, w: pix.w, h: pix.h, sprite: { pix, sx: 0, sy: 0, layer } };
  }
  drawSprite(c, backdrop.sprite, x, y);
}
