import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BALANCE, UPGRADES } from '../src/config/balance.ts';
import { TREASURES } from '../src/config/treasures.ts';
import { markInterstitialShown, shouldShowInterstitial } from '../src/core/adPolicy.ts';
import { formatDuration, formatNumber } from '../src/core/format.ts';
import * as P from '../src/core/progress.ts';
import * as R from '../src/core/run.ts';
import { newSave, parseSave } from '../src/core/save.ts';
import type { BotStyle } from '../tools/bot.ts';
import { playAndShop, playRun, TYPICAL } from '../tools/bot.ts';

const T0 = new Date(2026, 11, 11, 12).getTime();
const HOUR = 3600_000;

function runUntil(run: R.Run, done: (r: R.Run) => boolean): void {
  for (let i = 0; i < 60 * 3600 && !done(run); i++) R.stepRun(run, 1 / 30);
  assert.ok(done(run), '模拟一小时仍未到达预期状态');
}

test('大数显示只舍不入', () => {
  assert.equal(formatNumber(9999.9), '9999');
  assert.equal(formatNumber(12345), '1.23万');
  assert.equal(formatNumber(99999), '9.99万');
  assert.equal(formatNumber(99999999), '9999万');
  assert.equal(formatNumber(1e8), '1亿');
  assert.equal(formatNumber(1.239e15), '1.23e15');
  assert.equal(formatNumber(9.9999e20), '9.99e20');
  assert.equal(formatDuration(8 * 3600), '8 小时');
  assert.equal(formatDuration(3900), '1 小时 5 分钟');
});

test('宝物守恒：每件只在洞里、背上或窝里，不重复不丢失', () => {
  const save = newSave(T0);
  save.upgrades.crew = 5;
  const run = R.createRun(P.deriveStats(save), 7);
  runUntil(run, (r) => {
    const held = r.haulers.reduce((a, h) => a + h.cargo.length, 0);
    const home = r.bankedByKind.reduce((a, b) => a + b, 0);
    assert.equal(r.ground.length + held + home, r.nextLootId - 1);
    return r.status === 'caving';
  });
  assert.ok(run.banked > 0);
});

test('收工拿到背上的和平安奖；塌方只剩已运回的', () => {
  const make = (): R.Run => {
    const r = R.createRun(P.deriveStats(newSave(T0)), 3);
    runUntil(r, (x) => x.banked > 0 && R.carriedValue(x) > 0);
    return r;
  };
  const a = make();
  const carried = R.carriedValue(a);
  const safe = R.finishRun(a, 'cashout');
  assert.equal(safe.coins, Math.floor((a.banked + carried) * (1 + BALANCE.run.safeBonus)));
  const b = make();
  const ground = R.groundValue(b);
  const fallen = R.finishRun(b, 'collapse');
  assert.equal(fallen.coins, Math.floor(b.banked));
  assert.equal(fallen.lost, ground + carried);
  assert.throws(() => R.finishRun(b, 'collapse'));
});

test('撑住洞顶：每局一次，续挖 20 秒，期间可收工', () => {
  const run = R.createRun(P.deriveStats(newSave(T0)), 5);
  assert.equal(R.holdRoof(run), false);
  runUntil(run, (r) => r.status === 'caving');
  const before = run.time;
  assert.equal(R.holdRoof(run), true);
  runUntil(run, (r) => r.status === 'caving');
  assert.ok(Math.abs(run.time - before - 20) < 0.1);
  assert.equal(R.holdRoof(run), false);
  assert.throws(() => R.finishRun(run, 'cashout'));
});

test('塌方哨：满值后多撑 8 秒，只响一次', () => {
  const save = newSave(T0);
  save.perks.alarm = 1;
  const run = R.createRun(P.deriveStats(save), 5);
  runUntil(run, (r) => r.alarmLeft > 0);
  const at = run.time;
  runUntil(run, (r) => r.status === 'caving');
  assert.ok(Math.abs(run.time - at - BALANCE.run.alarmSeconds) < 0.1);
});

test('升级价格每级按涨价系数上涨，钱不够或满级买不了', () => {
  for (const u of UPGRADES) {
    assert.equal(P.upgradeCost(u.id, 0), u.baseCost);
    assert.ok(Math.abs(P.upgradeCost(u.id, 40) / P.upgradeCost(u.id, 39) - BALANCE.upgradeCostGrowth) < 0.01);
  }
  const save = newSave(T0);
  assert.equal(P.buyUpgrade(save, 'dig'), false);
  save.coins = 1e30;
  while (P.buyUpgrade(save, 'crew'));
  assert.equal(P.deriveStats(save).haulers, 20);
});

