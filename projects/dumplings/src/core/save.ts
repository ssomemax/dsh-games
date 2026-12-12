import type { FillingId, HelperId, QuestKind, TableDecorState, ToolId } from '../config/balance.ts';
import {
  CHECKIN_REWARDS,
  DAILY_QUEST_TEMPLATES,
  FILLINGS,
  HELPERS,
  LANTERN_TARGET,
  MILESTONES,
  OFFLINE_CAPS,
  POWU_TARGET,
  TECHNIQUE,
  TOOLS,
  TOTAL_DUMPLINGS,
  VENUES,
} from '../config/balance.ts';
import { GOODS_COLLECTION } from '../config/goods.ts';
import { beijingDayStamp } from './calendar.ts';

export const SAVE_KEY = 'dumplings/save';
const MAX_NUMBER = 1e300;

export type PlayMode = 'main' | 'powu' | 'lantern';

export interface QuestProgress {
  id: QuestKind;
  progress: number;
  target: number;
  reward: number;
  claimed: boolean;
}

export interface SaveData {
  version: 1;
  dumplingsMade: number;
  nianweiValue: number;
  techniqueLevel: number;
  helperLevels: Record<HelperId, number>;
  toolsOwned: ToolId[];
  selectedFilling: FillingId;
  offlineCapIndex: number;
  discoveredGoods: string[];
  seenVenueClear: number[];
  seenMilestones: number[];
  seenOpening: boolean;
  seenFeast: boolean;
  joinDay: string;
  maxSeenTime: number;
  matCount: number;
  manualDumplingsTotal: number;
  matsCarried: number;
  soundOn: boolean;
  vibrateOn: boolean;
  lastSeen: number;
  offlineSeconds: number;
  dayKey: string;
  soupUsedToday: number;
  soupCooldownUntil: number;
  soupBuffUntil: number;
  relativesUsedToday: number;
  toolTrialsUsed: ToolId[];
  activeTrialTool: ToolId | null;
  activeTrialUntil: number;
  interstitialCount: number;
  lastInterstitialAt: number;
  checkInDays: number;
  lastCheckInDay: string;
  glassesOwned: boolean;
  questsDay: string;
  quests: QuestProgress[];
  labaClaimed: boolean;
  labaBuffUntil: number;
  xiaonianClaimed: boolean;
  tableDecor: TableDecorState;
  powuDumplings: number;
  lanternTangyuan: number;
  visitors: string[];
}

export function localDayStamp(now: number): string {
  return beijingDayStamp(now);
}

export function makeFreshQuests(): QuestProgress[] {
  return DAILY_QUEST_TEMPLATES.map((q) => ({
    id: q.id,
    progress: 0,
    target: q.target,
    reward: q.reward,
    claimed: false,
  }));
}

export function newSave(now: number): SaveData {
  const today = localDayStamp(now);
  return {
    version: 1,
    dumplingsMade: 0,
    nianweiValue: 0,
    techniqueLevel: 0,
    helperLevels: {
      grandma: 0,
      dad: 0,
      aunt: 0,
      zhang: 0,
      volunteers: 0,
      chef: 0,
    },
    toolsOwned: [],
    selectedFilling: 'cabbage_pork',
    offlineCapIndex: 0,
    discoveredGoods: [],
    seenVenueClear: [],
    seenMilestones: [],
    seenOpening: false,
    seenFeast: false,
    joinDay: today,
    maxSeenTime: now,
    matCount: 0,
    manualDumplingsTotal: 0,
    matsCarried: 0,
    soundOn: true,
    vibrateOn: true,
    lastSeen: now,
    offlineSeconds: 0,
    dayKey: today,
    soupUsedToday: 0,
    soupCooldownUntil: 0,
    soupBuffUntil: 0,
    relativesUsedToday: 0,
    toolTrialsUsed: [],
    activeTrialTool: null,
    activeTrialUntil: 0,
    interstitialCount: 0,
    lastInterstitialAt: 0,
    checkInDays: 0,
    lastCheckInDay: '',
    glassesOwned: false,
    questsDay: today,
    quests: makeFreshQuests(),
    labaClaimed: false,
    labaBuffUntil: 0,
    xiaonianClaimed: false,
    tableDecor: { cloth: 0, cutout: 0, lantern: 0 },
    powuDumplings: 0,
    lanternTangyuan: 0,
    visitors: [],
  };
}

type Raw = Record<string, unknown>;
const isObj = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v);
function num(v: unknown, max = MAX_NUMBER): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : 0;
}
const int = (v: unknown, max?: number): number => Math.floor(num(v, max));

const VALID_TOOLS = new Set<string>(TOOLS.map((t) => t.id));
const VALID_FILLINGS = new Set<string>(FILLINGS.map((f) => f.id));
const VALID_GOODS = new Set<string>(GOODS_COLLECTION.map((g) => g.id));
const VALID_MILESTONES = new Set<number>(MILESTONES);

function uniqueStrings<T extends string>(arr: unknown, valid?: Set<string>): T[] {
  if (!Array.isArray(arr)) return [];
  const out: T[] = [];
  for (const item of arr) {
    if (typeof item === 'string' && (!valid || valid.has(item)) && !out.includes(item as T)) {
      out.push(item as T);
    }
  }
  return out;
}

