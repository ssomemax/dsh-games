/** 局外成长：升级、搬家、爪印强化、离线收益、每日金铲子。 */
import type { PerkDef, PerkId, UpgradeDef, UpgradeId } from '../config/balance.ts';
import { BALANCE, PERKS, UPGRADES } from '../config/balance.ts';
import type { SaveData } from './save.ts';

export interface RunStats {
  digSpeed: number;
  haulers: number;
  haulSpeed: number;
  resist: number;
  /** 地震快慢，头几局大于 1 */
  quakePace: number;
  value: number;
  startDepth: number;
  alarm: boolean;
  goldShovel: boolean;
}

function upgradeDef(id: UpgradeId): UpgradeDef {
  return UPGRADES.find((u) => u.id === id)!;
}
function perkDef(id: PerkId): PerkDef {
  return PERKS.find((p) => p.id === id)!;
}

export function upgradeCost(id: UpgradeId, level: number): number {
  return Math.ceil(upgradeDef(id).baseCost * BALANCE.upgradeCostGrowth ** level);
}

/** 升级在某一级时的效果：乘法项返回倍率，加法项返回增加量 */
export function upgradeEffect(id: UpgradeId, level: number): number {
  const def = upgradeDef(id);
  return def.kind === 'mul' ? def.step ** level : def.step * level;
}

export function isUpgradeMaxed(save: SaveData, id: UpgradeId): boolean {
  return save.upgrades[id] >= upgradeDef(id).max;
}

export function buyUpgrade(save: SaveData, id: UpgradeId): boolean {
  if (isUpgradeMaxed(save, id)) return false;
  const cost = upgradeCost(id, save.upgrades[id]);
  if (save.coins < cost) return false;
  save.coins -= cost;
  save.upgrades[id] += 1;
  return true;
}

export function perkCost(id: PerkId, level: number): number {
  const def = perkDef(id);
  return Math.ceil(def.baseCost * def.costGrowth ** level);
}

export function buyPerk(save: SaveData, id: PerkId): boolean {
  const level = save.perks[id];
  const cost = perkCost(id, level);
  if (level >= perkDef(id).max || save.prints < cost) return false;
  save.prints -= cost;
  save.perks[id] += 1;
  return true;
}

export function deriveStats(save: SaveData): RunStats {
  const u = save.upgrades;
  const goldShovel = save.goldShovelReady;
  return {
    digSpeed: BALANCE.run.digSpeed * upgradeEffect('dig', u.dig) * (goldShovel ? BALANCE.ads.goldShovelDig : 1),
    haulers: BALANCE.run.haulers + upgradeEffect('crew', u.crew),
    haulSpeed: BALANCE.run.haulSpeed * upgradeEffect('carry', u.carry),
    resist: upgradeEffect('brace', u.brace),
    quakePace: BALANCE.run.openingPace[save.runsTotal] ?? 1,
    value: upgradeEffect('value', u.value) * perkDef('yield').step ** save.perks.yield,
    startDepth: perkDef('start').step * save.perks.start,
    alarm: save.perks.alarm > 0,
    goldShovel,
  };
}

/* ---------- 搬家 ---------- */

export const canMove = (save: SaveData): boolean => save.bestDepth >= BALANCE.move.unlockDepth;

export function printsForMove(save: SaveData): number {
  if (!canMove(save)) return 0;
  const { unlockDepth, basePrints, exponent } = BALANCE.move;
  return Math.floor(basePrints * (save.bestDepth / unlockDepth) ** exponent);
}

/** 放弃当前花园：清空萝卜币、升级、本花园纪录和未领的离线时间，换成爪印。返回获得的爪印数。 */
export function moveHouse(save: SaveData): number {
  const gained = printsForMove(save);
  if (gained === 0) return 0;
  save.prints += gained;
  save.moves += 1;
  save.coins = 0;
  for (const u of UPGRADES) save.upgrades[u.id] = 0;
  save.bestDepth = 0;
  save.bestRunCoins = 0;
  save.offlineSeconds = 0;
  return gained;
}

/* ---------- 离线 ---------- */

/** 把上次离开到现在的时间计入待领取。时钟被往回拨时只重置起点，不产出。 */
export function accrueOffline(save: SaveData, now: number): void {
  const gone = (now - save.lastSeen) / 1000;
  save.lastSeen = now;
  if (gone < BALANCE.offline.minSeconds || save.bestRunCoins <= 0) return;
  save.offlineSeconds = Math.min(BALANCE.offline.capSeconds, save.offlineSeconds + gone);
}

export function offlineCoins(save: SaveData): number {
  return Math.floor((save.offlineSeconds / 3600) * save.bestRunCoins * BALANCE.offline.bestRunPerHour);
}

export function claimOffline(save: SaveData, multiplier: 1 | 2): number {
  const coins = offlineCoins(save) * multiplier;
  save.coins += coins;
  save.offlineSeconds = 0;
  return coins;
}

/* ---------- 每日金铲子 ---------- */

export function dayKey(now: number): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export const canClaimGoldShovel = (save: SaveData, now: number): boolean =>
  !save.goldShovelReady && save.goldShovelDay !== dayKey(now);

export function grantGoldShovel(save: SaveData, now: number): void {
  save.goldShovelDay = dayKey(now);
  save.goldShovelReady = true;
}
