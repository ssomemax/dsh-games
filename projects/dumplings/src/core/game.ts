import type { HelperId, TableDecorState, ToolId } from '../config/balance.ts';
import {
  AD_BALANCE,
  CHECKIN_REWARDS,
  FEEL,
  HELPERS,
  HELPER_GRADUATION_LEVELS,
  HOLD_TAPS_PER_SEC,
  LANTERN_TARGET,
  MAT_CAPACITY,
  MAX_TAPS_PER_SEC,
  MILESTONES,
  POWU_TARGET,
  STEPS_PER_DUMPLING,
  TOTAL_DUMPLINGS,
  VENUES,
} from '../config/balance.ts';
import type { GoodsDef } from '../config/goods.ts';
import { GOODS_COLLECTION } from '../config/goods.ts';
import { COIN_BLESSINGS, FILLING_QUOTES, GENERAL_QUOTES } from '../config/dialogue.ts';
import { canCallRelatives, canTrialTool, canUseSoup } from './adPolicy.ts';
import { getFestivalState } from './calendar.ts';
import {
  buyHelper,
  currentFillingDef,
  currentVenueIndex,
  goodsMultiplier,
  isAllMade,
  offlineCapSeconds,
  offlineEstimate,
  relativesBurstNianwei,
  stepsPerTap,
  syncHelperUnlocks,
  totalHelperRate,
  venueProgress,
} from './economy.ts';
import type { Rng } from './rng.ts';
import { mulberry32 } from './rng.ts';
import type { PlayMode, SaveData } from './save.ts';
import { localDayStamp, syncDailyState } from './save.ts';

export type GameEvent =
  | { type: 'step'; stage: number }
  | { type: 'dumpling_done'; count: number; nianwei: number; isCoin: boolean; isIngot: boolean; combo: number }
  | { type: 'mat_full'; totalMats: number }
  | { type: 'goods'; item: GoodsDef }
  | { type: 'milestone'; count: number }
  | { type: 'venue_clear'; venueIndex: number }
  | { type: 'helper_graduate'; id: HelperId; level: number }
  | { type: 'feast_open' }
  | { type: 'feast_waiting' }
  | { type: 'festival_laba' }
  | { type: 'festival_xiaonian' }
  | { type: 'side_clear'; mode: 'powu' | 'lantern' };

export interface GameState {
  save: SaveData;
  rng: Rng;
  mode: PlayMode;
  stepProgress: number;
  comboCount: number;
  comboTimer: number;
  autoAccumulator: number;
  autoTickTimer: number;
  holdAccumulator: number;
  tapTimestamps: number[];
  events: GameEvent[];
  quoteText: string;
  quoteTimer: number;
  carryTimer: number;
  nextIsIngot: boolean;
}

const QUOTE_INTERVAL_SEC = 7.5;

export function pickGrandmaQuote(g: GameState): string {
  const pool = FILLING_QUOTES[g.save.selectedFilling] ?? GENERAL_QUOTES;
  const useGeneral = g.rng() < 0.35;
  const list = useGeneral ? GENERAL_QUOTES : pool;
  return list[Math.floor(g.rng() * list.length)] ?? GENERAL_QUOTES[0]!;
}

export function createGame(save: SaveData, seed = 2027): GameState {
  syncHelperUnlocks(save);
  const rng = mulberry32(seed);
  const g: GameState = {
    save,
    rng,
    mode: 'main',
    stepProgress: 0,
    comboCount: 0,
    comboTimer: 0,
    autoAccumulator: 0,
    autoTickTimer: 0,
    holdAccumulator: 0,
    tapTimestamps: [],
    events: [],
    quoteText: '',
    quoteTimer: QUOTE_INTERVAL_SEC,
    carryTimer: 0,
    nextIsIngot: false,
  };
  g.quoteText = pickGrandmaQuote(g);
  return g;
}

export function currentStepStage(g: GameState): number {
  const ratio = Math.min(0.999, Math.max(0, g.stepProgress / STEPS_PER_DUMPLING));
  return Math.floor(ratio * STEPS_PER_DUMPLING); // 0: 擀皮, 1: 放馅, 2: 捏褶
}

