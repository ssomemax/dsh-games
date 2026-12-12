import type { Platform } from '../platform/types.ts';

/** 微信后台事件埋点表。上线前需在公众平台登记同名事件与字段。 */
export interface AnalyticsEvents {
  session_start: { dumplings: number; venue: number; join_day: string };
  venue_clear: { venue: number; dumplings: number };
  goods_find: { id: string; count: number };
  ad_show: { placement: string };
  ad_complete: { placement: string };
  ad_fail: { placement: string };
  share_card: { kind: string; dumplings: number };
  offline_return: { seconds: number; dumplings: number; doubled: number };
  nye_feast: { online_at_feast: number; dumplings: number };
}

export class Analytics {
  readonly recent: { event: string; data: Record<string, string | number> }[] = [];
  private platform: Platform;

  constructor(platform: Platform) {
    this.platform = platform;
  }

  track<K extends keyof AnalyticsEvents>(event: K, data: AnalyticsEvents[K]): void {
    const flat: Record<string, string | number> = {};
    for (const [k, v] of Object.entries(data)) {
      flat[k] = typeof v === 'number' ? Math.round(v) : v;
    }
    this.recent.push({ event, data: flat });
    if (this.recent.length > 100) this.recent.shift();
    this.platform.report(event, flat);
  }
}
