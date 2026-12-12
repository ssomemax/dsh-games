import type { App } from '../app.ts';
import {
  MIN_OFFLINE_POPUP_SECONDS,
  TABLE_DECOR_NAMES,
  VENUES,
} from '../config/balance.ts';
import type { GoodsDef } from '../config/goods.ts';
import { FEAST_REVEAL, OPENING_VOICE, VENUE_STORIES } from '../config/dialogue.ts';
import { getFestivalState } from '../core/calendar.ts';
import { offlineEstimate } from '../core/economy.ts';
import { formatCountdownLong, formatDuration, formatExact, formatNumber } from '../core/format.ts';
import { drawHelper } from '../render/characters.ts';
import type { Rect } from '../render/draw.ts';
import { PAL, fillRound, line, oval, strokeRound, text } from '../render/draw.ts';
import { drawGoodsIcon } from '../render/goods.ts';

export type ModalState =
  | { kind: 'opening' }
  | { kind: 'offline' }
  | { kind: 'goods'; item: GoodsDef }
  | { kind: 'venue_clear'; venueIndex: number }
  | { kind: 'milestone'; count: number }
  | { kind: 'festival_laba' }
  | { kind: 'festival_xiaonian' }
  | { kind: 'feast_waiting' }
  | { kind: 'feast_open' }
  | { kind: 'side_clear'; mode: 'powu' | 'lantern' }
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

/** 弹窗优先级：开场语音 -> 离线回归 -> 队列中的节日/年货/场地/开席弹窗。 */
export function drawModal(app: App): void {
  const { game } = app;
  const { save } = game;

  if (!save.seenOpening) {
    drawOpeningModal(app);
    return;
  }

  if (save.offlineSeconds >= MIN_OFFLINE_POPUP_SECONDS && offlineEstimate(save).dumplings > 0) {
    drawOfflineModal(app);
    return;
  }

  const modal = app.modal;
  if (!modal) return;

  switch (modal.kind) {
    case 'goods':
      drawGoodsModal(app, modal.item);
      break;
    case 'venue_clear':
      drawVenueClearModal(app, modal.venueIndex);
      break;
    case 'milestone':
      drawMilestoneModal(app, modal.count);
      break;
    case 'festival_laba':
      drawLabaModal(app);
      break;
    case 'festival_xiaonian':
      drawXiaonianModal(app);
      break;
    case 'feast_waiting':
      drawFeastWaitingModal(app);
      break;
    case 'feast_open':
      drawFeastOpenModal(app);
      break;
    case 'side_clear':
      drawSideClearModal(app, modal.mode);
      break;
  }
}

function drawOpeningModal(app: App): void {
  const { ui } = app;
  const c = ui.c;
  const r = centeredCard(app, 580, OPENING_VOICE.dateLabel, PAL.red);

  drawHelper(c, 'grandma', 375, r.y + 150, { t: app.clock * 2, scale: 1.25 });
  fillRound(c, { x: r.x + 48, y: r.y + 216, w: r.w - 96, h: 52 }, 26, PAL.leaf);
  text(c, `${OPENING_VOICE.speaker}  ▶ 58"`, 375, r.y + 242, {
    size: 21,
    color: PAL.white,
    align: 'center',
  });

  fillRound(c, { x: r.x + 34, y: r.y + 286, w: r.w - 68, h: 156 }, 16, PAL.paperDeep);
  drawWrapped(c, OPENING_VOICE.text, 375, r.y + 324, r.w - 110, 23, PAL.ink);

  ui.button('open-ok', { x: r.x + 80, y: r.y + 468, w: r.w - 160, h: 84 }, '拿起擀面杖', 'primary', () => {
    app.dismissOpening();
  }, { size: 30 });
}

