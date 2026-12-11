import type { PerkId, UpgradeId } from '../config/balance.ts';
import { BALANCE, PERKS, UPGRADES } from '../config/balance.ts';

export const SAVE_KEY = 'mole-crew/save';
const MAX_NUMBER = 1e300;

export interface SaveData {
  version: 1;
  coins: number;
  upgrades: Record<UpgradeId, number>;
  prints: number;
  perks: Record<PerkId, number>;
  moves: number;
  /** 当前花园的最深纪录与单局最高收入，搬家后清零 */
  bestDepth: number;
  bestRunCoins: number;
  /** 历史最深，搬家不清 */
  recordDepth: number;
  runsTotal: number;
  runsSinceInterstitial: number;
  goldShovelDay: string;
  goldShovelReady: boolean;
  tutorialDone: boolean;
  soundOn: boolean;
  lastSeen: number;
  /** 已攒下、还没领取的离线秒数 */
  offlineSeconds: number;
  /** 进行中的一局已经运回窝的价值；游戏被杀掉后下次打开补发 */
  unfinishedBanked: number;
}

export function newSave(now: number): SaveData {
  return {
    version: 1,
    coins: 0,
    upgrades: { dig: 0, crew: 0, carry: 0, brace: 0, value: 0 },
    prints: 0,
    perks: { yield: 0, start: 0, alarm: 0 },
    moves: 0,
    bestDepth: 0,
    bestRunCoins: 0,
    recordDepth: 0,
    runsTotal: 0,
    runsSinceInterstitial: 0,
    goldShovelDay: '',
    goldShovelReady: false,
    tutorialDone: false,
    soundOn: true,
    lastSeen: now,
    offlineSeconds: 0,
    unfinishedBanked: 0,
  };
}

type Raw = Record<string, unknown>;
const isObject = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v);

function num(v: unknown, max = MAX_NUMBER): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : 0;
}
const int = (v: unknown, max?: number): number => Math.floor(num(v, max));

/** 读档：逐字段校验。存档损坏的字段回到初始值，其余进度保留。 */
export function parseSave(raw: unknown, now: number): SaveData {
  const base = newSave(now);
  let data = raw;
  if (typeof raw === 'string') {
    try { data = JSON.parse(raw); } catch { return base; }
  }
  if (!isObject(data) || data.version !== 1) return base;
  const up = isObject(data.upgrades) ? data.upgrades : {};
  const pk = isObject(data.perks) ? data.perks : {};
  for (const u of UPGRADES) base.upgrades[u.id] = int(up[u.id], u.max);
  for (const p of PERKS) base.perks[p.id] = int(pk[p.id], p.max);
  base.coins = num(data.coins);
  base.prints = int(data.prints);
  base.moves = int(data.moves);
  base.bestDepth = num(data.bestDepth);
  base.bestRunCoins = num(data.bestRunCoins);
  base.recordDepth = Math.max(num(data.recordDepth), base.bestDepth);
  base.runsTotal = int(data.runsTotal);
  base.runsSinceInterstitial = int(data.runsSinceInterstitial);
  base.goldShovelDay = typeof data.goldShovelDay === 'string' ? data.goldShovelDay : '';
  base.goldShovelReady = data.goldShovelReady === true;
  base.tutorialDone = data.tutorialDone === true;
  base.soundOn = data.soundOn !== false;
  base.lastSeen = num(data.lastSeen) || now;
  base.offlineSeconds = num(data.offlineSeconds, BALANCE.offline.capSeconds);
  base.unfinishedBanked = num(data.unfinishedBanked);
  return base;
}
