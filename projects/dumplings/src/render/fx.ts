import { snap } from './pixel.ts';
import type { Ctx } from './draw.ts';
import { PAL, drawDumplingIcon, text } from './draw.ts';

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

interface FlyingDumpling {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  t: number;
  rimColor: string;
  doughTint: string;
  kind: 'normal' | 'ingot' | 'coin' | 'tangyuan';
}

/** 飞向盖帘的饺子、面粉粒子与年味飘字。 */
export class Fx {
  shake = 0;
  private bits: Particle[] = [];
  private pops: Pop[] = [];
  private flyers: FlyingDumpling[] = [];

  burst(x: number, y: number, count: number, colors: readonly string[], power = 200): void {
    for (let i = 0; i < count && this.bits.length < 140; i++) {
      const a = Math.PI + Math.random() * Math.PI;
      const v = power * (0.35 + Math.random() * 0.65);
      const max = 0.35 + Math.random() * 0.35;
      this.bits.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        r: 3 + Math.random() * 4.5,
        life: max,
        max,
        color: colors[Math.floor(Math.random() * colors.length)]!,
      });
    }
  }

  flyDumpling(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    rimColor: string,
    doughTint: string,
    kind: 'normal' | 'ingot' | 'coin' | 'tangyuan' = 'normal',
  ): void {
    if (this.flyers.length > 24) this.flyers.shift();
    this.flyers.push({
      x0,
      y0,
      cx: (x0 + x1) * 0.5 + (Math.random() * 50 - 25),
      cy: Math.min(y0, y1) - 110 - Math.random() * 45,
      x1,
      y1,
      t: 0,
      rimColor,
      doughTint,
      kind,
    });
  }

  pop(x: number, y: number, s: string, color: string, size = 28): void {
    if (this.pops.length > 12) this.pops.shift();
    this.pops.push({ x, y, s, color, size, life: 1 });
  }

  clear(): void {
    this.bits = [];
    this.pops = [];
    this.flyers = [];
    this.shake = 0;
  }

  update(dt: number): void {
    this.shake = Math.max(0, this.shake - dt * 20);
    for (const b of this.bits) {
      b.life -= dt;
      b.vy += 620 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    for (const f of this.flyers) {
      f.t += dt * 2.6;
    }
    for (const p of this.pops) {
      p.life -= dt * 1.1;
      p.y -= 60 * dt;
    }
    this.bits = this.bits.filter((b) => b.life > 0);
    this.flyers = this.flyers.filter((f) => f.t < 1);
    this.pops = this.pops.filter((p) => p.life > 0);
  }

  draw(c: Ctx): void {
    for (const b of this.bits) {
      c.globalAlpha = Math.min(1, (b.life / b.max) * 2);
      c.fillStyle = b.color;
      c.fillRect(snap(b.x), snap(b.y), snap(b.r * 1.5), snap(b.r * 1.5));
    }
    c.globalAlpha = 1;

    for (const f of this.flyers) {
      const u = Math.min(1, f.t);
      const inv = 1 - u;
      const x = inv * inv * f.x0 + 2 * inv * u * f.cx + u * u * f.x1;
      const y = inv * inv * f.y0 + 2 * inv * u * f.cy + u * u * f.y1;
      const r = (f.kind === 'coin' ? 22 : f.kind === 'ingot' ? 20 : 15) * (1 - u * 0.25);
      drawDumplingIcon(c, x, y, r, f.rimColor, f.doughTint, f.kind);
    }

    for (const p of this.pops) {
      c.globalAlpha = Math.min(1, p.life * 2);
      const x = Math.min(750 - p.s.length * p.size / 2 - 6, p.x);
      text(c, p.s, x, p.y, { size: p.size, color: p.color, align: 'center', outline: PAL.ink, maxWidth: 2 * x - 12 });
    }
    c.globalAlpha = 1;
  }
}
