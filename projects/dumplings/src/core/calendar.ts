/** 2027 春节真实日历（统一按北京时间 UTC+8 判定，消除客户端时区误差）。 */

const BJ_OFFSET_MS = 8 * 3600_000;

/** 2027-02-05 20:00:00 UTC+8（除夕全服同步开席时刻） */
export const FEAST_OPEN_MS = Date.UTC(2027, 1, 5, 12, 0, 0);
/** 2027-02-06 00:00:00 UTC+8（正月初一零点） */
export const NEW_YEAR_MIDNIGHT_MS = Date.UTC(2027, 1, 5, 16, 0, 0);

export interface FestivalState {
  dayStamp: string;
  lunarLabel: string;
  isLaba: boolean;
  isXiaonian: boolean;
  isChunyun: boolean;
  isNye: boolean;
  isFeastOpen: boolean;
  isShousuiWindow: boolean; // 除夕 20:00 ~ 24:00 守岁倒计时窗口
  isChuyi: boolean;
  isNewYearPeriod: boolean; // 初一到元宵（拜年卡切为“新年好”）
  isPowuDay: boolean; // 2027-02-10 破五小灶
  isLanternDay: boolean; // 2027-02-20 元宵搓汤圆
  daysToNye: number;
  msToFeast: number;
  msToMidnight: number;
}

export function beijingDayStamp(nowMs: number): string {
  const d = new Date(nowMs + BJ_OFFSET_MS);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const LUNAR_LABELS: Record<string, string> = {
  '2027-01-08': '腊月初一',
  '2027-01-15': '腊八节',
  '2027-01-30': '北方小年 · 廿三',
  '2027-01-31': '南方小年 · 廿四',
  '2027-02-01': '腊月廿五 · 春运',
  '2027-02-02': '腊月廿六 · 春运',
  '2027-02-03': '腊月廿七 · 春运',
  '2027-02-04': '腊月廿八 · 春运',
  '2027-02-05': '除夕 · 腊月廿九',
  '2027-02-06': '正月初一 · 新春',
  '2027-02-10': '正月初五 · 破五',
  '2027-02-20': '正月十五 · 元宵',
};

export function isFeastOpen(nowMs: number): boolean {
  return nowMs >= FEAST_OPEN_MS;
}

export function msUntilFeast(nowMs: number): number {
  return Math.max(0, FEAST_OPEN_MS - nowMs);
}

export function getCalendarProductionMultiplier(nowMs: number): number {
  return beijingDayStamp(nowMs) === '2027-02-05' ? 2 : 1;
}

export function getFestivalState(nowMs: number): FestivalState {
  const dayStamp = beijingDayStamp(nowMs);
  const isLaba = dayStamp === '2027-01-15';
  const isXiaonian = dayStamp === '2027-01-30' || dayStamp === '2027-01-31';
  const isChunyun = dayStamp >= '2027-02-01' && dayStamp <= '2027-02-04';
  const isNye = dayStamp === '2027-02-05';
  const feastOpen = isFeastOpen(nowMs);
  const isShousuiWindow = nowMs >= FEAST_OPEN_MS && nowMs < NEW_YEAR_MIDNIGHT_MS;
  const isChuyi = dayStamp === '2027-02-06';
  const isNewYearPeriod = dayStamp >= '2027-02-06' && dayStamp <= '2027-02-20';
  const isPowuDay = dayStamp === '2027-02-10';
  const isLanternDay = dayStamp === '2027-02-20';

  const nyeDayStartMs = Date.UTC(2027, 1, 5, -8, 0, 0); // 2027-02-05 00:00:00+08:00
  const bjMidnightMs =
    Math.floor((nowMs + BJ_OFFSET_MS) / 86400_000) * 86400_000 - BJ_OFFSET_MS;
  const daysToNye = Math.max(0, Math.round((nyeDayStartMs - bjMidnightMs) / 86400_000));

  return {
    dayStamp,
    lunarLabel: LUNAR_LABELS[dayStamp] ?? (daysToNye > 0 && daysToNye <= 30 ? `距除夕 ${daysToNye} 天` : '备年货中'),
    isLaba,
    isXiaonian,
    isChunyun,
    isNye,
    isFeastOpen: feastOpen,
    isShousuiWindow,
    isChuyi,
    isNewYearPeriod,
    isPowuDay,
    isLanternDay,
    daysToNye,
    msToFeast: msUntilFeast(nowMs),
    msToMidnight: Math.max(0, NEW_YEAR_MIDNIGHT_MS - nowMs),
  };
}