test('搬家：500 米解锁，清空花园、保留爪印和历史纪录', () => {
  const save = newSave(T0);
  save.bestDepth = 499.9;
  assert.equal(P.moveHouse(save), 0);
  save.bestDepth = 500;
  save.recordDepth = 500;
  save.coins = 99;
  save.upgrades.dig = 9;
  assert.equal(P.moveHouse(save), 5);
  assert.deepEqual([save.coins, save.upgrades.dig, save.bestDepth, save.recordDepth, save.moves], [0, 0, 0, 500, 1]);
  assert.ok(P.buyPerk(save, 'alarm') && P.buyPerk(save, 'yield'));
  assert.equal(P.deriveStats(save).value, 1.5);
  assert.equal(P.buyPerk(save, 'alarm'), false);
});

test('离线：封顶 8 小时、回拨时钟不产出、领取一次清零', () => {
  const save = newSave(T0);
  save.bestRunCoins = 1000;
  P.accrueOffline(save, T0 + 2 * HOUR);
  P.accrueOffline(save, T0 + 100 * HOUR);
  assert.equal(P.offlineCoins(save), 2400);
  assert.equal(P.claimOffline(save, 2), 4800);
  assert.equal(P.offlineCoins(save), 0);
  P.accrueOffline(save, T0);
  assert.equal(save.offlineSeconds, 0);
  P.accrueOffline(save, T0 + HOUR);
  assert.equal(P.offlineCoins(save), 300);
});

test('金铲子：每天一次，只作用下一局', () => {
  const save = newSave(T0);
  const normal = P.deriveStats(save).digSpeed;
  P.grantGoldShovel(save, T0);
  assert.equal(P.deriveStats(save).digSpeed, normal * 2);
  save.goldShovelReady = false;
  assert.equal(P.canClaimGoldShovel(save, T0 + HOUR), false);
  assert.equal(P.canClaimGoldShovel(save, T0 + 24 * HOUR), true);
});

test('插屏：前 3 局不出，之后每 3 局最多一次，看过激励视频不叠加', () => {
  const save = newSave(T0);
  const shown: number[] = [];
  for (let run = 1; run <= 12; run++) {
    save.runsTotal++;
    save.runsSinceInterstitial++;
    if (shouldShowInterstitial(save, run === 7)) { shown.push(run); markInterstitialShown(save); }
  }
  assert.deepEqual(shown, [4, 8, 11]);
});

test('存档：往返一致，坏数据不崩、不产生非法数值', () => {
  const save = newSave(T0);
  save.coins = 1234.5;
  save.upgrades.value = 7;
  save.perks.start = 2;
  assert.deepEqual(parseSave(JSON.stringify(save), T0 + 1), save);
  for (const bad of ['', '{', null, undefined, [], { version: 9 }]) assert.deepEqual(parseSave(bad, T0), newSave(T0));
  const fixed = parseSave({ version: 1, coins: -5, upgrades: { dig: 'x', crew: 999 }, prints: 2.7, offlineSeconds: 1e9 }, T0);
  assert.deepEqual([fixed.coins, fixed.upgrades.dig, fixed.upgrades.crew, fixed.prints, fixed.offlineSeconds], [0, 0, 19, 2, 8 * 3600]);
});

test('8 种宝物都能在 500 米内的搬家路上挖到', () => {
  assert.equal(TREASURES.length, 8);
  for (let k = 0; k < 8; k++) {
    assert.equal(R.lootWeight(k, TREASURES[k]!.minDepth - 0.1), 0);
    assert.ok(R.lootWeight(k, 490) > 0);
  }
});

/* 节奏守卫：改数值后若失败，跑 npm run balance 看曲线，再调 config/balance.ts */
test('新手前三局由短到长：首局约一分半，完全不碰屏幕也不超过两分半', () => {
  const mean = (style: BotStyle): number[] => {
    const total = [0, 0, 0, 0];
    for (let s = 0; s < 30; s++) {
      const save = newSave(T0);
      for (let i = 0; i < 4; i++) total[i]! += playAndShop(save, style, s * 10 + i).duration / 30;
      assert.ok(save.upgrades.dig >= 1, '前几局攒的钱至少买得起一级升级');
    }
    return total;
  };
  const typical = mean(TYPICAL), idle = mean({ tapsPerSecond: 0, cashoutAt: BALANCE.run.firstRunAutoCashout });
  assert.ok(typical[0]! >= 70 && typical[0]! <= 100, `首局 ${typical[0]!.toFixed(0)} 秒`);
  assert.ok(typical[0]! < typical[1]! && typical[1]! < typical[2]! && typical[2]! < typical[3]!, typical.map(Math.round).join('/'));
  assert.ok(idle[0]! <= 150, `不碰屏幕首局 ${idle[0]!.toFixed(0)} 秒`);
});