function updateQuestProgress(save: SaveData, id: 'make_manual' | 'mat_full', delta: number): void {
  const q = save.quests.find((item) => item.id === id);
  if (q && q.progress < q.target) {
    q.progress = Math.min(q.target, q.progress + delta);
  }
}

function checkProgressUnlocks(g: GameState, now: number): void {
  const { save } = g;
  syncHelperUnlocks(save);

  for (const item of GOODS_COLLECTION) {
    if (item.venueIndex < 0 || save.discoveredGoods.includes(item.id)) continue;
    const vp = venueProgress(save.dumplingsMade, item.venueIndex);
    if (vp.ratio >= item.threshold - 1e-9) {
      save.discoveredGoods.push(item.id);
      g.events.push({ type: 'goods', item });
    }
  }

  for (const m of MILESTONES) {
    if (save.dumplingsMade >= m && !save.seenMilestones.includes(m)) {
      save.seenMilestones.push(m);
      g.events.push({ type: 'milestone', count: m });
    }
  }

  for (let i = 0; i < VENUES.length; i++) {
    if (save.dumplingsMade >= VENUES[i]!.cumulative && !save.seenVenueClear.includes(i)) {
      save.seenVenueClear.push(i);
      g.events.push({ type: 'venue_clear', venueIndex: i });
    }
  }

  if (save.dumplingsMade >= TOTAL_DUMPLINGS && !save.seenFeast) {
    const fest = getFestivalState(now);
    if (fest.isFeastOpen) {
      g.events.push({ type: 'feast_open' });
    } else if (!g.events.some((e) => e.type === 'feast_waiting')) {
      g.events.push({ type: 'feast_waiting' });
    }
  }
}

function addMainDumplings(
  g: GameState,
  rawDumplings: number,
  nianweiMultiplier: number,
  emitMat: boolean,
  now: number,
): { actualDumplings: number; nianweiGain: number } {
  const { save } = g;
  const remaining = Math.max(0, TOTAL_DUMPLINGS - save.dumplingsMade);
  const actualDumplings = Math.min(rawDumplings, remaining);
  if (actualDumplings <= 0) return { actualDumplings: 0, nianweiGain: 0 };

  save.dumplingsMade += actualDumplings;
  const nianweiGain = actualDumplings * goodsMultiplier(save) * nianweiMultiplier;
  save.nianweiValue += nianweiGain;

  const matSum = save.matCount + Math.floor(actualDumplings);
  const fullMats = Math.floor(matSum / MAT_CAPACITY);
  save.matCount = matSum % MAT_CAPACITY;
  if (fullMats > 0) {
    save.matsCarried += fullMats;
    updateQuestProgress(save, 'mat_full', fullMats);
    if (emitMat) {
      g.carryTimer = 2.2;
      g.events.push({ type: 'mat_full', totalMats: save.matsCarried });
    }
  }

  checkProgressUnlocks(g, now);
  return { actualDumplings, nianweiGain };
}

function addSideModeItems(g: GameState, count: number, nianweiMult: number): void {
  const { save } = g;
  if (g.mode === 'powu') {
    const rem = Math.max(0, POWU_TARGET - save.powuDumplings);
    const add = Math.min(count, rem);
    if (add > 0) {
      save.powuDumplings += add;
      save.nianweiValue += add * goodsMultiplier(save) * nianweiMult;
      if (save.powuDumplings >= POWU_TARGET) g.events.push({ type: 'side_clear', mode: 'powu' });
    }
  } else if (g.mode === 'lantern') {
    const rem = Math.max(0, LANTERN_TARGET - save.lanternTangyuan);
    const add = Math.min(count, rem);
    if (add > 0) {
      save.lanternTangyuan += add;
      save.nianweiValue += add * goodsMultiplier(save) * nianweiMult;
      if (save.lanternTangyuan >= LANTERN_TARGET) g.events.push({ type: 'side_clear', mode: 'lantern' });
    }
  }
}

export function isCurrentModeFinished(g: GameState): boolean {
  if (g.mode === 'powu') return g.save.powuDumplings >= POWU_TARGET;
  if (g.mode === 'lantern') return g.save.lanternTangyuan >= LANTERN_TARGET;
  return isAllMade(g.save.dumplingsMade);
}

