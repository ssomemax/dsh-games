import { ROOMS, TOTAL_BAGS } from '../config/balance.ts';
import type { EndingDef } from '../config/dialogue.ts';
import { BASEMENT_LETTER } from '../config/dialogue.ts';
import { currentRoomIndex } from '../core/economy.ts';
import { formatExact } from '../core/format.ts';
import type { SaveData } from '../core/save.ts';
import type { OffscreenSurface, Platform } from '../platform/types.ts';
import { drawCharacter } from './characters.ts';
import { PAL, fillRound, oval, poly, strokeRound, text } from './draw.ts';

/** 现画里程碑 / 进度分享卡（600×440）。分享和邀请不给任何游戏内奖励。 */
export function renderProgressShareCard(platform: Platform, save: SaveData): OffscreenSurface | null {
  const surface = platform.createOffscreenCanvas(600, 440);
  if (!surface) return null;
  const c = surface.ctx;
  const folded = Math.floor(save.bagsFolded);
  const remain = Math.max(0, TOTAL_BAGS - folded);
  const room = ROOMS[currentRoomIndex(folded)] ?? ROOMS[ROOMS.length - 1]!;

  c.fillStyle = PAL.wall;
  c.fillRect(0, 0, 600, 440);
  fillRound(c, { x: 16, y: 16, w: 568, h: 408 }, 22, PAL.paper);
  strokeRound(c, { x: 16, y: 16, w: 568, h: 408 }, 22, PAL.ink, 4);

  fillRound(c, { x: 34, y: 34, w: 230, h: 44 }, 22, PAL.terracotta);
  text(c, '一百万个塑料袋', 149, 56, { size: 22, color: PAL.white, align: 'center' });

  text(c, `我替外婆叠了 ${formatExact(folded)} 个`, 40, 118, { size: 32, color: PAL.ink, maxWidth: 520 });
  text(c, `还剩 ${formatExact(remain)} 个`, 40, 168, { size: 40, color: PAL.terracotta, maxWidth: 520 });
  text(c, `正在清理：${room.name} · 已收集 ${save.discoveredHeirlooms.length}/30 件老物件`, 40, 214, {
    size: 20,
    color: PAL.inkSoft,
    maxWidth: 520,
  });

  // 下半部分：简化袋子山 + 外婆
  fillRound(c, { x: 38, y: 244, w: 524, h: 150 }, 16, room.wallColor);
  c.fillStyle = room.floorColor;
  c.fillRect(38, 354, 524, 40);
  const ratio = Math.max(0.08, remain / TOTAL_BAGS);
  poly(c, [170, 354, 340, 354 - 95 * ratio, 510, 354], '#EFE3CA', PAL.ink, 2.5);
  oval(c, 340, 340, 34, 14, '#FFFDF7');
  oval(c, 388, 344, 28, 12, '#FCECD2');
  drawCharacter(c, 'grandma', 112, 326, { t: 0, scale: 1.05 });

  return surface;
}

/** 现画结局纪念海报（600×440）。 */
export function renderEndingPoster(platform: Platform, ending: EndingDef): OffscreenSurface | null {
  const surface = platform.createOffscreenCanvas(600, 440);
  if (!surface) return null;
  const c = surface.ctx;

  c.fillStyle = '#F3E8D0';
  c.fillRect(0, 0, 600, 440);
  fillRound(c, { x: 18, y: 18, w: 564, h: 404 }, 22, PAL.paper);
  strokeRound(c, { x: 18, y: 18, w: 564, h: 404 }, 22, ending.accent, 5);

  fillRound(c, { x: 40, y: 36, w: 196, h: 42 }, 21, ending.accent);
  text(c, `结局 · ${ending.title}`, 138, 57, { size: 22, color: PAL.white, align: 'center' });

  text(c, '1,000,000 个塑料袋全部叠完！', 40, 114, { size: 30, color: PAL.ink, maxWidth: 520 });
  text(c, ending.posterCaption, 40, 158, { size: 22, color: PAL.terracottaDark, maxWidth: 520 });
  text(c, BASEMENT_LETTER, 40, 206, { size: 19, color: PAL.inkSoft, weight: 'normal', maxWidth: 520 });

  fillRound(c, { x: 40, y: 248, w: 520, h: 146 }, 16, '#F7EBD2');
  drawCharacter(c, 'grandma', 125, 336, { t: 0, scale: 1.05, graduated: true });
  drawCharacter(c, 'grandpa', 210, 336, { t: 0, scale: 0.95 });
  drawCharacter(c, 'mom', 290, 336, { t: 0, scale: 0.95 });
  drawCharacter(c, 'cousin', 370, 336, { t: 0, scale: 0.95 });
  drawCharacter(c, 'auntie', 455, 336, { t: 0, scale: 0.95 });

  return surface;
}
