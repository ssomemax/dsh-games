import type { ToolId } from '../config/balance.ts';
import { AD_BALANCE } from '../config/balance.ts';
import type { SaveData } from './save.ts';
import { syncDailyState } from './save.ts';

export function canUseSnack(save: SaveData, now: number): boolean {
  syncDailyState(save, now);
  return (
    save.snackUsedToday < AD_BALANCE.snackDailyLimit &&
    save.snackBuffUntil <= now &&
    save.snackCooldownUntil <= now
  );
}

export function snackRemainingSec(save: SaveData, now: number): number {
  return Math.max(0, Math.ceil((save.snackBuffUntil - now) / 1000));
}

export function snackCooldownSec(save: SaveData, now: number): number {
  return Math.max(0, Math.ceil((save.snackCooldownUntil - now) / 1000));
}

export function canUseHelper(save: SaveData, now: number): boolean {
  syncDailyState(save, now);
  return save.helperUsedToday < AD_BALANCE.helperDailyLimit;
}

export function canTrialTool(save: SaveData, toolId: ToolId, now: number): boolean {
  if (save.toolsOwned.includes(toolId)) return false;
  if (save.toolTrialsUsed.includes(toolId)) return false;
  if (save.activeTrialTool !== null && save.activeTrialUntil > now) return false;
  return true;
}

/** 插屏只在第 3 个房间起（roomIndex >= 2）清空过场弹出，两次间隔不少于 5 分钟。 */
export function shouldShowRoomInterstitial(save: SaveData, clearedRoomIndex: number, now: number): boolean {
  if (clearedRoomIndex < AD_BALANCE.interstitialMinRoom) return false;
  if (save.lastInterstitialAt > 0 && now - save.lastInterstitialAt < AD_BALANCE.interstitialMinGapSec * 1000) {
    return false;
  }
  return true;
}

export function markRoomInterstitialShown(save: SaveData, now: number): void {
  save.lastInterstitialAt = now;
}
