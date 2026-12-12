import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  AD_BALANCE,
  FEEL,
  FILLINGS,
  HELPERS,
  LANTERN_TARGET,
  MAT_CAPACITY,
  MIN_OFFLINE_POPUP_SECONDS,
  POWU_TARGET,
  STEPS_PER_DUMPLING,
  TOOLS,
  TOTAL_DUMPLINGS,
  VENUES,
} from '../src/config/balance.ts';
import { GOODS_COLLECTION, MAIN_GOODS_COUNT } from '../src/config/goods.ts';
import {
  canCallRelatives,
  canTrialTool,
  canUseSoup,
  markVenueInterstitialShown,
  shouldShowVenueInterstitial,
} from '../src/core/adPolicy.ts';
import { getCalendarProductionMultiplier, getFestivalState, isFeastOpen } from '../src/core/calendar.ts';
import * as E from '../src/core/economy.ts';
import { formatDuration, formatExact, formatNumber } from '../src/core/format.ts';
import * as G from '../src/core/game.ts';
import { newSave, parseSave } from '../src/core/save.ts';
import { simulatePlaythrough } from '../tools/bot.ts';

const bjTime = (y: number, m: number, d: number, h = 10, min = 0): number =>
  Date.UTC(y, m - 1, d, h - 8, min, 0);

const T0 = bjTime(2027, 1, 16, 10, 0);
const HOUR = 3600_000;

test('数字与时长格式化（只舍不入）', () => {
  assert.equal(formatExact(99_876_543), '99,876,543');
  assert.equal(formatNumber(9999.9), '9999');
  assert.equal(formatNumber(12345), '1.23万');
  assert.equal(formatNumber(1e8), '1亿');
  assert.equal(formatDuration(3600 * 3 + 120), '3 小时 2 分钟');
});

test('存档往返一致，损坏数据安全回退不越界', () => {
  const save = newSave(T0);
  save.dumplingsMade = 123_456;
  save.nianweiValue = 6789;
  save.techniqueLevel = 5;
  save.helperLevels.grandma = 12;
  save.toolsOwned = ['roller'];
  save.discoveredGoods = ['garlic_jar', 'bamboo_mat'];
  save.selectedFilling = 'chive_egg';
  assert.deepEqual(parseSave(JSON.stringify(save), T0), save);
  assert.equal(parseSave(JSON.stringify(save), T0 + 1000).maxSeenTime, T0 + 1000);

  for (const bad of ['', '{', null, undefined, [], { version: 9 }]) {
    assert.deepEqual(parseSave(bad, T0), newSave(T0));
  }
  const fixed = parseSave(
    {
      version: 1,
      dumplingsMade: 999_999_999,
      nianweiValue: -100,
      techniqueLevel: 999,
      helperLevels: { grandma: 'bad', dad: 999 },
      toolsOwned: ['roller', 'fake', 'roller'],
      selectedFilling: 'invalid_filling',
      offlineSeconds: 1e9,
    },
    T0,
  );
  assert.equal(fixed.dumplingsMade, TOTAL_DUMPLINGS);
  assert.equal(fixed.nianweiValue, 0);
  assert.equal(fixed.techniqueLevel, 60);
  assert.equal(fixed.helperLevels.grandma, 0);
  assert.equal(fixed.helperLevels.dad, 60);
  assert.deepEqual(fixed.toolsOwned, ['roller']);
  assert.equal(fixed.selectedFilling, 'cabbage_pork');
  assert.equal(fixed.offlineSeconds, 2 * 3600);
});

