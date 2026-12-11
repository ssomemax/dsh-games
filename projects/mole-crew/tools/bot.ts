/** 数值机器人：按固定策略玩，供 balance 脚本和节奏测试共用。 */
import { UPGRADES } from '../src/config/balance.ts';
import { buyUpgrade, deriveStats, upgradeCost, isUpgradeMaxed } from '../src/core/progress.ts';
import type { RunResult } from '../src/core/run.ts';
import { createRun, finishRun, settleRun, stepRun, tapDig } from '../src/core/run.ts';
import type { SaveData } from '../src/core/save.ts';

export interface BotStyle {
  /** 每秒点击次数 */
  tapsPerSecond: number;
  /** 地震值到多少时收工；1 以上表示硬挖到塌方 */
  cashoutAt: number;
}

export function playRun(save: SaveData, style: BotStyle, seed: number): RunResult {
  const run = createRun(deriveStats(save), seed);
  save.goldShovelReady = false;
  const dt = 1 / 30;
  let taps = 0;
  while (run.status === 'digging') {
    taps += style.tapsPerSecond * dt;
    while (taps >= 1) { tapDig(run); taps -= 1; }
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
