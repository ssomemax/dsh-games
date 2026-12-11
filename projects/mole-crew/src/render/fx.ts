import type { Ctx } from './draw.ts';
import { oval, text } from './draw.ts';
import { drawTreasure } from './treasure.ts';

interface Bit { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; color: string; g: number }
interface Pop { x: number; y: number; s: string; life: number; color: string; size: number }
interface Ring { x: number; y: number; life: number; size: number; color: string }
interface Flight { kind: number; x: number; y: number; toX: number; toY: number; t: number; bend: number }

/** 宝物飞回窝用时（秒） */
const FLIGHT_SECONDS = 0.55;

/** 粒子、飘字和震屏，坐标都是屏幕设计坐标。 */
export class Fx {
  shake = 0;
  private bits: Bit[] = [];
  private pops: Pop[] = [];
  private rings: Ring[] = [];
  private flights: Flight[] = [];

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

  ring(x: number, y: number, color: string, size = 130): void { this.rings.push({ x, y, life: 1, size, color }); }

  fly(kind: number, x: number, y: number, toX: number, toY: number): void {
    if (this.flights.length > 24) this.flights.shift();
    this.flights.push({ kind, x, y, toX, toY, t: 0, bend: (Math.random() - 0.5) * 420 });
  }

  clear(): void { this.bits = []; this.pops = []; this.rings = []; this.flights = []; this.shake = 0; }

  update(dt: number): void {
    this.shake = Math.max(0, this.shake - dt * 22);
    for (const b of this.bits) {
      b.life -= dt;
      b.vy += b.g * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    for (const p of this.pops) { p.life -= dt * 1.1; p.y -= 70 * dt; }
    for (const r of this.rings) r.life -= dt * 2.6;
    for (const f of this.flights) f.t += dt / FLIGHT_SECONDS;
    this.rings = this.rings.filter((r) => r.life > 0);
    this.flights = this.flights.filter((f) => f.t < 1);
    this.bits = this.bits.filter((b) => b.life > 0);
    this.pops = this.pops.filter((p) => p.life > 0);
  }

  draw(c: Ctx): void {
    for (const b of this.bits) {
      c.globalAlpha = Math.min(1, (b.life / b.max) * 2);
      oval(c, b.x, b.y, b.r, b.r, b.color);
    }
    for (const r of this.rings) {
      c.globalAlpha = r.life;
      c.beginPath();
      c.arc(r.x, r.y, r.size * (1 - r.life * r.life * 0.8), 0, Math.PI * 2);
      c.strokeStyle = r.color;
      c.lineWidth = 4 + 14 * r.life;
      c.stroke();
    }
    c.globalAlpha = 1;
    for (const f of this.flights) {
      const k = f.t * f.t;
      drawTreasure(c, f.kind, f.x + (f.toX - f.x) * k + Math.sin(f.t * Math.PI) * f.bend, f.y + (f.toY - f.y) * k, 1.3 - 0.5 * k);
    }
    for (const p of this.pops) {
      c.globalAlpha = Math.min(1, p.life * 2);
      // 刚冒出来时放大再回落，数字才有劲
      const punch = 1 + Math.max(0, p.life - 0.85) * 3;
      text(c, p.s, p.x, p.y, { size: p.size * punch, color: p.color, align: 'center', outline: '#2E2138' });
    }
    c.globalAlpha = 1;
  }
}