test('按住不放和每秒连点 3 下一样赚，不逼玩家狂点', () => {
  const mean = (style: Partial<BotStyle>): number => {
    let total = 0;
    for (let s = 0; s < 100; s++) total += playRun(newSave(T0), { tapsPerSecond: 0, cashoutAt: 0.88, crackHit: 0.75, ...style }, s).coins;
    return total / 100;
  };
  const hold = mean({ hold: true }), mash = mean({ tapsPerSecond: 3 });
  assert.ok(hold >= mash * 0.95, `按住 ${hold | 0}，连点 ${mash | 0}`);
});

test('节奏：前三局之后单局 3 到 5 分钟，15 到 40 局解锁搬家', () => {
  const save = newSave(T0);
  let runs = 0;
  while (!P.canMove(save) && runs < 60) {
    const r = playAndShop(save, TYPICAL, 1000 + runs++);
    if (runs <= BALANCE.run.openingPace.length) continue;
    assert.ok(r.duration >= 180 && r.duration <= 300, `第 ${runs} 局时长 ${r.duration.toFixed(0)} 秒，应在 180 到 300 秒`);
  }
  assert.ok(runs >= 15 && runs <= 40, `${runs} 局解锁搬家，应在 15 到 40 局`);
});

test('开局点击见效：每秒 3 下，10 秒内到 10 米，且至少比不点快 3 倍', () => {
  const secondsTo10m = (tapsPerSecond: number): number => {
    const run = R.createRun(P.deriveStats(newSave(T0)), 1);
    for (let taps = 0; run.depth < 10; ) {
      taps += tapsPerSecond / 30;
      while (taps >= 1) { R.tapDig(run); taps -= 1; }
      R.stepRun(run, 1 / 30);
    }
    return run.time;
  };
  const tapping = secondsTo10m(3), idle = secondsTo10m(0);
  assert.ok(tapping <= 10 && idle >= tapping * 3, `点击 ${tapping.toFixed(1)} 秒，不点 ${idle.toFixed(1)} 秒`);
});

test('裂缝：点中前冲并累计连击，漏掉扣连击，攒满进狂挖且宝物直接到账', () => {
  const B = BALANCE.run;
  const run = R.createRun(P.deriveStats(newSave(T0)), 5);
  const step = (until: () => boolean): void => {
    for (let i = 0; !until(); i++) { assert.ok(i < 3000, '等太久'); R.stepRun(run, 1 / 30); }
  };
  assert.equal(R.hitCrack(run), null);
  step(() => run.crack !== null);
  const before = run.depth;
  assert.deepEqual(R.hitCrack(run), { combo: 1, frenzy: false });
  assert.equal(R.hitCrack(run), null, '同一条裂缝只能点一次');
  for (let i = 0; i < 15; i++) R.stepRun(run, 1 / 30);
  assert.ok(run.depth - before > 1.5, `重击后只前进了 ${(run.depth - before).toFixed(2)} 米`);
  step(() => run.crack !== null);
  step(() => run.crack === null);
  assert.equal(run.combo, 0);
  for (let i = 1; i <= B.comboForFrenzy; i++) {
    step(() => run.crack !== null);
    assert.equal(R.hitCrack(run)!.frenzy, i === B.comboForFrenzy);
  }
  run.events.length = 0;
  const banked = run.banked;
  step(() => run.frenzyLeft === 0);
  const flown = run.events.flatMap((e) => (e.type === 'flown' ? [e.loot] : []));
  assert.ok(flown.length > 0 && !run.events.some((e) => e.type === 'found'));
  assert.ok(run.banked - banked >= flown.reduce((a, l) => a + l.value, 0));
});

test('会瞄准比手速快更赚：每秒点 1 下抓裂缝，收入超过每秒闷头点 5 下的 1.4 倍', () => {
  const mean = (style: { tapsPerSecond: number; crackHit: number }): number => {
    let total = 0;
    for (let s = 0; s < 60; s++) total += playRun(newSave(T0), { ...style, cashoutAt: 0.88 }, s).coins;
    return total / 60;
  };
  const aiming = mean({ tapsPerSecond: 1, crackHit: 0.75 }), mashing = mean({ tapsPerSecond: 5, crackHit: 0 });
  assert.ok(aiming > mashing * 1.4, `瞄准 ${aiming | 0}，闷头点 ${mashing | 0}`);
});

test('核心决策成立：晚收工比早收工赚，硬挖到塌方比见好就收亏', () => {
  for (const level of [0, 20, 40]) {
    const mean = (cashoutAt: number): number => {
      let total = 0;
      for (let s = 0; s < 80; s++) {
        const save = newSave(T0);
        save.upgrades = { dig: level, crew: Math.min(19, level), carry: level, brace: level, value: level };
        total += playRun(save, { ...TYPICAL, cashoutAt }, s).coins;
      }
      return total / 80;
    };
    const early = mean(0.6), late = mean(0.92), greedy = mean(2);
    assert.ok(late > early * 1.1 && late > greedy * 1.1, `等级 ${level}：早收 ${early | 0}，晚收 ${late | 0}，硬挖 ${greedy | 0}`);
  }
});
