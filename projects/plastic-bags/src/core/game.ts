import type { FamilyId, ToolId } from '../config/balance.ts';
import {
  AD_BALANCE,
  BIG_BAG_COUNT,
  BIG_BAG_FOLDS,
  BIG_BAG_INTERVAL,
  BOX_CAPACITY,
  CHECKIN_REWARDS,
  FAMILY,
  FAMILY_GRADUATION_LEVEL,
  FEEL,
  FOLDS_PER_BAG,
  HOLD_TAPS_PER_SEC,
  MAX_TAPS_PER_SEC,
  MILESTONES,
  ROOMS,
  TOTAL_BAGS,
} from '../config/balance.ts';
import type { HeirloomDef } from '../config/collection.ts';
import { COLLECTION } from '../config/collection.ts';
import type { EndingId } from '../config/dialogue.ts';
import { GRANDMA_QUOTES } from '../config/dialogue.ts';
import {
  canTrialTool,
  canUseHelper,
  canUseSnack,
} from './adPolicy.ts';
import {
  buyFamily,
  collectionMultiplier,
  currentRoomIndex,
  foldsPerTap,
  helperBurstTidy,
  isAllCleared,
  offlineCapSeconds,
  offlineEstimate,
  roomBagsProgress,
  totalFamilyRate,
} from './economy.ts';
import type { Rng } from './rng.ts';
import { mulberry32 } from './rng.ts';
import type { SaveData } from './save.ts';
import { localDayStamp, syncDailyState } from './save.ts';

export type GameEvent =
  | { type: 'fold'; stage: number; isBig: boolean }
  | { type: 'bag_done'; count: number; tidy: number; perfect: boolean; isBig: boolean; combo: number }
  | { type: 'box_full'; totalBoxes: number }
  | { type: 'heirloom'; item: HeirloomDef }
  | { type: 'milestone'; count: number }
  | { type: 'room_clear'; roomIndex: number }
  | { type: 'family_graduate'; id: FamilyId }
  | { type: 'ending_ready' };

export interface GameState {
  save: SaveData;
  rng: Rng;
  foldProgress: number;
  currentBagIsBig: boolean;
  currentBagStyle: number;
  comboCount: number;
  comboTimer: number;
  autoAccumulator: number;
  autoTickTimer: number;
  holdAccumulator: number;
  tapTimestamps: number[];
  events: GameEvent[];
  quoteIndex: number;
  quoteTimer: number;
  grandpaCarryTimer: number;
}

const QUOTE_INTERVAL_SEC = 7.5;

export function createGame(save: SaveData, seed = 1337): GameState {
  const rng = mulberry32(seed);
  return {
    save,
    rng,
    foldProgress: 0,
    currentBagIsBig: (save.manualBagsTotal + 1) % BIG_BAG_INTERVAL === 0,
    currentBagStyle: Math.floor(rng() * 12),
    comboCount: 0,
    comboTimer: 0,
    autoAccumulator: 0,
    autoTickTimer: 0,
    holdAccumulator: 0,
    tapTimestamps: [],
    events: [],
    quoteIndex: Math.floor(rng() * GRANDMA_QUOTES.length),
    quoteTimer: QUOTE_INTERVAL_SEC,
    grandpaCarryTimer: 0,
  };
}

export function requiredFoldsForCurrentBag(g: GameState): number {
  return g.currentBagIsBig ? BIG_BAG_FOLDS : FOLDS_PER_BAG;
}

export function currentFoldStage(g: GameState): number {
  const req = requiredFoldsForCurrentBag(g);
  const ratio = Math.min(0.999, Math.max(0, g.foldProgress / req));
  return Math.floor(ratio * 3); // 0: 摊平, 1: 对折, 2: 卷三角
}

function updateQuestProgress(save: SaveData, id: 'fold_manual' | 'box_full', delta: number): void {
  const q = save.quests.find((item) => item.id === id);
  if (q && q.progress < q.target) {
    q.progress = Math.min(q.target, q.progress + delta);
  }
}

function checkProgressUnlocks(g: GameState): void {
  const { save } = g;

  // 老物件解锁（按房间进度固定位置）
  for (const item of COLLECTION) {
    if (save.discoveredHeirlooms.includes(item.id)) continue;
    const roomProg = roomBagsProgress(save.bagsFolded, item.roomIndex);
    if (roomProg.ratio >= item.threshold - 1e-9) {
      save.discoveredHeirlooms.push(item.id);
      g.events.push({ type: 'heirloom', item });
    }
  }

  // 全屋里程碑
  for (const m of MILESTONES) {
    if (save.bagsFolded >= m && !save.seenMilestones.includes(m)) {
      save.seenMilestones.push(m);
      g.events.push({ type: 'milestone', count: m });
    }
  }

  // 房间清空过场
  for (let i = 0; i < ROOMS.length; i++) {
    if (save.bagsFolded >= ROOMS[i]!.cumulative && !save.seenRoomClear.includes(i)) {
      save.seenRoomClear.push(i);
      g.events.push({ type: 'room_clear', roomIndex: i });
    }
  }

  if (save.bagsFolded >= TOTAL_BAGS && save.chosenEndings.length === 0) {
    g.events.push({ type: 'ending_ready' });
  }
}

