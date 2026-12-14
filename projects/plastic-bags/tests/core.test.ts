import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  AD_BALANCE,
  BIG_BAG_COUNT,
  BIG_BAG_FOLDS,
  BIG_BAG_INTERVAL,
  BOX_CAPACITY,
  FAMILY,
  FEEL,
  FOLDS_PER_BAG,
  MIN_OFFLINE_POPUP_SECONDS,
  ROOMS,
  TOOLS,
  TOTAL_BAGS,
} from '../src/config/balance.ts';
import { COLLECTION } from '../src/config/collection.ts';
import {
  canTrialTool,
  canUseHelper,
  canUseSnack,
  markRoomInterstitialShown,
  shouldShowRoomInterstitial,
} from '../src/core/adPolicy.ts';
import * as E from '../src/core/economy.ts';
import { formatDuration, formatExact, formatNumber } from '../src/core/format.ts';
import * as G from '../src/core/game.ts';
import { newSave, parseSave } from '../src/core/save.ts';
import { simulatePlaythrough } from '../tools/bot.ts';

const T0 = new Date(2026, 11, 12, 10, 0, 0).getTime();
const HOUR = 3600_000;

test('数字与时长格式化（只舍不入）', () => {
  assert.equal(formatExact(987654), '987,654');
  assert.equal(formatNumber(9999.9), '9999');
  assert.equal(formatNumber(12345), '1.23万');
  assert.equal(formatNumber(1e8), '1亿');
  assert.equal(formatDuration(3600 * 3 + 120), '3 小时 2 分钟');
});

test('存档往返一致，损坏数据安全回退不越界', () => {
  const save = newSave(T0);
  save.bagsFolded = 12345;
  save.tidyValue = 6789;
  save.techniqueLevel = 5;
  save.familyLevels.grandma = 12;
  save.toolsOwned = ['clip'];
  save.discoveredHeirlooms = ['cup', 'spoon'];
  assert.deepEqual(parseSave(JSON.stringify(save), T0 + 1000), save);

  for (const bad of ['', '{', null, undefined, [], { version: 9 }]) {
    assert.deepEqual(parseSave(bad, T0), newSave(T0));
  }
  const fixed = parseSave(
    {
      version: 1,
      bagsFolded: 9_999_999,
      tidyValue: -100,
      techniqueLevel: 999,
      familyLevels: { grandma: 'bad', grandpa: 999 },
      toolsOwned: ['clip', 'fake', 'clip'],
      offlineSeconds: 1e9,
    },
    T0,
  );
  assert.equal(fixed.bagsFolded, TOTAL_BAGS);
  assert.equal(fixed.tidyValue, 0);
  assert.equal(fixed.techniqueLevel, 40);
  assert.equal(fixed.familyLevels.grandma, 0);
  assert.equal(fixed.familyLevels.grandpa, 50);
  assert.deepEqual(fixed.toolsOwned, ['clip']);
  assert.equal(fixed.offlineSeconds, 2 * 3600);
});

test('三折成袋、快速连点限速8次/秒、手熟连击与停手清零', () => {
  const save = newSave(T0);
  const g = G.createGame(save, 1);

  // 前两次点按只折不完成，第三次凑够 3 折才产出 1 袋
  assert.equal(G.tapFold(g, T0 + 10), true);
  assert.equal(save.bagsFolded, 0);
  assert.equal(G.tapFold(g, T0 + 20), true);
  assert.equal(save.bagsFolded, 0);
  assert.equal(G.tapFold(g, T0 + 30), true);
  assert.equal(save.bagsFolded, 1);
  assert.equal(g.comboCount, 1);

  // 1 秒内超过 8 次点按会被限速
  for (let i = 0; i < 10; i++) G.tapFold(g, T0 + 40 + i);
  assert.equal(g.tapTimestamps.length, 8);

  // 连续 10 袋触发连击 +20%，停手 2 秒清零
  const g2 = G.createGame(newSave(T0), 9);
  for (let i = 0; i < 10 * FOLDS_PER_BAG; i++) {
    G.tapFold(g2, T0 + i, true);
  }
  assert.equal(g2.comboCount, FEEL.comboThreshold);
  const before = g2.save.tidyValue;
  for (let i = 0; i < FOLDS_PER_BAG; i++) G.tapFold(g2, T0 + 100 + i, true);
  assert.ok(g2.save.tidyValue - before >= FEEL.comboMultiplier - 1e-6);

  G.stepGame(g2, FEEL.comboDecaySeconds + 0.1, T0 + 3000, false);
  assert.equal(g2.comboCount, 0);
});

test('每 50 个出现大号编织袋（6折算10个）；每 100 个满箱由外公搬走', () => {
  const save = newSave(T0);
  save.manualBagsTotal = BIG_BAG_INTERVAL - 1;
  const g = G.createGame(save, 2);
  assert.equal(g.currentBagIsBig, true);

  for (let i = 0; i < BIG_BAG_FOLDS - 1; i++) {
    G.tapFold(g, T0 + i, true);
  }
  assert.equal(save.bagsFolded, 0);
  G.tapFold(g, T0 + 99, true);
  assert.equal(save.bagsFolded, BIG_BAG_COUNT);

  // 凑够 100 个触发满箱
  save.boxCount = BOX_CAPACITY - 1;
  const g3 = G.createGame(save, 3);
  for (let i = 0; i < FOLDS_PER_BAG; i++) G.tapFold(g3, T0 + 200 + i, true);
  assert.equal(save.boxCount, 0);
  assert.equal(save.boxesCarried, 1);
  assert.ok(g3.events.some((e) => e.type === 'box_full'));
});