test('三步包饺、8次/秒限速、10连击+20%、停手清零、第88个铜钱饺×8、满18连击元宝饺×3', () => {
  const save = newSave(T0);
  const g = G.createGame(save, 1);

  // 前两步不完成，第三步才产出 1 个饺子
  assert.equal(G.tapMake(g, T0 + 10), true);
  assert.equal(save.dumplingsMade, 0);
  assert.equal(G.tapMake(g, T0 + 20), true);
  assert.equal(save.dumplingsMade, 0);
  assert.equal(G.tapMake(g, T0 + 30), true);
  assert.equal(save.dumplingsMade, 1);
  assert.equal(g.comboCount, 1);

  // 1 秒内超过 8 次点按限速
  for (let i = 0; i < 12; i++) G.tapMake(g, T0 + 40 + i);
  assert.equal(g.tapTimestamps.length, 8);

  // 连续 10 个触发 +20%，停手 2 秒清零
  const g2 = G.createGame(newSave(T0), 9);
  let tIdx = 0;
  while (g2.comboCount < FEEL.comboThreshold) {
    G.tapMake(g2, T0 + tIdx++, true);
  }
  assert.equal(g2.comboCount, FEEL.comboThreshold);
  const beforeCombo = g2.save.nianweiValue;
  const madeBefore = g2.save.dumplingsMade;
  while (g2.save.dumplingsMade === madeBefore) {
    G.tapMake(g2, T0 + 100 + tIdx++, true);
  }
  assert.ok(g2.save.nianweiValue - beforeCombo >= FEEL.comboMultiplier - 1e-6);

  G.stepGame(g2, FEEL.comboDecaySeconds + 0.1, T0 + 3000, false);
  assert.equal(g2.comboCount, 0);

  // 第 18 连击后下一个必出元宝饺（×3）
  const gIngot = G.createGame(newSave(T0), 3);
  let iIdx = 0;
  while (gIngot.comboCount < FEEL.ingotComboInterval) {
    G.tapMake(gIngot, T0 + iIdx++, true);
  }
  assert.equal(gIngot.nextIsIngot, true);
  gIngot.events.length = 0;
  const beforeIngot = gIngot.save.dumplingsMade;
  while (gIngot.save.dumplingsMade === beforeIngot) {
    G.tapMake(gIngot, T0 + 200 + iIdx++, true);
  }
  assert.ok(gIngot.events.some((e) => e.type === 'dumpling_done' && e.isIngot));

  // 第 88 个必出福字铜钱饺（×8），且固定规则不随 rng 波动
  const s88 = newSave(T0);
  s88.manualDumplingsTotal = FEEL.coinInterval - 1;
  const g88 = G.createGame(s88, 7);
  for (let i = 0; i < STEPS_PER_DUMPLING; i++) G.tapMake(g88, T0 + i, true);
  assert.ok(g88.events.some((e) => e.type === 'dumpling_done' && e.isCoin));

  // 满 100 个摆满一张盖帘
  s88.matCount = MAT_CAPACITY - 1;
  for (let i = 0; i < STEPS_PER_DUMPLING; i++) G.tapMake(g88, T0 + 50 + i, true);
  assert.equal(s88.matCount, 0);
  assert.equal(s88.matsCarried, 1);
  assert.ok(g88.events.some((e) => e.type === 'mat_full'));
});

test('成长公式：帮手10/25/50三档出师、后三位自带1级、工具各自独立倍率、7馅料×1.1^F、21年货+2%', () => {
  const save = newSave(T0);
  save.nianweiValue = 1e12;
  assert.equal(E.buyTechnique(save), true);
  assert.ok(Math.abs(E.stepsPerTap(save, T0) - 2 * 1.1) < 1e-9);

  // 奶奶升到 10 / 25 / 50 级出师
  for (let i = 0; i < 10; i++) assert.equal(E.buyHelper(save, 'grandma'), true);
  const gRate10 = HELPERS[0]!.baseRate * 10 * 1.5 * 1.1;
  assert.ok(Math.abs(E.totalHelperRate(save, T0) - gRate10) < 1e-9);

  for (let i = 10; i < 25; i++) assert.equal(E.buyHelper(save, 'grandma'), true);
  assert.equal(E.graduationMultiplier(25), 2.25);
  assert.equal(E.graduationMultiplier(50), 3.375);

  // 推进到第 4 场地解锁张叔一家（自带 1 级）+ 前 3 工具 + 4 种馅料
  save.dumplingsMade = VENUES[2]!.cumulative;
  E.syncHelperUnlocks(save);
  assert.equal(save.helperLevels.zhang, 1);
  assert.equal(E.unlockedFillingsCount(save.dumplingsMade), 4);
  assert.ok(Math.abs(E.fillingMultiplier(save.dumplingsMade) - 1.1 ** 4) < 1e-9);

  assert.equal(E.selectFilling(save, 'sauerkraut'), true);
  assert.equal(save.selectedFilling, 'sauerkraut');

  assert.equal(E.buyTool(save, 'roller'), true);
  assert.equal(E.buyTool(save, 'press'), true);
  assert.equal(E.buyTool(save, 'mold'), true);
  assert.ok(Math.abs(E.toolMultiplier(save, T0) - 1.25 ** 3) < 1e-9);

  // 21 件主年货全部收集
  const mainGoods = GOODS_COLLECTION.filter((g) => g.venueIndex >= 0);
  assert.equal(mainGoods.length, MAIN_GOODS_COUNT);
  save.discoveredGoods = mainGoods.map((g) => g.id);
  assert.ok(Math.abs(E.goodsMultiplier(save) - 1.42) < 1e-9);
});

