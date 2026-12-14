import {
  FAMILY,
  FAMILY_GRADUATION_LEVEL,
  FAMILY_GRADUATION_MULT,
  FOLDS_PER_BAG,
  HOLD_TAPS_PER_SEC,
  OFFLINE_CAPS,
  ROOMS,
  TOOLS,
  TOTAL_BAGS,
} from '../src/config/balance.ts';
import * as E from '../src/core/economy.ts';
import { accrueOffline, claimOffline, createGame, stepGame } from '../src/core/game.ts';
import { newSave } from '../src/core/save.ts';

export interface SimLogEntry {
  roomName: string;
  day: number;
  onlineMinutes: number;
  wallHours: number;
}

export interface SimResult {
  rooms: SimLogEntry[];
  endDay: number;
  endOnlineMinutes: number;
  endWallHours: number;
  techniqueLevel: number;
  familyLevels: number[];
  toolsOwned: number;
  offlineCapHours: number;
  tapRate: number;
  familyRate: number;
}

/** 模拟每天 3 次、每次 8 分钟（间隔 4/8/12 小时）、贪心按性价比购买升级的通关曲线。 */
export function simulatePlaythrough(adDoubleOffline: boolean, sessionMin = 8): SimResult {
  let now = new Date(2026, 11, 12, 8, 0, 0).getTime();
  const startNow = now;
  const save = newSave(now);
  const g = createGame(save, 42);
  const gapsHours = [4, 8, 12];
  const roomsLog: SimLogEntry[] = [];
  let recordedRoom = 0;
  let onlineSec = 0;
  let sessionIdx = 0;

  const greedyShop = (t: number): void => {
    while (true) {
      const options: { score: number; run: () => boolean }[] = [];
      const tm = E.toolMultiplier(save, t);

      if (!E.isTechniqueMaxed(save)) {
        const c = E.techniqueCost(save.techniqueLevel);
        const gainPerSec = (tm * HOLD_TAPS_PER_SEC) / FOLDS_PER_BAG;
        options.push({
          score: (gainPerSec * 0.25) / c,
          run: () => E.buyTechnique(save),
        });
      }

      for (const f of FAMILY) {
        if (!E.isFamilyUnlocked(save, f)) continue;
        const lv = save.familyLevels[f.id];
        if (lv >= f.maxLevel) continue;
        const c = E.familyUpgradeCost(f, lv);
        const m = (k: number): number => (k >= FAMILY_GRADUATION_LEVEL ? FAMILY_GRADUATION_MULT : 1);
        const deltaRate = tm * f.baseRate * ((lv + 1) * m(lv + 1) - lv * m(lv));
        options.push({
          score: deltaRate / c,
          run: () => E.buyFamily(save, f.id),
        });
      }

      for (const tool of TOOLS) {
        if (!save.toolsOwned.includes(tool.id) && E.isToolUnlocked(save, tool.id)) {
          options.push({
            score: 1e9,
            run: () => E.buyTool(save, tool.id),
          });
        }
      }

      const nextCap = E.nextOfflineCap(save);
      if (nextCap) {
        const famRate = E.totalFamilyRate(save, t);
        options.push({
          score: (famRate * 0.06) / nextCap.cost,
          run: () => E.buyOfflineCap(save),
        });
      }

      options.sort((a, b) => b.score - a.score);
      let bought = false;
      for (const opt of options) {
        if (opt.score >= 1e8 && !opt.run()) break; // 攒钱买刚解锁的新工具
        if (opt.run()) {
          bought = true;
          break;
        }
      }
      if (!bought) break;
    }
  };

  const flushRoomLogs = (): void => {
    while (recordedRoom < ROOMS.length && save.bagsFolded >= ROOMS[recordedRoom]!.cumulative - 1e-6) {
      const wallHours = (now - startNow) / 3600_000;
      roomsLog.push({
        roomName: ROOMS[recordedRoom]!.name,
        day: Math.floor(wallHours / 24) + 1,
        onlineMinutes: onlineSec / 60,
        wallHours,
      });
      recordedRoom += 1;
    }
  };

  while (save.bagsFolded < TOTAL_BAGS && (now - startNow) / 3600_000 < 24 * 30) {
    const secs = Math.round(sessionMin * 60);
    for (let s = 0; s < secs && save.bagsFolded < TOTAL_BAGS; s++) {
      now += 1000;
      onlineSec += 1;
      stepGame(g, 1, now, true);
      g.events.length = 0;
      if (s % 5 === 0) greedyShop(now);
      flushRoomLogs();
    }
    if (save.bagsFolded >= TOTAL_BAGS) break;

    const gapH = gapsHours[sessionIdx % gapsHours.length]!;
    sessionIdx += 1;
    save.lastSeen = now;
    now += gapH * 3600_000;
    accrueOffline(save, now);
    claimOffline(g, adDoubleOffline ? 2 : 1);
    g.events.length = 0;
    greedyShop(now);
    flushRoomLogs();
  }

  const endWallHours = (now - startNow) / 3600_000;
  return {
    rooms: roomsLog,
    endDay: Math.floor(endWallHours / 24) + 1,
    endOnlineMinutes: onlineSec / 60,
    endWallHours,
    techniqueLevel: save.techniqueLevel,
    familyLevels: FAMILY.map((f) => save.familyLevels[f.id]),
    toolsOwned: save.toolsOwned.length,
    offlineCapHours: OFFLINE_CAPS[save.offlineCapIndex]!.hours,
    tapRate: (E.foldsPerTap(save, now) * HOLD_TAPS_PER_SEC) / FOLDS_PER_BAG,
    familyRate: E.totalFamilyRate(save, now),
  };
}
