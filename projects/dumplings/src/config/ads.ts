/** 广告位 ID。留空时开发版/体验版弹模拟广告，正式版自动隐藏对应视频入口。 */
export const REWARDED_PLACEMENTS = {
  offline_double: '',
  grandma_soup: '',
  call_relatives: '',
  tool_trial: '',
} as const;

export type RewardedPlacement = keyof typeof REWARDED_PLACEMENTS;

export const INTERSTITIAL_PLACEMENT = 'venue_interstitial';
export const INTERSTITIAL_UNIT_ID = '';

export const PLACEMENT_LABEL: Record<RewardedPlacement | typeof INTERSTITIAL_PLACEMENT, string> = {
  offline_double: '离线收益翻倍',
  grandma_soup: '奶奶的饺子汤（3分钟×2）',
  call_relatives: '喊亲戚来帮忙（30分钟帮手产出）',
  tool_trial: '工具提前试用10分钟',
  venue_interstitial: '搬迁新场地过场插屏',
};

export const AD_LOAD_TIMEOUT_MS = 8000;
