import type { Platform } from '../platform/types.ts';

/** 打点事件与字段。事件名和字段名要在微信公众平台「数据分析 - 事件管理」里先登记。 */
export interface AnalyticsEvents {
  run_start: { run_no: number; gold_shovel: number; start_depth: number };
  run_cashout: RunEnd;
  run_collapse: RunEnd;
  ad_show: { placement: string };
  ad_complete: { placement: string };
  ad_fail: { placement: string };
  move_house: { moves: number; prints: number; best_depth: number };
  offline_return: { seconds: number; coins: number };
}
interface RunEnd {
  run_no: number; depth: number; duration: number; coins: number; lost: number; quake: number; held: number;
}

export class Analytics {
  /** 最近的事件，供浏览器调试和测试查看 */
  readonly recent: { event: string; data: Record<string, string | number> }[] = [];
  private platform: Platform;
  constructor(platform: Platform) { this.platform = platform; }

  track<K extends keyof AnalyticsEvents>(event: K, data: AnalyticsEvents[K]): void {
    const flat: Record<string, string | number> = {};
    for (const [k, v] of Object.entries(data)) flat[k] = typeof v === 'number' ? Math.round(v) : v;
    this.recent.push({ event, data: flat });
    if (this.recent.length > 100) this.recent.shift();
    this.platform.report(event, flat);
  }
}
