import { BALANCE } from '../src/config/balance.ts';
import { moveHouse, buyPerk } from '../src/core/progress.ts';
import { newSave } from '../src/core/save.ts';
import { playAndShop, playRun, TYPICAL } from './bot.ts';

const save = newSave(0);
let minutes = 0;
for (let garden = 1; garden <= 3; garden++) {
  console.log(`\n第 ${garden} 个花园`);
  for (let i = 1; i <= 80; i++) {
    const r = playAndShop(save, TYPICAL, garden * 1000 + i);
    minutes += r.duration / 60;
    const done = save.bestDepth >= BALANCE.move.unlockDepth;
    if (i <= 6 || i % 5 === 0 || done) {
      console.log(`#${i} ${r.kind} 深${r.depth.toFixed(0)}m 时长${r.duration.toFixed(0)}s 币${r.coins} 丢${r.lost.toFixed(0)} 累计${minutes.toFixed(0)}分 等级${Object.values(save.upgrades).join('/')}`);
    }
    if (done) break;
  }
  console.log('搬家得爪印', moveHouse(save));
  buyPerk(save, 'alarm');
  while (buyPerk(save, 'yield'));
}

console.log('\n收工时机对比（每档 300 局平均收入）');
for (const levels of [0, 15, 35]) {
  const row = [0.5, 0.6, 0.7, 0.8, 0.85, 0.9, 0.95, 0.99, 2].map((cashoutAt) => {
    let coins = 0;
    for (let s = 0; s < 300; s++) {
      const sv = newSave(0);
      sv.upgrades = { dig: levels, crew: Math.round(levels / 2), carry: levels, brace: levels, value: levels };
      coins += playRun(sv, { ...TYPICAL, cashoutAt }, s).coins;
    }
    return `${cashoutAt > 1 ? '硬挖' : cashoutAt}:${Math.round(coins / 300)}`;
  });
  console.log(`等级${levels}`, row.join('  '));
}

console.log('\n点击的作用（新手第一局，地震值 88% 收工，100 局平均）');
for (const [tapsPerSecond, crackHit] of [[0, 0], [1, 0], [3, 0], [5, 0], [1, 0.75], [3, 0.5], [3, 0.75], [3, 1]] as const) {
  let coins = 0, depth = 0, duration = 0;
  for (let s = 0; s < 100; s++) {
    const r = playRun(newSave(0), { tapsPerSecond, crackHit, cashoutAt: 0.88 }, s);
    coins += r.coins; depth += r.depth; duration += r.duration;
  }
  console.log(`每秒 ${tapsPerSecond} 下、裂缝命中 ${crackHit * 100}%：币 ${(coins / 100).toFixed(0)}，深 ${(depth / 100).toFixed(0)}m，时长 ${(duration / 100).toFixed(0)}s`);
}
