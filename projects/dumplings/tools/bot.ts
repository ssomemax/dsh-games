import {
  HELPERS,
  HOLD_TAPS_PER_SEC,
  OFFLINE_CAPS,
  STEPS_PER_DUMPLING,
  TOOLS,
  TOTAL_DUMPLINGS,
  VENUES,
} from '../src/config/balance.ts';
import * as E from '../src/core/economy.ts';
import { accrueOffline, claimOffline, createGame, stepGame } from '../src/core/game.ts';
import { newSave } from '../src/core/save.ts';

export interface SimLogEntry {
  venueName: string;
  day: number;
  onlineMinutes: number;
  wallHours: number;
}

export interface SimResult {
  venues: SimLogEntry[];
  endDay: number;
  endOnlineMinutes: number;
  endWallHours: number;
  techniqueLevel: number;
  helperLevels: number[];
  toolsOwned: number;
  offlineCapHours: number;
  tapRate: number;
  helperRate: number;
}

/** 模拟每天 3 次、每次 8 分钟（间隔 4/8/12 小时）、按性价比贪心购买的通关曲线。 */
export function simulatePlaythrough(adDoubleOffline: boolean, sessionMin = 8): SimResult {
  let now = Date.UTC(2027, 0, 16, 0, 0, 0); // 2027-01-16 08:00+08:00（基线节奏不含除夕×2）
  const startNow = now;
  const save = newSave(now);
  save.seenOpening = true;
  const g = createGame(save, 42);
  const gapsHours = [4, 8, 12];
  const venuesLog: SimLogEntry[] = [];
  let recordedVenue = 0;
  let onlineSec = 0;
  let sessionIdx = 0;

  const greedyShop = (t: number): void => {
    while (true) {
      const options: { score: number; run: () => boolean }[] = [];
      const tm = E.toolMultiplier(save, t) * E.fillingMultiplier(save.dumplingsMade);

      if (!E.isTechniqueMaxed(save)) {
        const c = E.techniqueCost(save.techniqueLevel);
        const gainPerSec = (tm * HOLD_TAPS_PER_SEC) / STEPS_PER_DUMPLING;
        options.push({
          score: (gainPerSec * 0.25) / c,
          run: () => E.buyTechnique(save),
        });
      }

      for (const h of HELPERS) {
        if (!E.isHelperUnlocked(save, h)) continue;
        const lv = save.helperLevels[h.id];
        if (lv >= h.maxLevel) continue;
        const c = E.helperUpgradeCost(h, lv);
        const deltaRate =
          tm *
          h.baseRate *
          ((lv + 1) * E.graduationMultiplier(lv + 1) - lv * E.graduationMultiplier(lv));
        options.push({
          score: deltaRate / c,
          run: () => E.buyHelper(save, h.id),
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
        const hr = E.totalHelperRate(save, t);
        options.push({
          score: (hr * 0.06) / nextCap.cost,
          run: () => E.buyOfflineCap(save),
        });
      }

      options.sort((a, b) => b.score - a.score);
      let bought = false;
      for (const opt of options) {
        if (opt.score >= 1e8 && !opt.run()) break;
        if (opt.run()) {
          bought = true;
          break;
        }
      }
      if (!bought) break;
    }
  };

  const flushVenueLogs = (): void => {
    while (recordedVenue < VENUES.length && save.dumplingsMade >= VENUES[recordedVenue]!.cumulative - 1e-6) {
      const wallHours = (now - startNow) / 3600_000;
      venuesLog.push({
        venueName: VENUES[recordedVenue]!.name,
        day: Math.floor(wallHours / 24) + 1,
        onlineMinutes: onlineSec / 60,
        wallHours,
      });
      recordedVenue += 1;
    }
  };

  while (save.dumplingsMade < TOTAL_DUMPLINGS && (now - startNow) / 3600_000 < 24 * 30) {
    const secs = Math.round(sessionMin * 60);
    for (let s = 0; s < secs && save.dumplingsMade < TOTAL_DUMPLINGS; s++) {
      now += 1000;
      onlineSec += 1;
      stepGame(g, 1, now, true);
      g.events.length = 0;
      if (s % 5 === 0) greedyShop(now);
      flushVenueLogs();
    }
    if (save.dumplingsMade >= TOTAL_DUMPLINGS) break;

    const gapH = gapsHours[sessionIdx % gapsHours.length]!;
    sessionIdx += 1;
    save.lastSeen = now;
    now += gapH * 3600_000;
    accrueOffline(save, now);
    claimOffline(g, adDoubleOffline ? 2 : 1, now);
    g.events.length = 0;
    greedyShop(now);
    flushVenueLogs();
  }

  const endWallHours = (now - startNow) / 3600_000;
  return {
    venues: venuesLog,
    endDay: Math.floor(endWallHours / 24) + 1,
    endOnlineMinutes: onlineSec / 60,
    endWallHours,
    techniqueLevel: save.techniqueLevel,
    helperLevels: HELPERS.map((h) => save.helperLevels[h.id]),
    toolsOwned: save.toolsOwned.length,
    offlineCapHours: OFFLINE_CAPS[save.offlineCapIndex]!.hours,
    tapRate: (E.stepsPerTap(save, now) * HOLD_TAPS_PER_SEC) / STEPS_PER_DUMPLING,
    helperRate: E.totalHelperRate(save, now),
  };
}
