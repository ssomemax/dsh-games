import type { App } from '../app.ts';
import { TOTAL_BAGS } from '../config/balance.ts';
import { ROOMS } from '../config/balance.ts';
import { snackRemainingSec } from '../core/adPolicy.ts';
import { collectionMultiplier, currentRoomIndex, roomBagsProgress } from '../core/economy.ts';
import { formatExact, formatNumber } from '../core/format.ts';
import { canClaimCheckIn } from '../core/game.ts';
import { PAL, fillRound, line, oval, poly, strokeRound, text, textWidth } from '../render/draw.ts';
import type { Rect } from '../render/draw.ts';

export type DrawerTab = 'family' | 'tools' | 'collection' | 'quests';

const TABS: readonly { id: DrawerTab; label: string }[] = [
  { id: 'family', label: '家人' },
  { id: 'tools', label: '工具' },
  { id: 'collection', label: '收藏' },
  { id: 'quests', label: '委托' },
];

/** 顶部栏：整理值、声音、签到、分享卡（严格避让右上角微信胶囊）。 */
export function drawTopBar(app: App): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const rowY = (ui.menuTop + ui.top - 10) / 2;

  // 整理值筹码
  const valStr = formatNumber(save.tidyValue);
  const chipW = Math.min(265, Math.max(170, textWidth(c, valStr, 28) + 126));
  fillRound(c, { x: 20, y: rowY - 26, w: chipW, h: 52 }, 26, PAL.paper);
  strokeRound(c, { x: 20, y: rowY - 26, w: chipW, h: 52 }, 26, PAL.ink, 2.5);
  ui.tidyIcon(48, rowY, 15);
  text(c, '整理值', 72, rowY, { size: 19, color: PAL.inkSoft, weight: 'normal' });
  text(c, valStr, 134, rowY + 1, { size: 28, color: PAL.ink, maxWidth: chipW - 146 });

  // 声音按钮
  const sx = 326;
  oval(c, sx, rowY, 24, 24, PAL.paper);
  c.beginPath();
  c.arc(sx, rowY, 24, 0, Math.PI * 2);
  c.strokeStyle = PAL.ink;
  c.lineWidth = 2.5;
  c.stroke();
  poly(c, [sx - 10, rowY - 5, sx - 4, rowY - 5, sx + 3, rowY - 11, sx + 3, rowY + 11, sx - 4, rowY + 5, sx - 10, rowY + 5], PAL.ink);
  if (save.soundOn) {
    c.beginPath();
    c.arc(sx + 4, rowY, 8, -0.8, 0.8);
    c.strokeStyle = PAL.ink;
    c.lineWidth = 3;
    c.stroke();
  } else {
    line(c, [sx + 6, rowY - 7, sx + 14, rowY + 7], PAL.terracotta, 4);
  }
  ui.hit('sound', { x: sx - 30, y: rowY - 30, w: 60, h: 60 }, () => app.toggleSound());

  // 签到按钮
  const canSign = canClaimCheckIn(save, app.now());
  ui.button(
    'top-checkin',
    { x: 364, y: rowY - 24, w: 72, h: 48 },
    '签到',
    canSign ? 'primary' : 'plain',
    () => app.toggleDrawer('quests'),
    { size: 20, radius: 14 },
  );

  // 分享卡按钮（合规模板：无小红点、无奖励）
  ui.button(
    'top-share',
    { x: 446, y: rowY - 24, w: 74, h: 48 },
    '分享',
    'plain',
    () => app.openShareCard('hud'),
    { size: 20, radius: 14 },
  );
}

