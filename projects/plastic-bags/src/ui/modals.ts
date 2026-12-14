import type { App } from '../app.ts';
import { MIN_OFFLINE_POPUP_SECONDS, ROOMS } from '../config/balance.ts';
import type { HeirloomDef } from '../config/collection.ts';
import type { EndingId } from '../config/dialogue.ts';
import { BASEMENT_LETTER, ENDINGS, ROOM_STORIES } from '../config/dialogue.ts';
import { offlineEstimate } from '../core/economy.ts';
import { formatDuration, formatExact, formatNumber } from '../core/format.ts';
import { drawCharacter } from '../render/characters.ts';
import type { Rect } from '../render/draw.ts';
import { PAL, fillRound, strokeRound, text } from '../render/draw.ts';
import { drawHeirloomIcon } from '../render/heirlooms.ts';

export type ModalState =
  | { kind: 'offline' }
  | { kind: 'heirloom'; item: HeirloomDef }
  | { kind: 'room_clear'; roomIndex: number }
  | { kind: 'milestone'; count: number }
  | { kind: 'ending'; chosen: EndingId | null }
  | null;

function centeredCard(app: App, height: number, title: string, color: string): Rect {
  const { ui } = app;
  ui.layer();
  ui.dim(0.62);
  const y = Math.max(ui.top + 16, ui.top + (ui.bottom - ui.top - height) / 2);
  const r: Rect = { x: 42, y, w: 666, h: height };
  ui.card(r, title, color);
  return r;
}

/** 弹窗队列按优先级绘制（离线 -> 结局 -> 房间过场 -> 里程碑 -> 老物件）。 */
export function drawModal(app: App): void {
  const { game } = app;
  const { save } = game;

  // 离线回归卡（离线 >= 5 分钟且确实攒了袋子）
  if (save.offlineSeconds >= MIN_OFFLINE_POPUP_SECONDS && offlineEstimate(save).bags > 0) {
    drawOfflineModal(app);
    return;
  }

  const modal = app.modal;
  if (!modal) return;

  switch (modal.kind) {
    case 'heirloom':
      drawHeirloomModal(app, modal.item);
      break;
    case 'room_clear':
      drawRoomClearModal(app, modal.roomIndex);
      break;
    case 'milestone':
      drawMilestoneModal(app, modal.count);
      break;
    case 'ending':
      drawEndingModal(app, modal.chosen);
      break;
  }
}

function drawOfflineModal(app: App): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const est = offlineEstimate(save);
  const r = centeredCard(app, 520, '大家一直在帮忙叠', PAL.leaf);

  drawCharacter(c, 'grandma', 375, r.y + 152, { t: app.clock * 2, scale: 1.25 });
  text(c, `你不在的 ${formatDuration(save.offlineSeconds)}`, 375, r.y + 236, {
    size: 25,
    color: PAL.inkSoft,
    align: 'center',
  });
  text(c, `外婆她们叠了 ${formatExact(est.bags)} 个袋子`, 375, r.y + 282, {
    size: 32,
    color: PAL.ink,
    align: 'center',
    maxWidth: 600,
  });
  text(c, `整理值 +${formatNumber(est.tidy)}`, 375, r.y + 332, {
    size: 34,
    color: PAL.terracottaDark,
    align: 'center',
  });

  const by = r.y + 392;
  if (app.ads.canReward('offline_double')) {
    ui.button('off-ad', { x: r.x + 28, y: by, w: 366, h: 96 }, '看视频翻倍', 'ad', () => void app.watchOfflineDouble(), {
      size: 30,
      sub: `共收 ${formatExact(est.bags * 2)} 个`,
    });
    ui.button('off-ok', { x: r.x + 412, y: by, w: 226, h: 96 }, '收下', 'primary', () => app.claimOffline(1), {
      size: 32,
    });
  } else {
    ui.button('off-ok', { x: r.x + 40, y: by, w: 586, h: 96 }, '收下', 'primary', () => app.claimOffline(1), {
      size: 34,
    });
  }
}

