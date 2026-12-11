import type { RewardedPlacement } from '../config/ads.ts';
import { INTERSTITIAL_PLACEMENT, INTERSTITIAL_UNIT_ID, PLACEMENT_LABEL, REWARDED_PLACEMENTS } from '../config/ads.ts';
import type { AdOutcome, Platform } from '../platform/types.ts';
import type { Analytics } from './analytics.ts';

export class Ads {
  private platform: Platform;
  private analytics: Analytics;
  constructor(platform: Platform, analytics: Analytics) {
    this.platform = platform;
    this.analytics = analytics;
  }

  /** 正式版没配广告位、或微信版本太低时返回 false，界面据此隐藏入口 */
  canReward(placement: RewardedPlacement): boolean {
    return REWARDED_PLACEMENTS[placement] ? this.platform.supportsRewarded : !this.platform.isRelease;
  }

  reward(placement: RewardedPlacement): Promise<AdOutcome> {
    const id = REWARDED_PLACEMENTS[placement];
    return this.run(placement, (shown) => id
      ? this.platform.showRewarded(id, shown)
      : this.platform.showMockAd(PLACEMENT_LABEL[placement], shown));
  }

  /** 插屏失败对玩家无感，直接继续 */
  interstitial(): Promise<AdOutcome> {
    if (!INTERSTITIAL_UNIT_ID && this.platform.isRelease) return Promise.resolve('failed');
    return this.run(INTERSTITIAL_PLACEMENT, (shown) => INTERSTITIAL_UNIT_ID
      ? this.platform.showInterstitial(INTERSTITIAL_UNIT_ID, shown)
      : this.platform.showMockAd(PLACEMENT_LABEL[INTERSTITIAL_PLACEMENT], shown));
  }

  private async run(placement: string, show: (onShown: () => void) => Promise<AdOutcome>): Promise<AdOutcome> {
    const outcome = await show(() => this.analytics.track('ad_show', { placement }));
    if (outcome === 'done') this.analytics.track('ad_complete', { placement });
    if (outcome === 'failed') this.analytics.track('ad_fail', { placement });
    return outcome;
  }
}
