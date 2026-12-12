import type { FillingDef, FillingId, HelperDef, HelperId, ToolId } from '../config/balance.ts';
import {
  AD_BALANCE,
  FILLINGS,
  FILLING_BONUS_BASE,
  GOODS_BONUS_PER_ITEM,
  HELPERS,
  HELPER_GRADUATION_LEVELS,
  HELPER_GRADUATION_MULT,
  OFFLINE_CAPS,
  TECHNIQUE,
  TOOLS,
  TOTAL_DUMPLINGS,
  VENUES,
} from '../config/balance.ts';
import { getCalendarProductionMultiplier } from './calendar.ts';
import type { SaveData } from './save.ts';

export function isAllMade(dumplingsMade: number): boolean {
  return dumplingsMade >= TOTAL_DUMPLINGS;
}

export function currentVenueIndex(dumplingsMade: number): number {
  for (let i = 0; i < VENUES.length; i++) {
    if (dumplingsMade < VENUES[i]!.cumulative) return i;
  }
  return VENUES.length - 1;
}

export function highestUnlockedVenue(dumplingsMade: number): number {
  return currentVenueIndex(dumplingsMade);
}

export function venueProgress(dumplingsMade: number, venueIndex: number): { done: number; total: number; ratio: number } {
  const def = VENUES[venueIndex] ?? VENUES[VENUES.length - 1]!;
  const prevCum = def.cumulative - def.dumplings;
  const done = Math.max(0, Math.min(def.dumplings, dumplingsMade - prevCum));
  return { done, total: def.dumplings, ratio: def.dumplings > 0 ? done / def.dumplings : 1 };
}

export function syncHelperUnlocks(save: SaveData): void {
  const v = highestUnlockedVenue(save.dumplingsMade);
  for (const h of HELPERS) {
    if (v >= h.unlockVenue && h.initialLevel > 0 && save.helperLevels[h.id] < h.initialLevel) {
      save.helperLevels[h.id] = h.initialLevel;
    }
  }
}

export function unlockedFillingsCount(dumplingsMade: number): number {
  return Math.min(FILLINGS.length, highestUnlockedVenue(dumplingsMade) + 1);
}

export function isFillingUnlocked(dumplingsMade: number, def: FillingDef): boolean {
  return highestUnlockedVenue(dumplingsMade) >= def.unlockVenue;
}

export function fillingMultiplier(dumplingsMade: number): number {
  return FILLING_BONUS_BASE ** unlockedFillingsCount(dumplingsMade);
}

export function currentFillingDef(save: SaveData): FillingDef {
  return FILLINGS.find((f) => f.id === save.selectedFilling) ?? FILLINGS[0]!;
}

export function toolMultiplier(save: SaveData, now: number): number {
  let mult = 1;
  for (const t of TOOLS) {
    const owned = save.toolsOwned.includes(t.id);
    const trialing = save.activeTrialTool === t.id && save.activeTrialUntil > now;
    if (owned || trialing) mult *= t.multiplier;
  }
  return mult;
}

export function permanentToolMultiplier(save: SaveData): number {
  let mult = 1;
  for (const t of TOOLS) {
    if (save.toolsOwned.includes(t.id)) mult *= t.multiplier;
  }
  return mult;
}

export function goodsMultiplier(save: SaveData): number {
  return 1 + GOODS_BONUS_PER_ITEM * save.discoveredGoods.length;
}

export function soupMultiplier(save: SaveData, now: number): number {
  return save.soupBuffUntil > now ? AD_BALANCE.soupMultiplier : 1;
}

export function labaMultiplier(save: SaveData, now: number): number {
  return save.labaBuffUntil > now ? 2 : 1;
}

export function tempBoostMultiplier(save: SaveData, now: number): number {
  return soupMultiplier(save, now) * labaMultiplier(save, now) * getCalendarProductionMultiplier(now);
}

export function stepsPerTap(save: SaveData, now: number): number {
  const glasses = save.glassesOwned ? TECHNIQUE.glassesMultiplier : 1;
  return (
    (1 + save.techniqueLevel) *
    toolMultiplier(save, now) *
    fillingMultiplier(save.dumplingsMade) *
    glasses *
    tempBoostMultiplier(save, now)
  );
}

export function techniqueCost(level: number): number {
  return Math.round(TECHNIQUE.baseCost * TECHNIQUE.costGrowth ** level);
}

export function isTechniqueMaxed(save: SaveData): boolean {
  return save.techniqueLevel >= TECHNIQUE.maxLevel;
}

export function graduationMultiplier(level: number): number {
  let mult = 1;
  for (const lv of HELPER_GRADUATION_LEVELS) {
    if (level >= lv) mult *= HELPER_GRADUATION_MULT;
  }
  return mult;
}

