import { BALANCE } from '../config/balance.ts';
import type { SaveData } from './save.ts';

/** 插屏：前 3 局不出；之后每 3 局最多一次；本次结算刚看过激励视频也不出。 */
export function shouldShowInterstitial(save: SaveData, watchedRewarded: boolean): boolean {
  const { interstitialEvery, interstitialFreeRuns } = BALANCE.ads;
  return !watchedRewarded
    && save.runsTotal > interstitialFreeRuns
    && save.runsSinceInterstitial >= interstitialEvery;
}

export function markInterstitialShown(save: SaveData): void {
  save.runsSinceInterstitial = 0;
}