function addBagsAndBox(
  g: GameState,
  rawBags: number,
  tidyMultiplier: number,
  emitBox: boolean,
): { actualBags: number; tidyGain: number } {
  const { save } = g;
  const remaining = Math.max(0, TOTAL_BAGS - save.bagsFolded);
  const actualBags = Math.min(rawBags, remaining);
  if (actualBags <= 0) return { actualBags: 0, tidyGain: 0 };

  save.bagsFolded += actualBags;
  const tidyGain = actualBags * collectionMultiplier(save) * tidyMultiplier;
  save.tidyValue += tidyGain;

  const boxSum = save.boxCount + Math.floor(actualBags);
  const fullBoxes = Math.floor(boxSum / BOX_CAPACITY);
  save.boxCount = boxSum % BOX_CAPACITY;
  if (fullBoxes > 0) {
    save.boxesCarried += fullBoxes;
    updateQuestProgress(save, 'box_full', fullBoxes);
    if (emitBox) {
      g.grandpaCarryTimer = 2.4;
      g.events.push({ type: 'box_full', totalBoxes: save.boxesCarried });
    }
  }

  checkProgressUnlocks(g);
  return { actualBags, tidyGain };
}

function advanceManualFolds(g: GameState, folds: number, now: number): void {
  const { save } = g;
  if (isAllCleared(save.bagsFolded)) return;

  g.foldProgress += folds;
  let completedAny = false;

  while (g.foldProgress >= requiredFoldsForCurrentBag(g) && !isAllCleared(save.bagsFolded)) {
    const req = requiredFoldsForCurrentBag(g);
    g.foldProgress -= req;
    const isBig = g.currentBagIsBig;

    g.comboCount += 1;
    g.comboTimer = FEEL.comboDecaySeconds;

    const comboMult = g.comboCount >= FEEL.comboThreshold ? FEEL.comboMultiplier : 1;
    const perfect = g.rng() < FEEL.perfectChance;
    const perfectMult = perfect ? FEEL.perfectMultiplier : 1;
    const bagCount = isBig ? BIG_BAG_COUNT : 1;

    const { actualBags, tidyGain } = addBagsAndBox(g, bagCount, comboMult * perfectMult, true);
    if (actualBags > 0) {
      save.manualBagsTotal += 1;
      updateQuestProgress(save, 'fold_manual', 1);
      g.events.push({
        type: 'bag_done',
        count: actualBags,
        tidy: tidyGain,
        perfect,
        isBig,
        combo: g.comboCount,
      });
    }

    completedAny = true;
    g.currentBagIsBig = (save.manualBagsTotal + 1) % BIG_BAG_INTERVAL === 0;
    g.currentBagStyle = Math.floor(g.rng() * 12);
  }

  if (!completedAny) {
    g.events.push({ type: 'fold', stage: currentFoldStage(g), isBig: g.currentBagIsBig });
  }
  void now;
}

/** 单次点按折袋：每秒最多响应 8 下，超出限速不吃卡顿。 */
export function tapFold(g: GameState, now: number, bypassRateLimit = false): boolean {
  if (isAllCleared(g.save.bagsFolded)) return false;
  syncDailyState(g.save, now);

  if (!bypassRateLimit) {
    const cutoff = now - 1000;
    while (g.tapTimestamps.length > 0 && g.tapTimestamps[0]! <= cutoff) {
      g.tapTimestamps.shift();
    }
    if (g.tapTimestamps.length >= MAX_TAPS_PER_SEC) return false;
    g.tapTimestamps.push(now);
  }

  const f = foldsPerTap(g.save, now);
  advanceManualFolds(g, f, now);
  return true;
}

/** 主循环推进：按住连叠（每秒 3 下） + 每 0.1 秒结算一次家人自动产出 + 状态到期。 */
export function stepGame(g: GameState, dt: number, now: number, isHolding: boolean): void {
  const { save } = g;
  syncDailyState(save, now);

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

  if (g.grandpaCarryTimer > 0) {
    g.grandpaCarryTimer = Math.max(0, g.grandpaCarryTimer - dt);
  }

  g.quoteTimer -= dt;
  if (g.quoteTimer <= 0) {
    g.quoteTimer = QUOTE_INTERVAL_SEC;
    g.quoteIndex = (g.quoteIndex + 1 + Math.floor(g.rng() * 5)) % GRANDMA_QUOTES.length;
  }

  if (!isAllCleared(save.bagsFolded)) {
    if (isHolding) {
      g.holdAccumulator += dt * HOLD_TAPS_PER_SEC;
      while (g.holdAccumulator >= 1 && !isAllCleared(save.bagsFolded)) {
        g.holdAccumulator -= 1;
        advanceManualFolds(g, foldsPerTap(save, now), now);
      }
    } else {
      g.holdAccumulator = 0;
    }

    g.autoTickTimer += dt;
    while (g.autoTickTimer >= 0.1 && !isAllCleared(save.bagsFolded)) {
      g.autoTickTimer -= 0.1;
      const rate = totalFamilyRate(save, now);
      if (rate > 0) {
        g.autoAccumulator += rate * 0.1;
        const whole = Math.floor(g.autoAccumulator);
        if (whole >= 1) {
          g.autoAccumulator -= whole;
          addBagsAndBox(g, whole, 1, true);
        }
      }
    }
  }
}