test('离线收益：5分钟门槛、12小时上限升级、防回拨手机时间、看广告翻倍', () => {
  const save = newSave(T0);
  save.helperLevels.grandma = 6;
  const g = G.createGame(save, 1);

  // 回拨时间不产生离线收益
  G.accrueOffline(save, T0 - 3600_000);
  assert.equal(save.offlineSeconds, 0);

  // 离线 15 小时被初始 2 小时上限截断
  G.accrueOffline(save, T0 + 15 * HOUR);
  assert.equal(save.offlineSeconds, 2 * 3600);
  assert.ok(save.offlineSeconds >= MIN_OFFLINE_POPUP_SECONDS);

  const est = E.offlineEstimate(save);
  const claimed = G.claimOffline(g, 2, T0 + 15 * HOUR);
  assert.equal(claimed.dumplings, est.dumplings * 2);
  assert.equal(save.offlineSeconds, 0);

  // 离线上限升满到 12 小时
  save.nianweiValue = 1e9;
  assert.equal(E.buyOfflineCap(save), true);
  assert.equal(E.buyOfflineCap(save), true);
  assert.equal(E.buyOfflineCap(save), true);
  assert.equal(E.offlineCapSeconds(save), 12 * 3600);
});

test('春节真实日历：腊八/小年两天/春运/除夕×2与20:00开席/初一/初五破五/元宵搓汤圆', () => {
  const laba = bjTime(2027, 1, 15, 9);
  assert.equal(getFestivalState(laba).isLaba, true);
  const sLaba = newSave(laba);
  assert.equal(G.claimLabaPorridge(sLaba, laba), true);
  assert.equal(E.labaMultiplier(sLaba, laba + 60_000), 2);
  assert.equal(G.claimLabaPorridge(sLaba, laba), false);

  for (const d of [30, 31]) {
    const xn = bjTime(2027, 1, d, 12);
    assert.equal(getFestivalState(xn).isXiaonian, true);
    const sXn = newSave(xn);
    const item = G.claimXiaonianSweep(sXn, xn);
    assert.ok(item !== null && item.id === 'sweep_broom');
    assert.ok(sXn.discoveredGoods.includes('sweep_broom'));
  }

  assert.equal(getFestivalState(bjTime(2027, 2, 2, 12)).isChunyun, true);

  // 除夕白天全天 ×2，但未到 20:00 不开席
  const nyeBefore = bjTime(2027, 2, 5, 19, 30);
  assert.equal(getFestivalState(nyeBefore).isNye, true);
  assert.equal(getCalendarProductionMultiplier(nyeBefore), 2);
  assert.equal(isFeastOpen(nyeBefore), false);

  const nyeAfter = bjTime(2027, 2, 5, 20, 0);
  assert.equal(isFeastOpen(nyeAfter), true);
  assert.equal(getFestivalState(nyeAfter).isShousuiWindow, true);

  assert.equal(getFestivalState(bjTime(2027, 2, 6, 9)).isChuyi, true);

  // 初五破五小灶（10万）
  const powu = bjTime(2027, 2, 10, 12);
  const gPowu = G.createGame(newSave(powu), 1);
  assert.equal(G.switchMode(gPowu, 'powu', powu), true);
  gPowu.save.powuDumplings = POWU_TARGET;
  assert.equal(G.isCurrentModeFinished(gPowu), true);
  assert.equal(G.switchMode(gPowu, 'lantern', powu), false);

  // 元宵搓汤圆（5万）
  const lantern = bjTime(2027, 2, 20, 20);
  assert.equal(G.switchMode(gPowu, 'lantern', lantern), true);
  gPowu.save.lanternTangyuan = LANTERN_TARGET;
  assert.equal(G.isCurrentModeFinished(gPowu), true);
});

