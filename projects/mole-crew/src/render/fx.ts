import type { Ctx } from './draw.ts';
import { oval, text } from './draw.ts';

interface Bit { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; color: string; g: number }
interface Pop { x: number; y: number; s: string; life: number; color: string; size: number }

/** 粒子、飘字和震屏，坐标都是屏幕设计坐标。 */
export class Fx {
  shake = 0;
  private bits: Bit[] = [];
  private pops: Pop[] = [];

  burst(x: number, y: number, count: number, colors: readonly string[], power = 260): void {
    for (let i = 0; i < count && this.bits.length < 160; i++) {
      const a = Math.PI * (1 + Math.random());
      const v = power * (0.35 + Math.random() * 0.65);
      const max = 0.4 + Math.random() * 0.4;
      this.bits.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 3 + Math.random() * 6, life: max, max, g: 900,
        color: colors[Math.floor(Math.random() * colors.length)]!,
      });
    }
  }

  dust(width: number, y: number, count: number, size = 6): void {
    for (let i = 0; i < count && this.bits.length < 220; i++) {
      this.bits.push({
        x: Math.random() * width, y: y - Math.random() * 40, vx: 0, vy: 120 + Math.random() * 260,
        r: size * (0.5 + Math.random()), life: 1.6, max: 1.6, g: 700, color: Math.random() < 0.5 ? '#7A5A48' : '#4B3A44',
      });
    }
  }

  pop(x: number, y: number, s: string, color: string, size = 30): void {
    if (this.pops.length > 12) this.pops.shift();
    this.pops.push({ x, y, s, color, size, life: 1 });
  }

  clear(): void { this.bits = []; this.pops = []; this.shake = 0; }

  update(dt: number): void {
    this.shake = Math.max(0, this.shake - dt * 22);
    for (const b of this.bits) {
      b.life -= dt;
      b.vy += b.g * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    for (const p of this.pops) { p.life -= dt * 1.1; p.y -= 70 * dt; }
    this.bits = this.bits.filter((b) => b.life > 0);
    this.pops = this.pops.filter((p) => p.life > 0);
  }

  draw(c: Ctx): void {
    for (const b of this.bits) {
      c.globalAlpha = Math.min(1, (b.life / b.max) * 2);
      oval(c, b.x, b.y, b.r, b.r, b.color);
    }
    for (const p of this.pops) {
      c.globalAlpha = Math.min(1, p.life * 2);
      text(c, p.s, p.x, p.y, { size: p.size, color: p.color, align: 'center', outline: '#2E2138' });
    }
    c.globalAlpha = 1;
  }
}
