/**
 * 广告位 ID。上线前在微信公众平台「流量主」里创建广告位，把 ID 填到这里。
 * 留空时：开发版 / 体验版弹出模拟广告，方便走流程；正式版隐藏对应入口，不会白送奖励。
 */
export const REWARDED_PLACEMENTS = {
  settle_double: '',
  hold_roof: '',
  offline_double: '',
  gold_shovel: '',
};
export type RewardedPlacement = keyof typeof REWARDED_PLACEMENTS;

export const INTERSTITIAL_PLACEMENT = 'settle_interstitial';
export const INTERSTITIAL_UNIT_ID = '';

export const PLACEMENT_LABEL: Record<RewardedPlacement | typeof INTERSTITIAL_PLACEMENT, string> = {
  settle_double: '结算翻倍',
  hold_roof: '撑住洞顶',
  offline_double: '离线双份',
  gold_shovel: '金铲子',
  settle_interstitial: '结算插屏',
};

/** 广告拉取超过这个时间算失败，玩家不会卡在等待里 */
export const AD_LOAD_TIMEOUT_MS = 8000;