function drawHeirloomModal(app: App, item: HeirloomDef): void {
  const { ui } = app;
  const c = ui.c;
  const r = centeredCard(app, 480, '袋山里翻出老物件！', PAL.goldDark);

  fillRound(c, { x: 315, y: r.y + 112, w: 120, h: 120 }, 24, PAL.paperDeep);
  strokeRound(c, { x: 315, y: r.y + 112, w: 120, h: 120 }, 24, PAL.ink, 2.5);
  drawHeirloomIcon(c, item.icon, 375, r.y + 172, 2.1);

  text(c, `${item.name}（${item.year}）`, 375, r.y + 266, { size: 30, color: PAL.ink, align: 'center', maxWidth: 600 });
  drawWrapped(c, item.caption, 375, r.y + 312, 560, 22, PAL.inkSoft);
  text(c, '整理值永久 +2%', 375, r.y + 356, { size: 24, color: PAL.leafDark, align: 'center' });

  ui.button('heir-ok', { x: r.x + 90, y: r.y + 382, w: 486, h: 78 }, '收进收藏册', 'primary', () => app.dismissModal(), {
    size: 28,
  });
}

function drawRoomClearModal(app: App, roomIndex: number): void {
  const { ui } = app;
  const c = ui.c;
  const story = ROOM_STORIES[roomIndex] ?? ROOM_STORIES[0]!;
  const room = ROOMS[roomIndex] ?? ROOMS[0]!;
  const isFinal = roomIndex >= ROOMS.length - 1;
  const r = centeredCard(app, 610, story.title, room.accentColor);

  drawCharacter(c, 'grandma', 375, r.y + 146, { t: app.clock * 2, scale: 1.25, graduated: true });
  drawWrapped(c, story.joke, 375, r.y + 228, 570, 24, PAL.ink);
  fillRound(c, { x: r.x + 32, y: r.y + 286, w: r.w - 64, h: 112 }, 16, PAL.paperDeep);
  drawWrapped(c, story.memory, 375, r.y + 324, 540, 22, PAL.terracottaDark);

  text(c, room.unlockNote, 375, r.y + 432, { size: 25, color: PAL.leafDark, align: 'center', maxWidth: 600 });

  const by = r.y + 478;
  ui.button('rc-share', { x: r.x + 28, y: by, w: 230, h: 92 }, '发家族群', 'plain', () => app.openShareCard('room_clear'), {
    size: 28,
  });
  ui.button(
    'rc-next',
    { x: r.x + 276, y: by, w: 362, h: 92 },
    isFinal ? '看外婆的纸条' : '搬进下一间',
    'primary',
    () => void app.confirmRoomClear(roomIndex),
    { size: 30 },
  );
}

function drawMilestoneModal(app: App, count: number): void {
  const { ui } = app;
  const c = ui.c;
  const r = centeredCard(app, 450, '叠袋里程碑！', PAL.terracotta);

  text(c, `已替外婆叠完 ${formatExact(count)} 个`, 375, r.y + 150, {
    size: 34,
    color: PAL.terracottaDark,
    align: 'center',
    maxWidth: 600,
  });
  text(c, '家里看着宽敞了一大截，晒出去给亲戚看看！', 375, r.y + 216, {
    size: 23,
    color: PAL.inkSoft,
    align: 'center',
    weight: 'normal',
    maxWidth: 580,
  });

  const by = r.y + 318;
  ui.button('ms-share', { x: r.x + 28, y: by, w: 270, h: 92 }, '发家族群', 'plain', () => app.openShareCard('milestone'), {
    size: 28,
  });
  ui.button('ms-ok', { x: r.x + 316, y: by, w: 322, h: 92 }, '继续叠', 'primary', () => app.dismissModal(), {
    size: 30,
  });
}