function advanceManualSteps(g: GameState, steps: number, now: number): void {
  const { save } = g;
  if (isCurrentModeFinished(g)) return;

  g.stepProgress += steps;
  let completedAny = false;

  while (g.stepProgress >= STEPS_PER_DUMPLING && !isCurrentModeFinished(g)) {
    g.stepProgress -= STEPS_PER_DUMPLING;

    g.comboCount += 1;
    g.comboTimer = FEEL.comboDecaySeconds;

    const nextIndex = save.manualDumplingsTotal + 1;
    const isCoin = g.mode === 'main' && nextIndex % FEEL.coinInterval === 0;
    const isIngot = !isCoin && g.nextIsIngot;
    g.nextIsIngot = g.comboCount % FEEL.ingotComboInterval === 0;

    const comboMult = g.comboCount >= FEEL.comboThreshold ? FEEL.comboMultiplier : 1;
    const specialMult = isCoin ? FEEL.coinMultiplier : isIngot ? FEEL.ingotMultiplier : 1;
    const mult = comboMult * specialMult;

    if (g.mode === 'main') {
      const { actualDumplings, nianweiGain } = addMainDumplings(g, 1, mult, true, now);
      if (actualDumplings > 0) {
        save.manualDumplingsTotal += 1;
        updateQuestProgress(save, 'make_manual', 1);
        if (isCoin) {
          g.quoteText = COIN_BLESSINGS[(Math.floor(nextIndex / FEEL.coinInterval) - 1) % COIN_BLESSINGS.length]!;
          g.quoteTimer = QUOTE_INTERVAL_SEC;
        }
        g.events.push({
          type: 'dumpling_done',
          count: actualDumplings,
          nianwei: nianweiGain,
          isCoin,
          isIngot,
          combo: g.comboCount,
        });
      }
    } else {
      addSideModeItems(g, 1, mult);
      save.manualDumplingsTotal += 1;
      updateQuestProgress(save, 'make_manual', 1);
      g.events.push({
        type: 'dumpling_done',
        count: 1,
        nianwei: goodsMultiplier(save) * mult,
        isCoin: false,
        isIngot,
        combo: g.comboCount,
      });
    }

    completedAny = true;
  }

  if (!completedAny) {
    g.events.push({ type: 'step', stage: currentStepStage(g) });
  }
}

/** 单次点按：每秒最多响应 8 下，超出限速不吃卡顿。 */
export function tapMake(g: GameState, now: number, bypassRateLimit = false): boolean {
  if (isCurrentModeFinished(g)) return false;
  syncDailyState(g.save, now);

  if (!bypassRateLimit) {
    const cutoff = now - 1000;
    while (g.tapTimestamps.length > 0 && g.tapTimestamps[0]! <= cutoff) {
      g.tapTimestamps.shift();
    }
    if (g.tapTimestamps.length >= MAX_TAPS_PER_SEC) return false;
    g.tapTimestamps.push(now);
  }

  const s = stepsPerTap(g.save, now);
  advanceManualSteps(g, s, now);
  return true;
}