function drawOfflineModal(app: App): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const est = offlineEstimate(save);
  const r = centeredCard(app, 520, '大家一直在帮忙包', PAL.leaf);

  drawHelper(c, 'grandma', 375, r.y + 152, { t: app.clock * 2, scale: 1.25 });
  text(c, `你不在的 ${formatDuration(save.offlineSeconds)}`, 375, r.y + 236, {
    size: 25,
    color: PAL.inkSoft,
    align: 'center',
  });
  text(c, `奶奶她们包了 ${formatExact(est.dumplings)} 个饺子`, 375, r.y + 282, {
    size: 30,
    color: PAL.ink,
    align: 'center',
    maxWidth: 600,
  });
  text(c, `年味值 +${formatNumber(est.nianwei)}`, 375, r.y + 332, {
    size: 32,
    color: PAL.redDark,
    align: 'center',
  });

  const by = r.y + 392;
  if (app.ads.canReward('offline_double')) {
    ui.button('off-ad', { x: r.x + 28, y: by, w: 366, h: 96 }, '看视频翻倍', 'ad', () => void app.watchOfflineDouble(), {
      size: 28,
      sub: `共收 ${formatExact(est.dumplings * 2)} 个`,
    });
    ui.button('off-ok', { x: r.x + 412, y: by, w: 226, h: 96 }, '收下', 'primary', () => app.claimOffline(1), {
      size: 30,
    });
  } else {
    ui.button('off-ok', { x: r.x + 40, y: by, w: 586, h: 96 }, '收下', 'primary', () => app.claimOffline(1), {
      size: 32,
    });
  }
}

function drawGoodsModal(app: App, item: GoodsDef): void {
  const { ui } = app;
  const c = ui.c;
  const r = centeredCard(app, 480, '场地里翻出年货！', PAL.goldDark);

  fillRound(c, { x: 315, y: r.y + 112, w: 120, h: 120 }, 24, PAL.paperDeep);
  strokeRound(c, { x: 315, y: r.y + 112, w: 120, h: 120 }, 24, PAL.ink, 2.5);
  drawGoodsIcon(c, item.icon, 375, r.y + 172, 2.1);

  text(c, item.name, 375, r.y + 266, { size: 30, color: PAL.ink, align: 'center', maxWidth: 600 });
  drawWrapped(c, item.caption, 375, r.y + 312, 560, 22, PAL.inkSoft);
  text(c, '年味值永久 +2%', 375, r.y + 356, { size: 24, color: PAL.leafDark, align: 'center' });

  ui.button('goods-ok', { x: r.x + 90, y: r.y + 382, w: 486, h: 78 }, '摆进年货册', 'primary', () => app.dismissModal(), {
    size: 28,
  });
}

function drawVenueClearModal(app: App, venueIndex: number): void {
  const { ui } = app;
  const c = ui.c;
  const story = VENUE_STORIES[venueIndex] ?? VENUE_STORIES[0]!;
  const venue = VENUES[venueIndex] ?? VENUES[0]!;
  const isFinal = venueIndex >= VENUES.length - 1;
  const r = centeredCard(app, 610, story.title, venue.accentColor);

  drawHelper(c, 'grandma', 375, r.y + 146, { t: app.clock * 2, scale: 1.25, graduated: true });
  drawWrapped(c, story.joke, 375, r.y + 228, 570, 24, PAL.ink);
  fillRound(c, { x: r.x + 32, y: r.y + 286, w: r.w - 64, h: 112 }, 16, PAL.paperDeep);
  drawWrapped(c, story.memory, 375, r.y + 324, 540, 22, PAL.redDark);

  text(c, venue.unlockNote, 375, r.y + 432, { size: 24, color: PAL.leafDark, align: 'center', maxWidth: 600 });

  const by = r.y + 478;
  ui.button('vc-share', { x: r.x + 28, y: by, w: 230, h: 92 }, '发拜年卡', 'plain', () => app.openGreetingCard('venue_clear'), {
    size: 26,
  });
  ui.button(
    'vc-next',
    { x: r.x + 276, y: by, w: 362, h: 92 },
    isFinal ? '看开席时间' : '搬去大场地',
    'primary',
    () => void app.confirmVenueClear(venueIndex),
    { size: 28 },
  );
}