function drawEndingModal(app: App, chosen: EndingId | null): void {
  const { ui } = app;
  const c = ui.c;

  if (!chosen) {
    const r = centeredCard(app, 780, '一百万个，全部清空！', PAL.terracotta);
    drawWrapped(c, BASEMENT_LETTER, 375, r.y + 124, 580, 24, PAL.terracottaDark);
    text(c, '这一百万个小三角，你想怎么处理？', 375, r.y + 206, { size: 25, color: PAL.ink, align: 'center' });

    ENDINGS.forEach((e, idx) => {
      const cardY = r.y + 240 + idx * 168;
      const cr: Rect = { x: r.x + 26, y: cardY, w: r.w - 52, h: 150 };
      fillRound(c, cr, 18, PAL.paperDeep);
      strokeRound(c, cr, 18, e.accent, 2.5);
      text(c, `${e.title} · ${e.tag}`, cr.x + 20, cr.y + 36, { size: 26, color: e.accent });
      drawWrapped(c, e.desc, cr.x + (cr.w - 170) / 2 + 12, cr.y + 84, cr.w - 196, 19, PAL.inkSoft);
      ui.button(`end-${e.id}`, { x: cr.x + cr.w - 154, y: cr.y + 42, w: 138, h: 68 }, '选这个', 'primary', () => {
        app.chooseEnding(e.id);
      }, { size: 24, radius: 14 });
    });
    return;
  }

  const def = ENDINGS.find((e) => e.id === chosen) ?? ENDINGS[0]!;
  const r = centeredCard(app, 640, `结局 · ${def.title}`, def.accent);
  drawCharacter(c, 'grandma', 235, r.y + 178, { t: app.clock * 1.5, scale: 1.1, graduated: true });
  drawCharacter(c, 'grandpa', 330, r.y + 178, { t: app.clock * 1.5 + 1, scale: 1.0 });
  drawCharacter(c, 'mom', 425, r.y + 178, { t: app.clock * 1.5 + 2, scale: 1.0 });
  drawCharacter(c, 'cousin', 515, r.y + 178, { t: app.clock * 1.5 + 3, scale: 1.0 });

  text(c, def.posterCaption, 375, r.y + 276, { size: 27, color: def.accent, align: 'center', maxWidth: 590 });
  drawWrapped(c, def.desc, 375, r.y + 340, 560, 22, PAL.inkSoft);
  text(c, BASEMENT_LETTER, 375, r.y + 424, { size: 20, color: PAL.terracottaDark, align: 'center', maxWidth: 580 });

  const by = r.y + 468;
  ui.button('ep-share', { x: r.x + 28, y: by, w: 290, h: 78 }, '分享结局海报', 'leaf', () => app.openEndingPoster(def), {
    size: 26,
  });
  ui.button('ep-other', { x: r.x + 338, y: by, w: 300, h: 78 }, '回看别的结局', 'plain', () => app.resetEndingChoice(), {
    size: 26,
  });
  ui.button('ep-close', { x: r.x + 170, y: by + 90, w: 326, h: 64 }, '留在这个干净的家', 'primary', () => app.dismissModal(), {
    size: 24,
  });
}

function drawWrapped(
  c: CanvasRenderingContext2D,
  str: string,
  cx: number,
  topY: number,
  maxWidth: number,
  size: number,
  color: string,
): void {
  c.font = `normal ${size}px "PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif`;
  const lines: string[] = [];
  let cur = '';
  for (const ch of str) {
    if (c.measureText(cur + ch).width > maxWidth) {
      lines.push(cur);
      cur = ch;
    } else {
      cur += ch;
    }
  }
  if (cur) lines.push(cur);
  lines.slice(0, 3).forEach((ln, i) => {
    text(c, ln, cx, topY + i * (size + 8), { size, color, align: 'center', weight: 'normal' });
  });
}

export function drawWaiting(app: App): void {
  app.ui.layer();
  app.ui.dim(0.52);
  text(app.ui.c, '正在打开视频…', 375, app.ui.height / 2, { size: 34, color: PAL.white, align: 'center' });
}