/** 主循环推进：按住连包（每秒 3 步） + 每 0.1 秒结算帮手自动产出 + 节日检查。 */
export function stepGame(g: GameState, dt: number, now: number, isHolding: boolean): void {
  const { save } = g;
  syncDailyState(save, now);
  if (now > save.maxSeenTime) save.maxSeenTime = now;

  if (save.activeTrialTool !== null && save.activeTrialUntil <= now) {
    save.activeTrialTool = null;
    save.activeTrialUntil = 0;
  }

  if (g.comboCount > 0) {
    g.comboTimer -= dt;
    if (g.comboTimer <= 0) {
      g.comboCount = 0;
      g.comboTimer = 0;
    }
  }

  if (g.carryTimer > 0) {
    g.carryTimer = Math.max(0, g.carryTimer - dt);
  }

  g.quoteTimer -= dt;
  if (g.quoteTimer <= 0) {
    g.quoteTimer = QUOTE_INTERVAL_SEC;
    g.quoteText = pickGrandmaQuote(g);
  }

  if (!isCurrentModeFinished(g)) {
    if (isHolding) {
      g.holdAccumulator += dt * HOLD_TAPS_PER_SEC;
      while (g.holdAccumulator >= 1 && !isCurrentModeFinished(g)) {
        g.holdAccumulator -= 1;
        advanceManualSteps(g, stepsPerTap(save, now), now);
      }
    } else {
      g.holdAccumulator = 0;
    }

    g.autoTickTimer += dt;
    while (g.autoTickTimer >= 0.1 && !isCurrentModeFinished(g)) {
      g.autoTickTimer -= 0.1;
      const rate = totalHelperRate(save, now);
      if (rate > 0) {
        g.autoAccumulator += rate * 0.1;
        const whole = Math.floor(g.autoAccumulator);
        if (whole >= 1) {
          g.autoAccumulator -= whole;
          if (g.mode === 'main') {
            addMainDumplings(g, whole, 1, true, now);
          } else {
            addSideModeItems(g, whole, 1);
          }
        }
      }
    }
  }

  if (save.dumplingsMade >= TOTAL_DUMPLINGS && !save.seenFeast && getFestivalState(now).isFeastOpen) {
    if (!g.events.some((e) => e.type === 'feast_open')) {
      g.events.push({ type: 'feast_open' });
    }
  }
}

/** 计算离线收益，使用 maxSeenTime 防手机回拨时间作弊。 */
export function accrueOffline(save: SaveData, now: number): number {
  syncDailyState(save, now);
  if (now < save.maxSeenTime) {
    // 检测到系统时间被回拨：不产出离线收益，不更新锚点
    return 0;
  }
  save.maxSeenTime = now;
  if (now <= save.lastSeen) {
    save.lastSeen = now;
    return 0;
  }
  const elapsed = (now - save.lastSeen) / 1000;
  save.lastSeen = now;
  if (isAllMade(save.dumplingsMade)) return 0;
  const cap = offlineCapSeconds(save);
  const before = save.offlineSeconds;
  save.offlineSeconds = Math.min(cap, before + elapsed);
  return save.offlineSeconds - before;
}

export function claimOffline(g: GameState, multiplier: 1 | 2, now: number): { dumplings: number; nianwei: number } {
  const est = offlineEstimate(g.save);
  g.save.offlineSeconds = 0;
  if (est.dumplings <= 0) return { dumplings: 0, nianwei: 0 };
  const target = est.dumplings * multiplier;
  const remaining = Math.max(0, TOTAL_DUMPLINGS - g.save.dumplingsMade);
  const actual = Math.min(target, remaining);
  const nianwei = actual * goodsMultiplier(g.save);
  g.save.dumplingsMade += actual;
  g.save.nianweiValue += nianwei;

  const matSum = g.save.matCount + Math.floor(actual);
  const fullMats = Math.floor(matSum / MAT_CAPACITY);
  g.save.matCount = matSum % MAT_CAPACITY;
  if (fullMats > 0) {
    g.save.matsCarried += fullMats;
  }
  checkProgressUnlocks(g, now);
  return { dumplings: actual, nianwei: Math.floor(nianwei) };
}

export function buyHelperWithEvent(g: GameState, id: HelperId): boolean {
  const before = g.save.helperLevels[id];
  const ok = buyHelper(g.save, id);
  if (ok) {
    const after = g.save.helperLevels[id];
    for (const lv of HELPER_GRADUATION_LEVELS) {
      if (before < lv && after >= lv) {
        g.events.push({ type: 'helper_graduate', id, level: lv });
      }
    }
  }
  return ok;
}

export function canClaimCheckIn(save: SaveData, now: number): boolean {
  if (save.checkInDays >= CHECKIN_REWARDS.length) return false;
  return save.lastCheckInDay !== localDayStamp(now);
}

