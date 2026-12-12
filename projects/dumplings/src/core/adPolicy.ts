import type { ToolId } from '../config/balance.ts';
import { AD_BALANCE, TOTAL_DUMPLINGS } from '../config/balance.ts';
import { getFestivalState } from './calendar.ts';
import type { SaveData } from './save.ts';
import { syncDailyState } from './save.ts';

export function canUseSoup(save: SaveData, now: number): boolean {
  syncDailyState(save, now);
  return (
    save.soupUsedToday < AD_BALANCE.soupDailyLimit &&
    save.soupBuffUntil <= now &&
    save.soupCooldownUntil <= now
  );
}

export function soupRemainingSec(save: SaveData, now: number): number {
  return Math.max(0, Math.ceil((save.soupBuffUntil - now) / 1000));
}

export function soupCooldownSec(save: SaveData, now: number): number {
  return Math.max(0, Math.ceil((save.soupCooldownUntil - now) / 1000));
}

export function canCallRelatives(save: SaveData, now: number): boolean {
  syncDailyState(save, now);
  return save.relativesUsedToday < AD_BALANCE.relativesDailyLimit;
}

export function canTrialTool(save: SaveData, toolId: ToolId, now: number): boolean {
  if (save.toolsOwned.includes(toolId)) return false;
  if (save.toolTrialsUsed.includes(toolId)) return false;
  if (save.activeTrialTool !== null && save.activeTrialUntil > now) return false;
  return true;
}

/** 插屏只在第 3 个场地起（venueIndex >= 2）搬迁过场弹出，整局最多 4 次，间隔 ≥ 5 分钟；除夕开席和结局期间屏蔽。 */
export function shouldShowVenueInterstitial(
  save: SaveData,
  clearedVenueIndex: number,
  now: number,
): boolean {
  if (clearedVenueIndex < AD_BALANCE.interstitialMinVenue) return false;
  if (save.interstitialCount >= AD_BALANCE.interstitialMaxCount) return false;
  if (save.dumplingsMade >= TOTAL_DUMPLINGS) return false;
  const fest = getFestivalState(now);
  if (fest.isFeastOpen && save.dumplingsMade >= TOTAL_DUMPLINGS) return false;
  if (save.lastInterstitialAt > 0 && now - save.lastInterstitialAt < AD_BALANCE.interstitialMinGapSec * 1000) {
    return false;
  }
  return true;
}

export function markVenueInterstitialShown(save: SaveData, now: number): void {
  save.lastInterstitialAt = now;
  save.interstitialCount += 1;
}
