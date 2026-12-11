import type { App } from '../app.ts';
import type { UpgradeId } from '../config/balance.ts';
import { BALANCE, UPGRADES } from '../config/balance.ts';
import { formatNumber } from '../core/format.ts';
import * as P from '../core/progress.ts';
import { C, fillRound, line, oval, poly, text, textWidth } from '../render/draw.ts';
import { drawMole } from '../render/mole.ts';
import { drawGrass, drawSky, drawSoil } from '../render/world.ts';
import type { Ui } from './ui.ts';

export function coinChip(ui: Ui, coins: number, x: number, y: number): void {
  const label = formatNumber(coins);
  const w = textWidth(ui.c, label, 34) + 84;
  fillRound(ui.c, { x, y: y - 30, w, h: 60 }, 30, 'rgba(46,33,56,0.82)');
  ui.coin(x + 32, y, 23);
  text(ui.c, label, x + 64, y + 1, { size: 34, color: C.white });
}

export function soundButton(app: App, x: number, y: number): void {
  const { ui } = app;
  const c = ui.c;
  oval(c, x, y, 30, 30, 'rgba(46,33,56,0.82)');
  poly(c, [x - 14, y - 6, x - 6, y - 6, x + 3, y - 14, x + 3, y + 14, x - 6, y + 6, x - 14, y + 6], C.white);
  if (app.save.soundOn) {
    c.beginPath();
    c.arc(x + 4, y, 11, -0.9, 0.9);
    c.strokeStyle = C.white;
    c.lineWidth = 4;
    c.stroke();
  } else line(c, [x + 8, y - 7, x + 18, y + 7], C.radish, 5);
  ui.hit('sound', { x: x - 42, y: y - 42, w: 84, h: 84 }, () => app.toggleSound());
}

export function drawNest(app: App): void {
  const { ui, save } = app;
  const c = ui.c;
  const horizon = Math.max(ui.top + 200, ui.height * 0.27);
  const t = app.clock;
  drawSky(c, ui.width, horizon, t);
  drawSoil(c, ui.width, ui.height, (d) => horizon + d * 34, (y) => (y - horizon) / 34);
  drawGrass(c, ui.width, horizon, false);

  // 土丘和洞口的一家子
  oval(c, 375, horizon + 18, 180, 92, '#A8714B');
  oval(c, 375, horizon + 24, 150, 72, '#8E5A3C');
  oval(c, 375, horizon + 6, 76, 50, '#231A30');
  c.fillStyle = '#5BAA5F';
  c.fillRect(195, horizon + 22, 360, 14);
  drawMole(c, 375, horizon - 14, { pose: 'stand', t, scale: 1.25, gold: save.goldShovelReady });
  drawMole(c, 268, horizon - 12, { pose: 'stand', t: t + 1, scale: 0.85, hat: '#9C5A4A' });
  drawMole(c, 484, horizon - 12, { pose: 'stand', t: t + 2, scale: 0.85, flip: true, hat: '#7C8A4A' });

  const rowY = (ui.menuTop + ui.top - 18) / 2;
  coinChip(ui, save.coins, 24, rowY);
  soundButton(app, 480, rowY);
  text(c, '快挖！鼹鼠队', 375, ui.top + 38, { size: 60, color: C.white, align: 'center', outline: C.ink });

  // 底部操作区
  const digY = ui.bottom - 138;
  const sideY = digY - 116;
  ui.button('dig', { x: 30, y: digY, w: 690, h: 118 }, '下洞开挖', 'primary', () => app.startRun(),
    save.goldShovelReady ? { size: 46, sub: '金铲子就位，这局挖得快一倍' } : { size: 50 });
  const showShovel = app.ads.canReward('gold_shovel') || save.goldShovelReady;
  if (showShovel) {
    const rect = { x: 30, y: sideY, w: 335, h: 100 };
    if (P.canClaimGoldShovel(save, app.now())) {
      ui.button('shovel', rect, '每日金铲子', 'ad', () => void app.watchGoldShovel(), { size: 30, sub: '看视频，下局挖得快一倍' });
    } else {
      const sub = save.goldShovelReady ? '下一局自动使用' : '明天可以再领';
      ui.button('shovel', rect, save.goldShovelReady ? '金铲子已备好' : '金铲子用过了', 'off', () => app.toast(sub), { size: 30, sub });
    }
  }
  const ready = P.canMove(save);
  const moveRect = showShovel ? { x: 385, y: sideY, w: 335, h: 100 } : { x: 30, y: sideY, w: 690, h: 100 };
  ui.button('move', moveRect, '搬家', ready ? 'leaf' : 'plain', () => app.openPanel('move'), {
    size: 32,
    sub: ready ? `可得 ${P.printsForMove(save)} 枚祖传爪印` : `最深 ${Math.floor(save.bestDepth)} 米，${BALANCE.move.unlockDepth} 米换爪印`,
  });

  // 升级货架
  const shopTop = horizon + 62;
  const gap = 10;
  const rowH = Math.min(124, (sideY - 18 - shopTop) / UPGRADES.length - gap);
  UPGRADES.forEach((u, i) => upgradeRow(app, u.id, shopTop + i * (rowH + gap), rowH));
}

