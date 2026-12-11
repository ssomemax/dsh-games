/** 4 步新手引导：不暂停游戏，玩家做到了就进入下一步。 */
import type { App } from '../app.ts';
import { BALANCE } from '../config/balance.ts';
import type { Run } from '../core/run.ts';
import { C, fillRound, poly, text, textWidth } from '../render/draw.ts';
import { cashoutRect, digPoint } from './run.ts';

export class Tutorial {
  step: 1 | 2 | 3 | 4 = 1;
  private digs = 0;
  private hits = 0;
  private seen = 0;

  /** 点一下或按住时每刨一下都算 */
  dig(): void { this.digs++; }
  hit(): void { this.hits++; }

  update(run: Run, dt: number): void {
    this.seen += dt;
    if (this.step === 1 && this.digs >= 6) this.go(2);
    // 一直没点中裂缝也往下走，别挡住后面的塌方提醒
    else if (this.step === 2 && (this.hits >= 2 || this.seen > 15)) this.go(3);
    else if (this.step === 3 && run.banked > 0 && this.seen > 5) this.go(4);
  }

  private go(step: 2 | 3 | 4): void { this.step = step; this.seen = 0; }

  draw(app: App, run: Run): void {
    const { ui } = app;
    if (this.step === 1) {
      bubble(app, 375, digPoint(app).y + 88, ['按住屏幕，鼹鼠使劲挖'], 'up', 375);
    } else if (this.step === 2) {
      bubble(app, 400, ui.top + 250, ['手指滑到发光裂缝上', `攒满 ${BALANCE.run.comboForFrenzy} 格进入狂挖`], 'none', 0);
    } else if (this.step === 3) {
      bubble(app, 250, ui.top + 150, ['宝物背回窝才算到手', '运回多少看左上角'], 'none', 0);
    } else if (run.quake > 0.3) {
      const r = cashoutRect(app);
      bubble(app, 430, r.y - 100, ['地震值满了就塌方', '提前收工还能多拿 20%'], 'down', r.x + r.w / 2);
    }
  }
}

function bubble(app: App, cx: number, cy: number, lines: string[], tail: 'up' | 'down' | 'none', tailX: number): void {
  const c = app.ui.c;
  const w = Math.max(...lines.map((s) => textWidth(c, s, 30))) + 56;
  const h = lines.length * 42 + 34;
  const y = cy - h / 2 + Math.sin(app.clock * 4) * 4;
  const x = Math.min(726 - w, Math.max(80, cx - w / 2));
  fillRound(c, { x: x - 5, y: y - 5, w: w + 10, h: h + 10 }, 26, C.ink);
  if (tail === 'up') poly(c, [tailX - 18, y + 1, tailX + 18, y + 1, tailX, y - 26], C.paper);
  if (tail === 'down') poly(c, [tailX - 18, y + h - 1, tailX + 18, y + h - 1, tailX, y + h + 26], C.paper);
  fillRound(c, { x, y, w, h }, 22, C.paper);
  lines.forEach((s, i) => text(c, s, x + w / 2, y + 38 + i * 42, { size: 30, align: 'center' }));
}