/** 逐字段校验存档：坏字段回退初始值，其余进度保留。 */
export function parseSave(raw: unknown, now: number): SaveData {
  const base = newSave(now);
  let data = raw;
  if (typeof raw === 'string') {
    try {
      data = JSON.parse(raw);
    } catch {
      return base;
    }
  }
  if (!isObj(data) || data.version !== 1) return base;

  base.dumplingsMade = num(data.dumplingsMade, TOTAL_DUMPLINGS);
  base.nianweiValue = num(data.nianweiValue);
  base.techniqueLevel = int(data.techniqueLevel, TECHNIQUE.maxLevel);

  const helpers = isObj(data.helperLevels) ? data.helperLevels : {};
  for (const h of HELPERS) {
    base.helperLevels[h.id] = int(helpers[h.id], h.maxLevel);
  }

  base.toolsOwned = uniqueStrings<ToolId>(data.toolsOwned, VALID_TOOLS);
  base.selectedFilling =
    typeof data.selectedFilling === 'string' && VALID_FILLINGS.has(data.selectedFilling)
      ? (data.selectedFilling as FillingId)
      : 'cabbage_pork';

  base.offlineCapIndex = int(data.offlineCapIndex, OFFLINE_CAPS.length - 1);
  base.discoveredGoods = uniqueStrings<string>(data.discoveredGoods, VALID_GOODS);

  if (Array.isArray(data.seenVenueClear)) {
    const vs: number[] = [];
    for (const v of data.seenVenueClear) {
      if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < VENUES.length && !vs.includes(v)) {
        vs.push(v);
      }
    }
    base.seenVenueClear = vs;
  }

  if (Array.isArray(data.seenMilestones)) {
    const ms: number[] = [];
    for (const m of data.seenMilestones) {
      if (typeof m === 'number' && VALID_MILESTONES.has(m) && !ms.includes(m)) {
        ms.push(m);
      }
    }
    base.seenMilestones = ms;
  }

  base.seenOpening = data.seenOpening === true;
  base.seenFeast = data.seenFeast === true;
  base.joinDay = typeof data.joinDay === 'string' && data.joinDay ? data.joinDay : base.joinDay;
  base.maxSeenTime = Math.max(now, num(data.maxSeenTime));

  base.matCount = int(data.matCount, 99);
  base.manualDumplingsTotal = int(data.manualDumplingsTotal);
  base.matsCarried = int(data.matsCarried);
  base.soundOn = data.soundOn !== false;
  base.vibrateOn = data.vibrateOn !== false;
  base.lastSeen = num(data.lastSeen) || now;

  const maxCapSec = OFFLINE_CAPS[base.offlineCapIndex]!.hours * 3600;
  base.offlineSeconds = num(data.offlineSeconds, maxCapSec);

  base.dayKey = typeof data.dayKey === 'string' && data.dayKey ? data.dayKey : base.dayKey;
  base.soupUsedToday = int(data.soupUsedToday, 50);
  base.soupCooldownUntil = num(data.soupCooldownUntil);
  base.soupBuffUntil = num(data.soupBuffUntil);
  base.relativesUsedToday = int(data.relativesUsedToday, 50);
  base.toolTrialsUsed = uniqueStrings<ToolId>(data.toolTrialsUsed, VALID_TOOLS);
  base.activeTrialTool =
    typeof data.activeTrialTool === 'string' && VALID_TOOLS.has(data.activeTrialTool)
      ? (data.activeTrialTool as ToolId)
      : null;
  base.activeTrialUntil = num(data.activeTrialUntil);
  base.interstitialCount = int(data.interstitialCount, 20);
  base.lastInterstitialAt = num(data.lastInterstitialAt);

  base.checkInDays = int(data.checkInDays, CHECKIN_REWARDS.length);
  base.lastCheckInDay = typeof data.lastCheckInDay === 'string' ? data.lastCheckInDay : '';
  base.glassesOwned = data.glassesOwned === true || base.checkInDays >= CHECKIN_REWARDS.length;
  base.questsDay = typeof data.questsDay === 'string' && data.questsDay ? data.questsDay : base.questsDay;

  if (Array.isArray(data.quests) && data.quests.length === DAILY_QUEST_TEMPLATES.length) {
    base.quests = DAILY_QUEST_TEMPLATES.map((tpl, idx) => {
      const q = data.quests as unknown[];
      const rawQ = isObj(q[idx]) ? (q[idx] as Raw) : {};
      return {
        id: tpl.id,
        progress: int(rawQ.progress, tpl.target),
        target: tpl.target,
        reward: tpl.reward,
        claimed: rawQ.claimed === true,
      };
    });
  }

  base.labaClaimed = data.labaClaimed === true;
  base.labaBuffUntil = num(data.labaBuffUntil);
  base.xiaonianClaimed = data.xiaonianClaimed === true;

  if (isObj(data.tableDecor)) {
    base.tableDecor = {
      cloth: int(data.tableDecor.cloth, 2),
      cutout: int(data.tableDecor.cutout, 2),
      lantern: int(data.tableDecor.lantern, 2),
    };
  }

  base.powuDumplings = num(data.powuDumplings, POWU_TARGET);
  base.lanternTangyuan = num(data.lanternTangyuan, LANTERN_TARGET);
  base.visitors = uniqueStrings<string>(data.visitors).slice(0, 12);

  syncDailyState(base, now);
  return base;
}

/** 跨天重置每日广告计数与每日小委托。 */
export function syncDailyState(save: SaveData, now: number): void {
  const today = localDayStamp(now);
  if (save.dayKey !== today) {
    save.dayKey = today;
    save.soupUsedToday = 0;
    save.relativesUsedToday = 0;
  }
  if (save.questsDay !== today) {
    save.questsDay = today;
    save.quests = makeFreshQuests();
  }
}
