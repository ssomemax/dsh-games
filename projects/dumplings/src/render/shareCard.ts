import { TOTAL_DUMPLINGS, VENUES } from '../config/balance.ts';
import { MAIN_GOODS_COUNT } from '../config/goods.ts';
import { FEAST_REVEAL } from '../config/dialogue.ts';
import { getFestivalState } from '../core/calendar.ts';
import { currentVenueIndex } from '../core/economy.ts';
import { formatExact } from '../core/format.ts';
import type { SaveData } from '../core/save.ts';
import type { OffscreenSurface, Platform } from '../platform/types.ts';
import { drawHelper } from './characters.ts';
import { PAL, drawDumplingIcon, fillRound, line, oval, strokeRound, text } from './draw.ts';

/** 拜年进度卡 / 初一新年好模板（600×440）。分享严格不给任何游戏内奖励。 */
export function renderGreetingCard(platform: Platform, save: SaveData, now: number): OffscreenSurface | null {
  const surface = platform.createOffscreenCanvas(600, 440);
  if (!surface) return null;
  const c = surface.ctx;
  const fest = getFestivalState(now);
  const made = Math.floor(save.dumplingsMade);
  const venue = VENUES[currentVenueIndex(made)] ?? VENUES[VENUES.length - 1]!;
  const isNewYear = fest.isNewYearPeriod;

  c.fillStyle = isNewYear ? '#A82920' : PAL.wall;
  c.fillRect(0, 0, 600, 440);
  fillRound(c, { x: 16, y: 16, w: 568, h: 408 }, 22, PAL.paper);
  strokeRound(c, { x: 16, y: 16, w: 568, h: 408 }, 22, PAL.red, 4);

  fillRound(c, { x: 34, y: 34, w: 224, h: 42 }, 21, PAL.red);
  text(c, isNewYear ? '新年好 · 一亿个饺子' : '包完一亿个饺子', 146, 55, {
    size: 20,
    color: PAL.gold,
    align: 'center',
  });

  text(c, `我们家已经包了 ${formatExact(made)} 个饺子`, 36, 114, {
    size: 28,
    color: PAL.ink,
    maxWidth: 528,
  });
  text(c, isNewYear ? '祝家族群里人人团圆、吃嘛嘛香！' : '奶奶还嫌少，快来搭把手！', 36, 162, {
    size: 25,
    color: PAL.redDark,
    maxWidth: 528,
  });
  text(c, `当前场地：${venue.name} · 已集年货 ${save.discoveredGoods.length}/${MAIN_GOODS_COUNT} 件`, 36, 204, {
    size: 19,
    color: PAL.inkSoft,
    maxWidth: 528,
  });

  fillRound(c, { x: 36, y: 236, w: 528, h: 162 }, 16, venue.wallColor);
  c.fillStyle = venue.floorColor;
  c.fillRect(36, 356, 528, 42);
  drawHelper(c, 'grandma', 110, 336, { t: 0, scale: 1.05, graduated: true });
  for (let i = 0; i < 6; i++) {
    drawDumplingIcon(c, 220 + i * 54, 344 - (i % 2) * 16, 17, '#D64B38', PAL.white, i === 5 ? 'coin' : 'normal');
  }
  return surface;
}

