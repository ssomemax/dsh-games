import type { Ctx } from './draw.ts';
import { PAL, oval, poly, text } from './draw.ts';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  max: number;
  color: string;
}

interface Pop {
  x: number;
  y: number;
  s: string;
  life: number;
  color: string;
  size: number;
}

interface FlyingTri {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  t: number;
  color: string;
  big: boolean;
}

/** 飞向收纳箱的小三角、暖色粒子和飘字。 */
export class Fx {
  shake = 0;
  private bits: Particle[] = [];
  private pops: Pop[] = [];
  private tris: FlyingTri[] = [];

  burst(x: number, y: number, count: number, colors: readonly string[], power = 210): void {
    for (let i = 0; i < count && this.bits.length < 140; i++) {
      const a = Math.PI + Math.random() * Math.PI;
      const v = power * (0.35 + Math.random() * 0.65);
      const max = 0.35 + Math.random() * 0.35;
      this.bits.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        r: 3 + Math.random() * 5,
        life: max,
        max,
        color: colors[Math.floor(Math.random() * colors.length)]!,
      });
    }
  }

  flyTriangle(x0: number, y0: number, x1: number, y1: number, color: string, big = false): void {
    if (this.tris.length > 24) this.tris.shift();
    this.tris.push({
      x0,
      y0,
      cx: (x0 + x1) * 0.5 + (Math.random() * 60 - 30),
      cy: Math.min(y0, y1) - 120 - Math.random() * 50,
      x1,
      y1,
      t: 0,
      color,
      big,
    });
  }

  pop(x: number, y: number, s: string, color: string, size = 30): void {
    if (this.pops.length > 12) this.pops.shift();
    this.pops.push({ x, y, s, color, size, life: 1 });
  }

  clear(): void {
    this.bits = [];
    this.pops = [];
    this.tris = [];
    this.shake = 0;
  }

  update(dt: number): void {
    this.shake = Math.max(0, this.shake - dt * 20);
    for (const b of this.bits) {
      b.life -= dt;
      b.vy += 650 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    for (const t of this.tris) {
      t.t += dt * 2.5;
    }
    for (const p of this.pops) {
      p.life -= dt * 1.1;
      p.y -= 62 * dt;
    }
    this.bits = this.bits.filter((b) => b.life > 0);
    this.tris = this.tris.filter((t) => t.t < 1);
    this.pops = this.pops.filter((p) => p.life > 0);
  }

  draw(c: Ctx): void {
    for (const b of this.bits) {
      c.globalAlpha = Math.min(1, (b.life / b.max) * 2);
      oval(c, b.x, b.y, b.r, b.r, b.color);
    }
    c.globalAlpha = 1;

    for (const f of this.tris) {
      const u = Math.min(1, f.t);
      const inv = 1 - u;
      const x = inv * inv * f.x0 + 2 * inv * u * f.cx + u * u * f.x1;
      const y = inv * inv * f.y0 + 2 * inv * u * f.cy + u * u * f.y1;
      const s = (f.big ? 24 : 16) * (1 - u * 0.25);
      c.save();
      c.translate(x, y);
      c.rotate(u * 5.2);
      poly(c, [0, -s, s * 0.9, s * 0.72, -s * 0.9, s * 0.72], f.color, PAL.ink, 2.5);
      c.restore();
    }

    for (const p of this.pops) {
      c.globalAlpha = Math.min(1, p.life * 2);
      text(c, p.s, p.x, p.y, { size: p.size, color: p.color, align: 'center', outline: PAL.ink });
    }
    c.globalAlpha = 1;
  }
}