export function accrueOffline(save: SaveData, now: number): number {
  syncDailyState(save, now);
  if (now <= save.lastSeen) {
    save.lastSeen = now;
    return 0;
  }
  const elapsed = (now - save.lastSeen) / 1000;
  save.lastSeen = now;
  if (isAllCleared(save.bagsFolded)) return 0;
  const cap = offlineCapSeconds(save);
  const before = save.offlineSeconds;
  save.offlineSeconds = Math.min(cap, before + elapsed);
  return save.offlineSeconds - before;
}

export function claimOffline(g: GameState, multiplier: 1 | 2): { bags: number; tidy: number } {
  const est = offlineEstimate(g.save);
  g.save.offlineSeconds = 0;
  if (est.bags <= 0) return { bags: 0, tidy: 0 };
  const targetBags = est.bags * multiplier;
  const remaining = Math.max(0, TOTAL_BAGS - g.save.bagsFolded);
  const actualBags = Math.min(targetBags, remaining);
  const tidy = actualBags * collectionMultiplier(g.save);
  g.save.bagsFolded += actualBags;
  g.save.tidyValue += tidy;

  const boxSum = g.save.boxCount + Math.floor(actualBags);
  const fullBoxes = Math.floor(boxSum / BOX_CAPACITY);
  g.save.boxCount = boxSum % BOX_CAPACITY;
  if (fullBoxes > 0) {
    g.save.boxesCarried += fullBoxes;
  }
  checkProgressUnlocks(g);
  return { bags: actualBags, tidy: Math.floor(tidy) };
}

export function buyFamilyWithEvent(g: GameState, id: FamilyId): boolean {
  const before = g.save.familyLevels[id];
  const ok = buyFamily(g.save, id);
  if (ok && before < FAMILY_GRADUATION_LEVEL && g.save.familyLevels[id] >= FAMILY_GRADUATION_LEVEL) {
    g.events.push({ type: 'family_graduate', id });
  }
  return ok;
}

export function canClaimCheckIn(save: SaveData, now: number): boolean {
  if (save.checkInDays >= CHECKIN_REWARDS.length) return false;
  return save.lastCheckInDay !== localDayStamp(now);
}

export function claimCheckIn(save: SaveData, now: number): { day: number; tidy: number; glasses: boolean } | null {
  if (!canClaimCheckIn(save, now)) return null;
  const reward = CHECKIN_REWARDS[save.checkInDays]!;
  save.checkInDays += 1;
  save.lastCheckInDay = localDayStamp(now);
  save.tidyValue += reward.tidy;
  const glasses = reward.glasses === true;
  if (glasses) save.glassesOwned = true;
  return { day: reward.day, tidy: reward.tidy, glasses };
}

export function claimQuest(save: SaveData, index: number): number {
  const q = save.quests[index];
  if (!q || q.claimed || q.progress < q.target) return 0;
  q.claimed = true;
  save.tidyValue += q.reward;
  return q.reward;
}

export function activateSnack(save: SaveData, now: number): boolean {
  if (!canUseSnack(save, now)) return false;
  save.snackUsedToday += 1;
  save.snackBuffUntil = now + AD_BALANCE.snackDurationSec * 1000;
  save.snackCooldownUntil = now + AD_BALANCE.snackCooldownSec * 1000;
  return true;
}

export function activateHelperBurst(g: GameState, now: number): number {
  if (!canUseHelper(g.save, now)) return 0;
  g.save.helperUsedToday += 1;
  const tidy = helperBurstTidy(g.save, now);
  g.save.tidyValue += tidy;
  return tidy;
}

export function activateToolTrial(save: SaveData, toolId: ToolId, now: number): boolean {
  if (!canTrialTool(save, toolId, now)) return false;
  save.toolTrialsUsed.push(toolId);
  save.activeTrialTool = toolId;
  save.activeTrialUntil = now + AD_BALANCE.toolTrialSec * 1000;
  return true;
}

export function chooseEnding(save: SaveData, endingId: EndingId): void {
  save.selectedEnding = endingId;
  if (!save.chosenEndings.includes(endingId)) {
    save.chosenEndings.push(endingId);
  }
}

export function currentRoomName(save: SaveData): string {
  return ROOMS[currentRoomIndex(save.bagsFolded)]?.name ?? ROOMS[ROOMS.length - 1]!.name;
}

export function unlockedFamilyList(save: SaveData): readonly (typeof FAMILY[number])[] {
  const room = currentRoomIndex(save.bagsFolded);
  return FAMILY.filter((f) => room >= f.unlockRoom);
}
