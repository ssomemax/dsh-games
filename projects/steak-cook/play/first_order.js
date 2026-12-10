/* ============================================================================
 * 第一单「试刀单」：打开游戏时牛排已在锅里，玩家只做四个动作
 *   翻面 → 关火 → 下黄油 → 看余温预测起锅
 * 火力由主厨代管，轮到玩家时物理时间暂停等待；由 scripts/build.mjs 内嵌进 game.js
 * ============================================================================ */
'use strict';

var ORDER = {
  guest: '三分熟，别煎老了',
  targetC: 55.5,
  windowC: [52.5, 58.5],    // 结算会标成「三分熟」的中心温范围
  bestC: [54, 57],          // 其中最稳的正中段
  forcePullC: 64,           // 预测余温到这里还不起锅，主厨代为起锅
  sim: {
    cutId: 'ribeye',
    gradeId: 'aus_m6',
    panId: 'tri_ply_stainless',
    oilId: 'canola_oil',
    surfaceStateId: 'pat_dry',
    thicknessMm: 20,
    initialPanTempC: 200,
    targetCoreC: 55.5
  }
};

var PRECOOK = { watts: 700, sec: 90 };
var HEAT = { watts: 1500, sec: 20 };
var BUTTER_PAN_C = 155;
var BASTE_SEC = 10;
var BASTE_TAIL_SEC = 40;    // 等待起锅期间继续勺淋的时长

// 每个节拍的物理时间倍率；0 表示停下来等玩家
var BEAT_SCALE = { flip: 0, heat: 4, off: 0, cool: 9, butter: 0, baste: 4, pull: 2, done: 1 };

function createFirstOrder(SI, KB) {
  var sim = SI.createSimulation(KB, ORDER.sim);
  var st = sim.state;
  sim.setStovePowerW(PRECOOK.watts);
  while (st.searTime < PRECOOK.sec) sim.step();

  var beat = 'flip';
  var beatAt = st.searTime;
  var beatPanC = st.panTemp;
  var fork = null;
  var forecast = null;

  function enter(next) {
    beat = next;
    beatAt = st.searTime;
    beatPanC = st.panTemp;
  }

  // 黄油下锅后把锅温稳在榛果香气的温区
  function holdButterHeat() {
    sim.setStovePowerW(st.panTemp > 142 ? 250 : (st.panTemp < 136 ? 1300 : 800));
  }

  return {
    sim: sim,
    order: ORDER,
    beat: function () { return beat; },
    scale: function () { return BEAT_SCALE[beat]; },
    forecast: function () { return forecast; },
    // 自动节拍走到几成（0–1），用来告诉玩家下一步还要等多久
    progress: function () {
      var spent = st.searTime - beatAt;
      if (beat === 'heat') return Math.min(1, spent / HEAT.sec);
      if (beat === 'baste') return Math.min(1, spent / BASTE_SEC);
      if (beat === 'cool') return Math.max(0, Math.min(1, (beatPanC - st.panTemp) / (beatPanC - BUTTER_PAN_C)));
      return 1;
    },

    // 牛排夹把牛排翻过来的那一刻由游戏调用（翻面本身由游戏执行）
    flipped: function () {
      if (beat !== 'flip') return;
      sim.setStovePowerW(HEAT.watts);
      enter('heat');
    },

    act: function (name) {
      if (name !== beat) return false;
      if (name === 'off') {
        sim.setStovePowerW(0);
        enter('cool');
        return true;
      }
      if (name === 'butter') {
        sim.setAromatic('garlic', true);
        sim.setAromatic('thyme', true);
        sim.addButter();
        enter('baste');
        return true;
      }
      if (name === 'pull') {
        enter('done');
        return true;
      }
      return false;
    },

    // 煎制阶段每走一个物理步调用一次
    afterStep: function () {
      var spent = st.searTime - beatAt;
      if (beat === 'heat' && spent >= HEAT.sec) {
        enter('off');
      } else if (beat === 'cool' && st.panTemp <= BUTTER_PAN_C) {
        enter('butter');
      } else if (beat === 'baste') {
        holdButterHeat();
        sim.triggerBaste(0.3);
        if (spent >= BASTE_SEC) enter('pull');
      } else if (beat === 'pull') {
        holdButterHeat();
        if (spent < BASTE_TAIL_SEC) sim.triggerBaste(0.3);
      }
    },

    // 推算「现在起锅，余温会到几度」。一次推算约需上千步，分摊到多帧避免卡顿
    tickForecast: function (maxSteps) {
      if (beat !== 'baste' && beat !== 'pull') return;
      if (!fork) fork = sim.forkToRest();
      for (var i = 0; i < maxSteps && !fork.state.restPeakReached; i++) fork.step();
      if (fork.state.restPeakReached) {
        forecast = fork.state.peakCoreTemp;
        fork = null;
      }
    },

    mustPull: function () { return beat === 'pull' && forecast !== null && forecast >= ORDER.forcePullC; },

    verdict: function (coreMaxC) {
      if (coreMaxC < ORDER.windowC[0]) return 'under';
      return coreMaxC >= ORDER.windowC[1] ? 'over' : 'hit';
    }
  };
}

module.exports = { createFirstOrder: createFirstOrder, ORDER: ORDER };