/** 除夕倒计时海报（600×440）。 */
export function renderCountdownCard(platform: Platform, save: SaveData, now: number): OffscreenSurface | null {
  const surface = platform.createOffscreenCanvas(600, 440);
  if (!surface) return null;
  const c = surface.ctx;
  const fest = getFestivalState(now);
  const made = Math.floor(save.dumplingsMade);
  const remain = Math.max(0, TOTAL_DUMPLINGS - made);

  c.fillStyle = '#92231B';
  c.fillRect(0, 0, 600, 440);
  fillRound(c, { x: 18, y: 18, w: 564, h: 404 }, 22, PAL.paper);
  strokeRound(c, { x: 18, y: 18, w: 564, h: 404 }, 22, PAL.gold, 4);

  fillRound(c, { x: 36, y: 36, w: 238, h: 42 }, 21, PAL.red);
  text(c, '除夕夜八点准时开席', 155, 57, { size: 20, color: PAL.gold, align: 'center' });

  const dayStr = fest.daysToNye > 0 ? `距离除夕开席还有 ${fest.daysToNye} 天` : '今晚八点全服一起开席！';
  text(c, dayStr, 36, 114, { size: 32, color: PAL.redDark, maxWidth: 528 });
  text(
    c,
    remain > 0 ? `我们家还差 ${formatExact(remain)} 个饺子` : '一亿个已备齐，只等八点下锅！',
    36,
    166,
    { size: 26, color: PAL.ink, maxWidth: 528 },
  );

  fillRound(c, { x: 36, y: 224, w: 528, h: 170 }, 16, '#FBE9CE');
  drawHelper(c, 'grandma', 120, 328, { t: 0, scale: 1.0 });
  drawHelper(c, 'dad', 210, 328, { t: 0, scale: 0.95 });
  drawHelper(c, 'aunt', 300, 328, { t: 0, scale: 0.95 });
  drawHelper(c, 'zhang', 390, 328, { t: 0, scale: 0.95 });
  drawHelper(c, 'volunteers', 480, 328, { t: 0, scale: 0.95 });
  return surface;
}

/** 除夕开席全家福 + 冷链车队结局海报（600×440）。 */
export function renderEndingPoster(platform: Platform): OffscreenSurface | null {
  const surface = platform.createOffscreenCanvas(600, 440);
  if (!surface) return null;
  const c = surface.ctx;

  c.fillStyle = '#8F2119';
  c.fillRect(0, 0, 600, 440);
  fillRound(c, { x: 18, y: 18, w: 564, h: 404 }, 22, PAL.paper);
  strokeRound(c, { x: 18, y: 18, w: 564, h: 404 }, 22, PAL.gold, 5);

  fillRound(c, { x: 38, y: 36, w: 226, h: 40 }, 20, PAL.red);
  text(c, '一亿个饺子 · 除夕开席', 151, 56, { size: 19, color: PAL.gold, align: 'center' });

  text(c, '每个回不了家的人，都该有一碗。', 38, 110, { size: 28, color: PAL.redDark, maxWidth: 524 });
  text(c, FEAST_REVEAL.closing, 38, 152, { size: 19, color: PAL.inkSoft, weight: 'normal', maxWidth: 524 });

  // 冷链车队剪影 + 全家福
  fillRound(c, { x: 38, y: 190, w: 524, h: 204 }, 16, '#F7E9CE');
  c.fillStyle = '#6D6875';
  c.fillRect(38, 344, 524, 50);
  line(c, [58, 369, 542, 369], '#FCE59B', 3);

  // 两辆冷链车
  for (const cx of [140, 370]) {
    fillRound(c, { x: cx, y: 300, w: 94, h: 44 }, 6, '#F2F7F8');
    strokeRound(c, { x: cx, y: 300, w: 94, h: 44 }, 6, '#4B7894', 2);
    fillRound(c, { x: cx + 94, y: 314, w: 30, h: 30 }, 5, PAL.red);
    oval(c, cx + 22, 346, 9, 9, PAL.ink);
    oval(c, cx + 104, 346, 9, 9, PAL.ink);
    text(c, '暖心冷链', cx + 47, 322, { size: 14, color: '#375A70', align: 'center' });
  }

  drawHelper(c, 'grandma', 100, 268, { t: 0, scale: 0.88, graduated: true });
  drawHelper(c, 'dad', 180, 268, { t: 0, scale: 0.84 });
  drawHelper(c, 'aunt', 260, 268, { t: 0, scale: 0.84 });
  drawHelper(c, 'zhang', 340, 268, { t: 0, scale: 0.84 });
  drawHelper(c, 'volunteers', 420, 268, { t: 0, scale: 0.84 });
  drawHelper(c, 'chef', 500, 268, { t: 0, scale: 0.84 });
  return surface;
}
