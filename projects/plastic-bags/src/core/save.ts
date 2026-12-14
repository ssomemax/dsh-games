import type { FamilyId, QuestKind, ToolId } from '../config/balance.ts';
import {
  CHECKIN_REWARDS,
  DAILY_QUEST_TEMPLATES,
  FAMILY,
  MILESTONES,
  OFFLINE_CAPS,
  TECHNIQUE,
  TOOLS,
  TOTAL_BAGS,
} from '../config/balance.ts';
import { COLLECTION } from '../config/collection.ts';
import type { EndingId } from '../config/dialogue.ts';
import { ENDINGS } from '../config/dialogue.ts';

export const SAVE_KEY = 'plastic-bags/save';
const MAX_NUMBER = 1e300;

export interface QuestProgress {
  id: QuestKind;
  progress: number;
  target: number;
  reward: number;
  claimed: boolean;
}

export interface SaveData {
  version: 1;
  bagsFolded: number;
  tidyValue: number;
  techniqueLevel: number;
  familyLevels: Record<FamilyId, number>;
  toolsOwned: ToolId[];
  offlineCapIndex: number;
  discoveredHeirlooms: string[];
  seenRoomClear: number[];
  seenMilestones: number[];
  chosenEndings: EndingId[];
  selectedEnding: EndingId | null;
  boxCount: number;
  manualBagsTotal: number;
  boxesCarried: number;
  soundOn: boolean;
  vibrateOn: boolean;
  lastSeen: number;
  offlineSeconds: number;
  dayKey: string;
  snackUsedToday: number;
  snackCooldownUntil: number;
  snackBuffUntil: number;
  helperUsedToday: number;
  toolTrialsUsed: ToolId[];
  activeTrialTool: ToolId | null;
  activeTrialUntil: number;
  lastInterstitialAt: number;
  checkInDays: number;
  lastCheckInDay: string;
  glassesOwned: boolean;
  questsDay: string;
  quests: QuestProgress[];
}

export function localDayStamp(now: number): string {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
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
    bagsFolded: 0,
    tidyValue: 0,
    techniqueLevel: 0,
    familyLevels: { grandma: 0, grandpa: 0, mom: 0, cousin: 0, auntie: 0 },
    toolsOwned: [],
    offlineCapIndex: 0,
    discoveredHeirlooms: [],
    seenRoomClear: [],
    seenMilestones: [],
    chosenEndings: [],
    selectedEnding: null,
    boxCount: 0,
    manualBagsTotal: 0,
    boxesCarried: 0,
    soundOn: true,
    vibrateOn: true,
    lastSeen: now,
    offlineSeconds: 0,
    dayKey: today,
    snackUsedToday: 0,
    snackCooldownUntil: 0,
    snackBuffUntil: 0,
    helperUsedToday: 0,
    toolTrialsUsed: [],
    activeTrialTool: null,
    activeTrialUntil: 0,
    lastInterstitialAt: 0,
    checkInDays: 0,
    lastCheckInDay: '',
    glassesOwned: false,
    questsDay: today,
    quests: makeFreshQuests(),
  };
}

type Raw = Record<string, unknown>;
const isObj = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v);
function num(v: unknown, max = MAX_NUMBER): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : 0;
}
const int = (v: unknown, max?: number): number => Math.floor(num(v, max));

const VALID_TOOLS = new Set<string>(TOOLS.map((t) => t.id));
const VALID_HEIRLOOMS = new Set<string>(COLLECTION.map((c) => c.id));
const VALID_ENDINGS = new Set<string>(ENDINGS.map((e) => e.id));
const VALID_MILESTONES = new Set<number>(MILESTONES);

function uniqueStrings<T extends string>(arr: unknown, valid: Set<string>): T[] {
  if (!Array.isArray(arr)) return [];
  const out: T[] = [];
  for (const item of arr) {
    if (typeof item === 'string' && valid.has(item) && !out.includes(item as T)) {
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

  base.bagsFolded = num(data.bagsFolded, TOTAL_BAGS);
  base.tidyValue = num(data.tidyValue);
  base.techniqueLevel = int(data.techniqueLevel, TECHNIQUE.maxLevel);

  const fam = isObj(data.familyLevels) ? data.familyLevels : {};
  for (const f of FAMILY) {
    base.familyLevels[f.id] = int(fam[f.id], f.maxLevel);
  }

  base.toolsOwned = uniqueStrings<ToolId>(data.toolsOwned, VALID_TOOLS);
  base.offlineCapIndex = int(data.offlineCapIndex, OFFLINE_CAPS.length - 1);
  base.discoveredHeirlooms = uniqueStrings<string>(data.discoveredHeirlooms, VALID_HEIRLOOMS);

  if (Array.isArray(data.seenRoomClear)) {
    const rooms: number[] = [];
    for (const r of data.seenRoomClear) {
      if (typeof r === 'number' && Number.isInteger(r) && r >= 0 && r < 6 && !rooms.includes(r)) {
        rooms.push(r);
      }
    }
    base.seenRoomClear = rooms;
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

  base.chosenEndings = uniqueStrings<EndingId>(data.chosenEndings, VALID_ENDINGS);
  base.selectedEnding =
    typeof data.selectedEnding === 'string' && VALID_ENDINGS.has(data.selectedEnding)
      ? (data.selectedEnding as EndingId)
      : null;

  base.boxCount = int(data.boxCount, 99);
  base.manualBagsTotal = int(data.manualBagsTotal);
  base.boxesCarried = int(data.boxesCarried);
  base.soundOn = data.soundOn !== false;
  base.vibrateOn = data.vibrateOn !== false;
  base.lastSeen = num(data.lastSeen) || now;

  const maxCapSec = OFFLINE_CAPS[base.offlineCapIndex]!.hours * 3600;
  base.offlineSeconds = num(data.offlineSeconds, maxCapSec);

  base.dayKey = typeof data.dayKey === 'string' && data.dayKey ? data.dayKey : base.dayKey;
  base.snackUsedToday = int(data.snackUsedToday, 50);
  base.snackCooldownUntil = num(data.snackCooldownUntil);
  base.snackBuffUntil = num(data.snackBuffUntil);
  base.helperUsedToday = int(data.helperUsedToday, 50);
  base.toolTrialsUsed = uniqueStrings<ToolId>(data.toolTrialsUsed, VALID_TOOLS);
  base.activeTrialTool =
    typeof data.activeTrialTool === 'string' && VALID_TOOLS.has(data.activeTrialTool)
      ? (data.activeTrialTool as ToolId)
      : null;
  base.activeTrialUntil = num(data.activeTrialUntil);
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

  syncDailyState(base, now);
  return base;
}

/** 跨天重置每日广告计数与外婆的每日小委托。 */
export function syncDailyState(save: SaveData, now: number): void {
  const today = localDayStamp(now);
  if (save.dayKey !== today) {
    save.dayKey = today;
    save.snackUsedToday = 0;
    save.helperUsedToday = 0;
  }
  if (save.questsDay !== today) {
    save.questsDay = today;
    save.quests = makeFreshQuests();
  }
}
