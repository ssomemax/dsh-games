import type { FamilyDef, FamilyId, ToolId } from '../config/balance.ts';
import {
  AD_BALANCE,
  COLLECTION_BONUS_PER_ITEM,
  FAMILY,
  FAMILY_GRADUATION_LEVEL,
  FAMILY_GRADUATION_MULT,
  OFFLINE_CAPS,
  ROOMS,
  TECHNIQUE,
  TOOLS,
  TOOL_BONUS,
  TOTAL_BAGS,
} from '../config/balance.ts';
import type { SaveData } from './save.ts';

export function isAllCleared(bagsFolded: number): boolean {
  return bagsFolded >= TOTAL_BAGS;
}

export function currentRoomIndex(bagsFolded: number): number {
  for (let i = 0; i < ROOMS.length; i++) {
    if (bagsFolded < ROOMS[i]!.cumulative) return i;
  }
  return ROOMS.length - 1;
}

export function highestUnlockedRoom(bagsFolded: number): number {
  return currentRoomIndex(bagsFolded);
}

export function roomBagsProgress(bagsFolded: number, roomIndex: number): { done: number; total: number; ratio: number } {
  const def = ROOMS[roomIndex] ?? ROOMS[ROOMS.length - 1]!;
  const prevCum = def.cumulative - def.bags;
  const done = Math.max(0, Math.min(def.bags, bagsFolded - prevCum));
  return { done, total: def.bags, ratio: def.bags > 0 ? done / def.bags : 1 };
}

export function effectiveToolCount(save: SaveData, now: number): number {
  let count = save.toolsOwned.length;
  if (
    save.activeTrialTool !== null &&
    save.activeTrialUntil > now &&
    !save.toolsOwned.includes(save.activeTrialTool)
  ) {
    count += 1;
  }
  return count;
}

export function toolMultiplier(save: SaveData, now: number): number {
  return TOOL_BONUS ** effectiveToolCount(save, now);
}

export function permanentToolMultiplier(save: SaveData): number {
  return TOOL_BONUS ** save.toolsOwned.length;
}

export function collectionMultiplier(save: SaveData): number {
  return 1 + COLLECTION_BONUS_PER_ITEM * save.discoveredHeirlooms.length;
}

export function snackMultiplier(save: SaveData, now: number): number {
  return save.snackBuffUntil > now ? AD_BALANCE.snackMultiplier : 1;
}

export function foldsPerTap(save: SaveData, now: number): number {
  const glasses = save.glassesOwned ? TECHNIQUE.glassesMultiplier : 1;
  return (1 + save.techniqueLevel) * toolMultiplier(save, now) * glasses * snackMultiplier(save, now);
}

export function techniqueCost(level: number): number {
  return Math.round(TECHNIQUE.baseCost * TECHNIQUE.costGrowth ** level);
}

export function isTechniqueMaxed(save: SaveData): boolean {
  return save.techniqueLevel >= TECHNIQUE.maxLevel;
}

export function familyMemberRate(
  def: FamilyDef,
  level: number,
  toolMult: number,
  snackMult = 1,
): number {
  if (level <= 0) return 0;
  const grad = level >= FAMILY_GRADUATION_LEVEL ? FAMILY_GRADUATION_MULT : 1;
  return def.baseRate * level * grad * toolMult * snackMult;
}

export function totalFamilyRate(save: SaveData, now: number): number {
  const tm = toolMultiplier(save, now);
  const sm = snackMultiplier(save, now);
  let total = 0;
  for (const f of FAMILY) {
    total += familyMemberRate(f, save.familyLevels[f.id], tm, sm);
  }
  return total;
}

export function permanentFamilyRate(save: SaveData): number {
  const tm = permanentToolMultiplier(save);
  let total = 0;
  for (const f of FAMILY) {
    total += familyMemberRate(f, save.familyLevels[f.id], tm, 1);
  }
  return total;
}

export function familyUpgradeCost(def: FamilyDef, level: number): number {
  return Math.round(def.baseCost * def.costGrowth ** level);
}

export function isFamilyUnlocked(save: SaveData, def: FamilyDef): boolean {
  return highestUnlockedRoom(save.bagsFolded) >= def.unlockRoom;
}

export function isToolUnlocked(save: SaveData, toolId: ToolId): boolean {
  const def = TOOLS.find((t) => t.id === toolId);
  if (!def) return false;
  return highestUnlockedRoom(save.bagsFolded) >= def.unlockRoom;
}

export function offlineCapSeconds(save: SaveData): number {
  const cap = OFFLINE_CAPS[save.offlineCapIndex] ?? OFFLINE_CAPS[0]!;
  return cap.hours * 3600;
}

export function nextOfflineCap(save: SaveData): { hours: number; cost: number } | null {
  return OFFLINE_CAPS[save.offlineCapIndex + 1] ?? null;
}

export function offlineEstimate(save: SaveData): { bags: number; tidy: number } {
  const rate = permanentFamilyRate(save);
  const rawBags = Math.floor(rate * save.offlineSeconds);
  const remaining = Math.max(0, TOTAL_BAGS - Math.floor(save.bagsFolded));
  const bags = Math.min(rawBags, remaining);
  const tidy = Math.floor(bags * collectionMultiplier(save));
  return { bags, tidy };
}

export function helperBurstTidy(save: SaveData, now: number): number {
  const rate = totalFamilyRate(save, now);
  return Math.max(
    AD_BALANCE.helperMinTidy,
    Math.round(rate * AD_BALANCE.helperBurstSec * collectionMultiplier(save)),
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
  if (save.tidyValue < cost) return false;
  save.tidyValue -= cost;
  save.techniqueLevel += 1;
  recordUpgradeQuest(save);
  return true;
}

export function buyFamily(save: SaveData, id: FamilyId): boolean {
  const def = FAMILY.find((f) => f.id === id);
  if (!def || !isFamilyUnlocked(save, def)) return false;
  const level = save.familyLevels[id];
  if (level >= def.maxLevel) return false;
  const cost = familyUpgradeCost(def, level);
  if (save.tidyValue < cost) return false;
  save.tidyValue -= cost;
  save.familyLevels[id] = level + 1;
  recordUpgradeQuest(save);
  return true;
}

export function buyTool(save: SaveData, id: ToolId): boolean {
  const def = TOOLS.find((t) => t.id === id);
  if (!def || !isToolUnlocked(save, id)) return false;
  if (save.toolsOwned.includes(id)) return false;
  if (save.tidyValue < def.cost) return false;
  save.tidyValue -= def.cost;
  save.toolsOwned.push(id);
  if (save.activeTrialTool === id) {
    save.activeTrialTool = null;
    save.activeTrialUntil = 0;
  }
  return true;
}

export function buyOfflineCap(save: SaveData): boolean {
  const next = nextOfflineCap(save);
  if (!next || save.tidyValue < next.cost) return false;
  save.tidyValue -= next.cost;
  save.offlineCapIndex += 1;
  return true;
}