/** 中部大数字倒计时 + 双进度条 + 简短状态标签（2-4字）。 */
export function drawCountdownBand(app: App, area: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const now = app.now();

  fillRound(c, area, 22, PAL.paper);
  strokeRound(c, area, 22, PAL.ink, 2.5);

  const remain = Math.max(0, TOTAL_BAGS - Math.floor(save.bagsFolded));
  const title = remain > 0 ? `还剩 ${formatExact(remain)} 个` : '一百万个袋子全部叠完啦！';
  text(c, title, area.x + area.w / 2, area.y + 34, {
    size: 40,
    color: remain > 0 ? PAL.terracottaDark : PAL.leafDark,
    align: 'center',
    maxWidth: area.w - 36,
  });

  // 双进度条
  const rIdx = currentRoomIndex(save.bagsFolded);
  const room = ROOMS[rIdx] ?? ROOMS[ROOMS.length - 1]!;
  const rProg = roomBagsProgress(save.bagsFolded, rIdx);
  const totalRatio = Math.min(1, save.bagsFolded / TOTAL_BAGS);

  const barW = (area.w - 56) / 2;
  const leftBar: Rect = { x: area.x + 20, y: area.y + 84, w: barW, h: 26 };
  const rightBar: Rect = { x: area.x + 36 + barW, y: area.y + 84, w: barW, h: 26 };

  ui.bar(leftBar, rProg.ratio, room.accentColor);
  text(c, `${room.name} ${Math.floor(rProg.ratio * 100)}%`, leftBar.x + barW / 2, leftBar.y + 13, {
    size: 17,
    color: PAL.ink,
    align: 'center',
    maxWidth: barW - 14,
  });

  ui.bar(rightBar, totalRatio, PAL.leaf);
  text(c, `全屋 ${(totalRatio * 100).toFixed(2)}%`, rightBar.x + barW / 2, rightBar.y + 13, {
    size: 17,
    color: PAL.ink,
    align: 'center',
    maxWidth: barW - 14,
  });

  // 右上角状态短签（2-4字）
  const pills: { label: string; bg: string; fg: string }[] = [];
  if (game.comboCount >= 10) {
    pills.push({ label: '连击×1.2', bg: PAL.gold, fg: PAL.ink });
  } else if (game.comboCount >= 3) {
    pills.push({ label: `${game.comboCount}连击`, bg: PAL.paperDeep, fg: PAL.inkSoft });
  }
  if (snackRemainingSec(save, now) > 0) {
    pills.push({ label: '点心×2', bg: PAL.terracotta, fg: PAL.white });
  }
  if (save.activeTrialTool && save.activeTrialUntil > now) {
    pills.push({ label: '试用中', bg: PAL.plum, fg: PAL.white });
  }
  if (save.discoveredHeirlooms.length > 0) {
    const pct = Math.round((collectionMultiplier(save) - 1) * 100);
    pills.push({ label: `收藏+${pct}%`, bg: PAL.leaf, fg: PAL.white });
  }

  let px = area.x + area.w - 18;
  for (let i = pills.length - 1; i >= 0; i--) {
    const p = pills[i]!;
    const pw = Math.max(78, textWidth(c, p.label, 17) + 20);
    px -= pw;
    if (px < area.x + 16) break;
    fillRound(c, { x: px, y: area.y - 14, w: pw, h: 28 }, 14, p.bg);
    strokeRound(c, { x: px, y: area.y - 14, w: pw, h: 28 }, 14, PAL.ink, 2);
    text(c, p.label, px + pw / 2, area.y, { size: 17, color: p.fg, align: 'center' });
    px -= 8;
  }
}

/** 底栏 4 个标签按钮：家人、工具、收藏、委托。 */
export function drawTabBar(app: App, y: number): void {
  const { ui } = app;
  const w = (750 - 36 - 24) / 4;
  TABS.forEach((tab, idx) => {
    const x = 18 + idx * (w + 8);
    const active = app.activeDrawer === tab.id;
    ui.button(
      `tab-${tab.id}`,
      { x, y, w, h: 88 },
      tab.label,
      active ? 'primary' : 'plain',
      () => app.toggleDrawer(tab.id),
      { size: 28, radius: 18 },
    );
  });
}