test('广告频控、7天签到老花镜、每日委托', () => {
  const save = newSave(T0);
  assert.equal(canUseSoup(save, T0), true);
  assert.equal(G.activateSoup(save, T0), true);
  assert.equal(canUseSoup(save, T0 + 1000), false);
  assert.equal(canUseSoup(save, T0 + AD_BALANCE.soupCooldownSec * 1000 + 1), true);

  for (let i = 0; i < AD_BALANCE.relativesDailyLimit; i++) {
    assert.ok(G.activateRelativesBurst(G.createGame(save, 1), T0) > 0);
  }
  assert.equal(canCallRelatives(save, T0), false);

  assert.equal(canTrialTool(save, 'roller', T0), true);
  assert.equal(G.activateToolTrial(save, 'roller', T0), true);
  assert.equal(canTrialTool(save, 'roller', T0 + 700_000), false);

  // 插屏前 2 场地不出，第 3 场地起可出，最多 4 次，间隔 5 分钟
  assert.equal(shouldShowVenueInterstitial(save, 0, T0), false);
  assert.equal(shouldShowVenueInterstitial(save, 1, T0), false);
  assert.equal(shouldShowVenueInterstitial(save, 2, T0), true);
  markVenueInterstitialShown(save, T0);
  assert.equal(shouldShowVenueInterstitial(save, 3, T0 + 60_000), false);
  assert.equal(shouldShowVenueInterstitial(save, 3, T0 + 301_000), true);

  // 7 天签到第 7 天送老花镜
  for (let d = 0; d < 7; d++) {
    assert.ok(G.claimCheckIn(save, T0 + d * 24 * HOUR) !== null);
  }
  assert.equal(save.glassesOwned, true);
  assert.ok(Math.abs(E.stepsPerTap(save, T0 + 7 * 24 * HOUR) - 1.1 * 1.1) < 1e-9);

  // 每日委托领奖
  save.quests[0]!.progress = save.quests[0]!.target;
  const before = save.nianweiValue;
  const reward = G.claimQuest(save, 0);
  assert.ok(reward > 0);
  assert.equal(save.nianweiValue, before + reward);
  assert.equal(G.claimQuest(save, 0), 0);
});

test('数值节奏守卫：首场<=5.5分钟，看广告第7-9天/不看第12-16天通关，6帮手与6工具全上场', () => {
  assert.equal(FILLINGS.length, 7);
  const ad = simulatePlaythrough(true);
  const noAd = simulatePlaythrough(false);

  assert.ok(ad.venues[0]!.onlineMinutes <= 5.5, `首场耗时 ${ad.venues[0]!.onlineMinutes.toFixed(1)} 分钟偏慢`);
  assert.ok(ad.endDay >= 7 && ad.endDay <= 9, `看广告第 ${ad.endDay} 天通关，应在 7-9 天`);
  assert.ok(noAd.endDay >= 12 && noAd.endDay <= 16, `不看广告第 ${noAd.endDay} 天通关，应在 12-16 天`);
  assert.equal(ad.toolsOwned, TOOLS.length);
  for (const lv of ad.helperLevels) {
    assert.ok(lv >= 2, `6 位帮手终局都应升过级，实际 [${ad.helperLevels.join(',')}]`);
  }
});
