/** 数值机器人：按固定策略玩，供 balance 脚本和节奏测试共用。 */
import { BALANCE, UPGRADES } from '../src/config/balance.ts';
import { buyUpgrade, deriveStats, upgradeCost, isUpgradeMaxed } from '../src/core/progress.ts';
import type { RunResult } from '../src/core/run.ts';
import { createRun, finishRun, hitCrack, settleRun, stepRun, tapDig } from '../src/core/run.ts';
import type { Crack } from '../src/core/run.ts';
import { createRng } from '../src/core/rng.ts';
import type { SaveData } from '../src/core/save.ts';

export interface BotStyle {
  /** 每秒点击次数 */
  tapsPerSecond: number;
  /** 地震值到多少时收工；1 以上表示硬挖到塌方 */
  cashoutAt: number;
  /** 一直按住屏幕 */
  hold?: boolean;
  /** 发光裂缝点中的概率，看到后约 0.7 秒出手；不填表示只会闷头点 */
  crackHit?: number;
}

/** 普通玩家：节奏守卫和数值曲线都按他来 */
export const TYPICAL = { tapsPerSecond: 0, hold: true, cashoutAt: 0.88, crackHit: 0.75 } as const;
const REACTION = 0.7;

export function playRun(save: SaveData, style: BotStyle, seed: number): RunResult {
  const run = createRun(deriveStats(save), seed);
  save.goldShovelReady = false;
  const dt = 1 / 30;
  run.holding = style.hold ?? false;
  const aim = createRng(seed + 7);
  let target: Crack | null = null;
  let willHit = false;
  let taps = 0;
  while (run.status === 'digging') {
    taps += style.tapsPerSecond * dt;
    while (taps >= 1) { tapDig(run); taps -= 1; }
    if (run.crack !== target) {
      target = run.crack;
      willHit = aim() < (style.crackHit ?? 0);
    }
    if (willHit && run.crack && run.crack.left <= BALANCE.run.crackLife - REACTION) hitCrack(run);
    stepRun(run, dt);
    run.events.length = 0;
    if (run.status === 'digging' && run.quake >= style.cashoutAt) return finishRun(run, 'cashout');
    if (run.time > 3600) throw new Error('单局超过一小时，数值失控');
  }
  return finishRun(run, 'collapse');
}

/** 买得起就买最便宜的一项 */
export function shopCheapest(save: SaveData): void {
  for (;;) {
    const next = UPGRADES.filter((u) => !isUpgradeMaxed(save, u.id))
      .sort((a, b) => upgradeCost(a.id, save.upgrades[a.id]) - upgradeCost(b.id, save.upgrades[b.id]))[0];
    if (!next || !buyUpgrade(save, next.id)) return;
  }
}

export function playAndShop(save: SaveData, style: BotStyle, seed: number): RunResult {
  const result = playRun(save, style, seed);
  settleRun(save, result);
  shopCheapest(save);
  return result;
}