export function claimCheckIn(save: SaveData, now: number): { day: number; nianwei: number; glasses: boolean } | null {
  if (!canClaimCheckIn(save, now)) return null;
  const reward = CHECKIN_REWARDS[save.checkInDays]!;
  save.checkInDays += 1;
  save.lastCheckInDay = localDayStamp(now);
  save.nianweiValue += reward.nianwei;
  const glasses = reward.glasses === true;
  if (glasses) save.glassesOwned = true;
  return { day: reward.day, nianwei: reward.nianwei, glasses };
}

export function claimQuest(save: SaveData, index: number): number {
  const q = save.quests[index];
  if (!q || q.claimed || q.progress < q.target) return 0;
  q.claimed = true;
  save.nianweiValue += q.reward;
  return q.reward;
}

export function activateSoup(save: SaveData, now: number): boolean {
  if (!canUseSoup(save, now)) return false;
  save.soupUsedToday += 1;
  save.soupBuffUntil = now + AD_BALANCE.soupDurationSec * 1000;
  save.soupCooldownUntil = now + AD_BALANCE.soupCooldownSec * 1000;
  return true;
}

export function activateRelativesBurst(g: GameState, now: number): number {
  if (!canCallRelatives(g.save, now)) return 0;
  g.save.relativesUsedToday += 1;
  const nianwei = relativesBurstNianwei(g.save, now);
  g.save.nianweiValue += nianwei;
  return nianwei;
}

export function activateToolTrial(save: SaveData, toolId: ToolId, now: number): boolean {
  if (!canTrialTool(save, toolId, now)) return false;
  save.toolTrialsUsed.push(toolId);
  save.activeTrialTool = toolId;
  save.activeTrialUntil = now + AD_BALANCE.toolTrialSec * 1000;
  return true;
}

export function claimLabaPorridge(save: SaveData, now: number): boolean {
  const fest = getFestivalState(now);
  if (!fest.isLaba || save.labaClaimed) return false;
  save.labaClaimed = true;
  save.labaBuffUntil = now + 180_000;
  return true;
}

export function claimXiaonianSweep(save: SaveData, now: number): GoodsDef | null {
  const fest = getFestivalState(now);
  if (!fest.isXiaonian || save.xiaonianClaimed) return null;
  save.xiaonianClaimed = true;
  const item = GOODS_COLLECTION.find((g) => g.special === 'xiaonian') ?? null;
  if (item && !save.discoveredGoods.includes(item.id)) {
    save.discoveredGoods.push(item.id);
  }
  return item;
}

export function checkFestivalTriggers(g: GameState, now: number): void {
  const fest = getFestivalState(now);
  if (fest.isLaba && !g.save.labaClaimed && !g.events.some((e) => e.type === 'festival_laba')) {
    g.events.push({ type: 'festival_laba' });
  }
  if (fest.isXiaonian && !g.save.xiaonianClaimed && !g.events.some((e) => e.type === 'festival_xiaonian')) {
    g.events.push({ type: 'festival_xiaonian' });
  }
}

export function switchMode(g: GameState, mode: PlayMode, now: number): boolean {
  const fest = getFestivalState(now);
  if (mode === 'powu' && !fest.isPowuDay) return false;
  if (mode === 'lantern' && !fest.isLanternDay) return false;
  g.mode = mode;
  g.stepProgress = 0;
  g.holdAccumulator = 0;
  return true;
}

export function setTableDecor(save: SaveData, key: keyof TableDecorState, value: number): void {
  save.tableDecor[key] = Math.max(0, Math.min(2, Math.floor(value)));
}

export function addVisitor(save: SaveData, name: string): void {
  const clean = name.trim().slice(0, 8);
  if (!clean) return;
  if (!save.visitors.includes(clean)) {
    save.visitors.push(clean);
    if (save.visitors.length > 12) save.visitors.shift();
  }
}

export function currentVenueName(save: SaveData): string {
  return VENUES[currentVenueIndex(save.dumplingsMade)]?.name ?? VENUES[VENUES.length - 1]!.name;
}

export function unlockedHelperList(save: SaveData): readonly (typeof HELPERS[number])[] {
  const v = currentVenueIndex(save.dumplingsMade);
  return HELPERS.filter((h) => v >= h.unlockVenue);
}

export function currentFillingLabel(save: SaveData): string {
  return currentFillingDef(save).name;
}