function drawMilestoneModal(app: App, count: number): void {
  const { ui } = app;
  const c = ui.c;
  const r = centeredCard(app, 450, '家族群喜报！', PAL.red);

  text(c, `已包完 ${formatExact(count)} 个饺子`, 375, r.y + 150, {
    size: 34,
    color: PAL.redDark,
    align: 'center',
    maxWidth: 600,
  });
  text(c, '晒给家族群里看看，奶奶嘴上说少心里可美了！', 375, r.y + 216, {
    size: 22,
    color: PAL.inkSoft,
    align: 'center',
    weight: 'normal',
    maxWidth: 580,
  });

  const by = r.y + 318;
  ui.button('ms-share', { x: r.x + 28, y: by, w: 270, h: 92 }, '发家族群', 'plain', () => app.openGreetingCard('milestone'), {
    size: 28,
  });
  ui.button('ms-ok', { x: r.x + 316, y: by, w: 322, h: 92 }, '接着包', 'primary', () => app.dismissModal(), {
    size: 30,
  });
}

function drawLabaModal(app: App): void {
  const { ui } = app;
  const c = ui.c;
  const r = centeredCard(app, 440, '今日腊八 · 喝碗腊八粥', PAL.red);

  oval(c, 375, r.y + 165, 68, 36, '#A96B3E');
  oval(c, 375, r.y + 154, 58, 22, '#6A412F');
  oval(c, 355, r.y + 152, 8, 5, '#D64B38');
  oval(c, 392, r.y + 156, 8, 5, '#E4A83B');

  text(c, '腊八蒜泡好了，先喝碗热粥暖暖手！', 375, r.y + 240, { size: 24, color: PAL.ink, align: 'center', maxWidth: 580 });
  text(c, '免费赠送 3 分钟全员速度 ×2', 375, r.y + 284, { size: 22, color: PAL.leafDark, align: 'center' });

  ui.button('laba-ok', { x: r.x + 90, y: r.y + 332, w: 486, h: 78 }, '喝下腊八粥', 'primary', () => app.claimLaba(), {
    size: 28,
  });
}

function drawXiaonianModal(app: App): void {
  const { ui } = app;
  const c = ui.c;
  const r = centeredCard(app, 460, '小年扫房子！', PAL.redDark);

  fillRound(c, { x: 315, y: r.y + 112, w: 120, h: 120 }, 24, PAL.paperDeep);
  drawGoodsIcon(c, 'sweep_broom', 375, r.y + 172, 2.0);
  text(c, '从柜子后面扫出一把小年扫尘小福扫！', 375, r.y + 270, { size: 24, color: PAL.ink, align: 'center', maxWidth: 590 });
  text(c, '年味值永久 +2%', 375, r.y + 314, { size: 23, color: PAL.leafDark, align: 'center' });

  ui.button('xn-ok', { x: r.x + 90, y: r.y + 354, w: 486, h: 78 }, '收下福扫', 'primary', () => app.claimXiaonian(), {
    size: 28,
  });
}

function drawFeastWaitingModal(app: App): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const fest = getFestivalState(app.now());
  const r = centeredCard(app, 620, '一亿已备齐 · 静候开席', PAL.red);

  text(c, `距除夕晚上八点全服开席：${formatCountdownLong(fest.msToFeast)}`, 375, r.y + 120, {
    size: 25,
    color: PAL.redDark,
    align: 'center',
    maxWidth: 600,
  });
  text(c, '等待开席期间，先帮广场大桌换套喜庆摆设：', 375, r.y + 162, {
    size: 20,
    color: PAL.inkSoft,
    align: 'center',
    weight: 'normal',
  });

  const rows: { key: 'cloth' | 'cutout' | 'lantern'; label: string; names: readonly string[] }[] = [
    { key: 'cloth', label: '台布', names: TABLE_DECOR_NAMES.cloth },
    { key: 'cutout', label: '窗花', names: TABLE_DECOR_NAMES.cutout },
    { key: 'lantern', label: '灯笼', names: TABLE_DECOR_NAMES.lantern },
  ];

  rows.forEach((row, idx) => {
    const ry = r.y + 204 + idx * 96;
    fillRound(c, { x: r.x + 28, y: ry, w: r.w - 56, h: 80 }, 16, PAL.paperDeep);
    text(c, row.label, r.x + 50, ry + 40, { size: 22, color: PAL.ink });
    const bw = 156;
    row.names.forEach((nm, nIdx) => {
      const bx = r.x + 124 + nIdx * (bw + 12);
      const selected = save.tableDecor[row.key] === nIdx;
      ui.button(`dec-${row.key}-${nIdx}`, { x: bx, y: ry + 14, w: bw, h: 52 }, nm, selected ? 'primary' : 'plain', () => {
        app.setDecor(row.key, nIdx);
      }, { size: 19, radius: 12 });
    });
  });

  const by = r.y + 510;
  ui.button('fw-share', { x: r.x + 28, y: by, w: 260, h: 82 }, '晒倒计时海报', 'plain', () => app.openCountdownCard(), { size: 24 });
  ui.button('fw-ok', { x: r.x + 308, y: by, w: 330, h: 82 }, '先去逛逛', 'primary', () => app.dismissModal(), { size: 26 });
}

