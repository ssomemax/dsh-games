/** 广告位 ID。留空时开发版/体验版弹模拟广告，正式版自动隐藏对应视频入口。 */
export const REWARDED_PLACEMENTS = {
  offline_double: '',
  grandma_snack: '',
  call_helper: '',
  tool_trial: '',
} as const;

export type RewardedPlacement = keyof typeof REWARDED_PLACEMENTS;

export const INTERSTITIAL_PLACEMENT = 'room_interstitial';
export const INTERSTITIAL_UNIT_ID = '';

export const PLACEMENT_LABEL: Record<RewardedPlacement | typeof INTERSTITIAL_PLACEMENT, string> = {
  offline_double: '离线收益翻倍',
  grandma_snack: '外婆的点心（3分钟×2）',
  call_helper: '请外援（30分钟家人产出）',
  tool_trial: '工具提前试用10分钟',
  room_interstitial: '清空房间过场插屏',
};

export const AD_LOAD_TIMEOUT_MS = 8000;