function effectText(id: UpgradeId, level: number): string {
  if (id === 'crew') return `${BALANCE.run.haulers + P.upgradeEffect(id, level)} 只`;
  const x = P.upgradeEffect(id, level);
  return `×${x >= 100 ? formatNumber(x) : x.toFixed(2)}`;
}

const TAB: Record<UpgradeId, string> = { dig: '#D9793F', crew: '#7765C4', carry: '#3E9AA8', brace: '#4C9A5F', value: '#E5466F' };

function upgradeRow(app: App, id: UpgradeId, y: number, h: number): void {
  const { ui, save } = app;
  const c = ui.c;
  const def = UPGRADES.find((u) => u.id === id)!;
  const level = save.upgrades[id];
  const maxed = P.isUpgradeMaxed(save, id);
  const r = { x: 30, y, w: 690, h };
  fillRound(c, { ...r, y: y + 5 }, 20, 'rgba(20,10,28,0.35)');
  fillRound(c, r, 20, C.paper);
  fillRound(c, { x: 30, y, w: 96, h }, 20, TAB[id]);
  c.fillStyle = TAB[id];
  c.fillRect(100, y, 26, h);
  const mid = y + h / 2;
  upgradeIcon(app, id, 78, mid);
  text(c, def.name, 146, mid - 20, { size: 32 });
  text(c, `${level} 级`, 158 + textWidth(c, def.name, 32), mid - 18, { size: 22, color: C.inkSoft });
  const now = `${def.desc} ${effectText(id, level)}`;
  text(c, maxed ? now : `${now} → ${effectText(id, level + 1)}`, 146, mid + 21, { size: 25, color: C.inkSoft, weight: 'normal', maxWidth: 365 });
  const btn = { x: 530, y: mid - 38, w: 174, h: 78 };
  if (maxed) {
    text(c, '已满级', btn.x + btn.w / 2, mid, { size: 28, color: C.muteDark, align: 'center' });
    return;
  }
  const cost = P.upgradeCost(id, level);
  ui.button(`buy-${id}`, btn, '', save.coins >= cost ? 'primary' : 'off', () => app.buyUpgrade(id));
  const label = formatNumber(cost);
  const w = Math.min(104, textWidth(c, label, 30));
  const cx = btn.x + btn.w / 2;
  const by = mid - 4 + (ui.isDown(`buy-${id}`) ? 6 : 0);
  ui.coin(cx - w / 2 - 6, by, 17);
  text(c, label, cx - w / 2 + 18, by + 1, { size: 30, maxWidth: 104 });
}

function upgradeIcon(app: App, id: UpgradeId, x: number, y: number): void {
  const c = app.ui.c;
  const W = '#FFF6E2';
  switch (id) {
    case 'dig':
      for (const d of [-17, 0, 17]) poly(c, [x + d - 7, y - 14, x + d + 7, y - 14, x + d, y + 24], W);
      oval(c, x, y - 16, 28, 13, W);
      break;
    case 'crew':
      drawMole(c, x, y, { pose: 'stand', t: app.clock, scale: 0.72 });
      break;
    case 'carry':
      poly(c, [x - 22, y - 14, x - 4, y - 14, x + 4, y + 2, x + 26, y + 8, x + 26, y + 18, x - 22, y + 18], W);
      line(c, [x - 4, y - 4, x + 4, y - 8], '#3E9AA8', 3);
      line(c, [x - 36, y - 6, x - 30, y - 6], W, 4);
      line(c, [x - 38, y + 6, x - 30, y + 6], W, 4);
      break;
    case 'brace':
      line(c, [x - 24, y - 20, x + 24, y - 20], W, 9);
      line(c, [x - 16, y - 18, x - 16, y + 24], W, 8);
      line(c, [x + 16, y - 18, x + 16, y + 24], W, 8);
      line(c, [x - 14, y + 2, x + 2, y - 16], W, 5);
      break;
    case 'value':
      poly(c, [x, y - 28, x + 7, y - 7, x + 28, y, x + 7, y + 7, x, y + 28, x - 7, y + 7, x - 28, y, x - 7, y - 7], W);
      break;
  }
}