function drawFeastOpenModal(app: App): void {
  const { ui } = app;
  const c = ui.c;
  const fest = getFestivalState(app.now());
  const r = centeredCard(app, 700, FEAST_REVEAL.title, PAL.redDark);

  drawWrapped(c, FEAST_REVEAL.grandmaSecret, 375, r.y + 114, 590, 24, PAL.redDark);

  // 冷链车队去向清单
  const boxR: Rect = { x: r.x + 28, y: r.y + 198, w: r.w - 56, h: 256 };
  fillRound(c, boxR, 18, PAL.paperDeep);
  strokeRound(c, boxR, 18, PAL.goldDark, 2);

  // 小冷链车动画
  const truckX = boxR.x + 36 + ((app.clock * 48) % (boxR.w - 150));
  fillRound(c, { x: truckX, y: boxR.y + 16, w: 68, h: 30 }, 6, '#DFEEF0');
  fillRound(c, { x: truckX + 68, y: boxR.y + 24, w: 22, h: 22 }, 4, PAL.red);
  oval(c, truckX + 16, boxR.y + 48, 6, 6, PAL.ink);
  oval(c, truckX + 76, boxR.y + 48, 6, 6, PAL.ink);
  line(c, [boxR.x + 20, boxR.y + 55, boxR.x + boxR.w - 20, boxR.y + 55], PAL.muteDark, 2);

  FEAST_REVEAL.destinations.forEach((d, idx) => {
    text(c, `• ${d}`, boxR.x + 24, boxR.y + 84 + idx * 42, {
      size: 20,
      color: PAL.ink,
      maxWidth: boxR.w - 48,
    });
  });

  if (fest.isShousuiWindow) {
    text(c, `守岁零点倒计时：${formatCountdownLong(fest.msToMidnight)}`, 375, r.y + 488, {
      size: 22,
      color: PAL.red,
      align: 'center',
    });
  } else {
    drawWrapped(c, FEAST_REVEAL.closing, 375, r.y + 480, 580, 21, PAL.inkSoft);
  }

  const by = r.y + 572;
  ui.button('feast-share', { x: r.x + 28, y: by, w: 294, h: 92 }, '分享全家福海报', 'leaf', () => app.openEndingPoster(), {
    size: 25,
  });
  ui.button('feast-ok', { x: r.x + 340, y: by, w: 298, h: 92 }, '开吃团圆饭！', 'primary', () => app.confirmFeastOpen(), {
    size: 26,
  });
}

function drawSideClearModal(app: App, mode: 'powu' | 'lantern'): void {
  const { ui } = app;
  const c = ui.c;
  const isPowu = mode === 'powu';
  const r = centeredCard(app, 440, isPowu ? '破五小灶吃得香！' : '元宵汤圆滚圆圆！', PAL.red);

  drawHelper(c, 'grandma', 375, r.y + 152, { t: app.clock * 2, scale: 1.2, graduated: true });
  text(
    c,
    isPowu ? '初五吃饺子迎福气，十万个小灶全下锅啦！' : '十五闹元宵，奶奶笑着说：“明年咱们还包！”',
    375,
    r.y + 258,
    { size: 24, color: PAL.ink, align: 'center', maxWidth: 590 },
  );

  ui.button('side-ok', { x: r.x + 110, y: r.y + 332, w: 446, h: 78 }, '回到主广场', 'primary', () => {
    app.dismissModal();
    app.switchPlayMode('main');
  }, { size: 28 });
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