export function helperRate(
  def: HelperDef,
  level: number,
  toolMult: number,
  fillingMult: number,
  boostMult = 1,
): number {
  if (level <= 0) return 0;
  return def.baseRate * level * graduationMultiplier(level) * toolMult * fillingMult * boostMult;
}

export function totalHelperRate(save: SaveData, now: number): number {
  const tm = toolMultiplier(save, now);
  const fm = fillingMultiplier(save.dumplingsMade);
  const bm = tempBoostMultiplier(save, now);
  let total = 0;
  for (const h of HELPERS) {
    total += helperRate(h, save.helperLevels[h.id], tm, fm, bm);
  }
  return total;
}

export function permanentHelperRate(save: SaveData): number {
  const tm = permanentToolMultiplier(save);
  const fm = fillingMultiplier(save.dumplingsMade);
  let total = 0;
  for (const h of HELPERS) {
    total += helperRate(h, save.helperLevels[h.id], tm, fm, 1);
  }
  return total;
}

export function helperUpgradeCost(def: HelperDef, level: number): number {
  return Math.round(def.baseCost * def.costGrowth ** level);
}

export function isHelperUnlocked(save: SaveData, def: HelperDef): boolean {
  return highestUnlockedVenue(save.dumplingsMade) >= def.unlockVenue;
}

export function isToolUnlocked(save: SaveData, toolId: ToolId): boolean {
  const def = TOOLS.find((t) => t.id === toolId);
  if (!def) return false;
  return highestUnlockedVenue(save.dumplingsMade) >= def.unlockVenue;
}

export function offlineCapSeconds(save: SaveData): number {
  const cap = OFFLINE_CAPS[save.offlineCapIndex] ?? OFFLINE_CAPS[0]!;
  return cap.hours * 3600;
}

export function nextOfflineCap(save: SaveData): { hours: number; cost: number } | null {
  return OFFLINE_CAPS[save.offlineCapIndex + 1] ?? null;
}

export function offlineEstimate(save: SaveData): { dumplings: number; nianwei: number } {
  const rate = permanentHelperRate(save);
  const raw = Math.floor(rate * save.offlineSeconds);
  const remaining = Math.max(0, TOTAL_DUMPLINGS - Math.floor(save.dumplingsMade));
  const dumplings = Math.min(raw, remaining);
  const nianwei = Math.floor(dumplings * goodsMultiplier(save));
  return { dumplings, nianwei };
}

export function relativesBurstNianwei(save: SaveData, now: number): number {
  const rate = totalHelperRate(save, now);
  return Math.max(
    AD_BALANCE.relativesMinNianwei,
    Math.round(rate * AD_BALANCE.relativesBurstSec * goodsMultiplier(save)),
  );
}

function recordUpgradeQuest(save: SaveData): void {
  const q = save.quests.find((item) => item.id === 'upgrade_any');
  if (q && q.progress < q.target) {
    q.progress += 1;
  }
}

export function buyTechnique(save: SaveData): boolean {
  if (isTechniqueMaxed(save)) return false;
  const cost = techniqueCost(save.techniqueLevel);
  if (save.nianweiValue < cost) return false;
  save.nianweiValue -= cost;
  save.techniqueLevel += 1;
  recordUpgradeQuest(save);
  return true;
}

export function buyHelper(save: SaveData, id: HelperId): boolean {
  syncHelperUnlocks(save);
  const def = HELPERS.find((h) => h.id === id);
  if (!def || !isHelperUnlocked(save, def)) return false;
  const level = save.helperLevels[id];
  if (level >= def.maxLevel) return false;
  const cost = helperUpgradeCost(def, level);
  if (save.nianweiValue < cost) return false;
  save.nianweiValue -= cost;
  save.helperLevels[id] = level + 1;
  recordUpgradeQuest(save);
  return true;
}

export function buyTool(save: SaveData, id: ToolId): boolean {
  const def = TOOLS.find((t) => t.id === id);
  if (!def || !isToolUnlocked(save, id)) return false;
  if (save.toolsOwned.includes(id)) return false;
  if (save.nianweiValue < def.cost) return false;
  save.nianweiValue -= def.cost;
  save.toolsOwned.push(id);
  if (save.activeTrialTool === id) {
    save.activeTrialTool = null;
    save.activeTrialUntil = 0;
  }
  return true;
}

export function buyOfflineCap(save: SaveData): boolean {
  const next = nextOfflineCap(save);
  if (!next || save.nianweiValue < next.cost) return false;
  save.nianweiValue -= next.cost;
  save.offlineCapIndex += 1;
  return true;
}

export function selectFilling(save: SaveData, id: FillingId): boolean {
  const def = FILLINGS.find((f) => f.id === id);
  if (!def || !isFillingUnlocked(save.dumplingsMade, def)) return false;
  save.selectedFilling = id;
  return true;
}