test('成长公式：手法、家人10级出师×1.5、工具全局×1.25、收藏每件+2%', () => {
  const save = newSave(T0);
  save.tidyValue = 1e9;
  assert.equal(E.buyTechnique(save), true);
  assert.equal(E.foldsPerTap(save, T0), 2);

  // 解锁并买到 10 级外婆出师
  for (let i = 0; i < 10; i++) assert.equal(E.buyFamily(save, 'grandma'), true);
  const grandma = FAMILY[0]!;
  assert.ok(Math.abs(E.totalFamilyRate(save, T0) - grandma.baseRate * 10 * 1.5) < 1e-9);

  // 清空第 1 间房后解锁晾衣夹
  save.bagsFolded = ROOMS[0]!.cumulative;
  assert.equal(E.buyTool(save, 'clip'), true);
  assert.equal(E.toolMultiplier(save, T0), 1.25);

  // 收藏 30 件老物件 = +60%
  save.discoveredHeirlooms = COLLECTION.map((c) => c.id);
  assert.ok(Math.abs(E.collectionMultiplier(save) - 1.6) < 1e-9);
});

test('离线收益：5分钟门槛、上限截断、防回拨手机时间、只领一次、看广告翻倍', () => {
  const save = newSave(T0);
  save.familyLevels.grandma = 5;
  const g = G.createGame(save, 1);

  // 回拨时间不产生收益
  G.accrueOffline(save, T0 - 3600_000);
  assert.equal(save.offlineSeconds, 0);

  // 离线 10 小时截断到 2 小时初始上限
  G.accrueOffline(save, T0 + 10 * HOUR);
  assert.equal(save.offlineSeconds, 2 * 3600);
  assert.ok(save.offlineSeconds >= MIN_OFFLINE_POPUP_SECONDS);

  const est = E.offlineEstimate(save);
  const claimed = G.claimOffline(g, 2);
  assert.equal(claimed.bags, est.bags * 2);
  assert.equal(save.offlineSeconds, 0);
  assert.equal(E.offlineEstimate(save).bags, 0);
});

test('广告频控：点心冷却与日限、请外援日限、工具试用一次、插屏第3间起且间隔5分钟', () => {
  const save = newSave(T0);
  assert.equal(canUseSnack(save, T0), true);
  assert.equal(G.activateSnack(save, T0), true);
  assert.equal(canUseSnack(save, T0 + 1000), false);
  assert.equal(canUseSnack(save, T0 + AD_BALANCE.snackCooldownSec * 1000 + 1), true);

  for (let i = 0; i < AD_BALANCE.helperDailyLimit; i++) {
    assert.ok(G.activateHelperBurst(G.createGame(save, 1), T0) > 0);
  }
  assert.equal(canUseHelper(save, T0), false);

  // 工具试用每件仅 1 次
  assert.equal(canTrialTool(save, 'clip', T0), true);
  assert.equal(G.activateToolTrial(save, 'clip', T0), true);
  assert.equal(canTrialTool(save, 'clip', T0 + 700_000), false);

  // 插屏前两间不出，第3间起可出，5分钟冷却
  assert.equal(shouldShowRoomInterstitial(save, 0, T0), false);
  assert.equal(shouldShowRoomInterstitial(save, 1, T0), false);
  assert.equal(shouldShowRoomInterstitial(save, 2, T0), true);
  markRoomInterstitialShown(save, T0);
  assert.equal(shouldShowRoomInterstitial(save, 3, T0 + 60_000), false);
  assert.equal(shouldShowRoomInterstitial(save, 3, T0 + 301_000), true);
});

test('7 天签到第 7 天送老花镜（点按 +10%）与每日小委托领奖', () => {
  const save = newSave(T0);
  for (let d = 0; d < 7; d++) {
    const res = G.claimCheckIn(save, T0 + d * 24 * HOUR);
    assert.ok(res !== null);
  }
  assert.equal(save.glassesOwned, true);
  assert.ok(Math.abs(E.foldsPerTap(save, T0 + 7 * 24 * HOUR) - 1.1) < 1e-9);

  save.quests[0]!.progress = save.quests[0]!.target;
  const before = save.tidyValue;
  const reward = G.claimQuest(save, 0);
  assert.ok(reward > 0);
  assert.equal(save.tidyValue, before + reward);
  assert.equal(G.claimQuest(save, 0), 0);
});

test('数值节奏守卫：首间3分钟左右清空，看广告约5天/不看约7-8天通关，全家人与全工具均上场', () => {
  const ad = simulatePlaythrough(true);
  const noAd = simulatePlaythrough(false);

  assert.ok(ad.rooms[0]!.onlineMinutes <= 3.5, `首间耗时 ${ad.rooms[0]!.onlineMinutes.toFixed(1)} 分钟偏慢`);
  assert.ok(ad.endDay >= 4 && ad.endDay <= 6, `看广告第 ${ad.endDay} 天通关，应在 4-6 天`);
  assert.ok(noAd.endDay >= 6 && noAd.endDay <= 9, `不看广告第 ${noAd.endDay} 天通关，应在 6-9 天`);
  assert.equal(ad.toolsOwned, TOOLS.length);
  for (const lv of ad.familyLevels) {
    assert.ok(lv >= 1, `5 位家人终局都应被买到，实际 [${ad.familyLevels.join(',')}]`);
  }
});
