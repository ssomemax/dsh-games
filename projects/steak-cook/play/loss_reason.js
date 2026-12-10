/* ============================================================================
 * 结算页那一句「主要差在……」：找出得分最低的一项，再按评分公式找出扣分最多的原因
 * 公式见 physics/si_engine.js 的 evaluateResult，两处要一起改；由 scripts/build.mjs 内嵌进 game.js
 * ============================================================================ */
'use strict';

// list: [[扣了多少分, 说法], ...]，返回扣得最多的那条说法
function biggest(list) {
  return list.reduce(function (a, b) { return b[0] > a[0] ? b : a; })[1];
}

var WHY = {
  '熟度': function (r) {
    var gap = Math.abs(r.coreMax - r.targetCore).toFixed(1);
    return '中心' + (r.coreMax < r.targetCore ? '低' : '高') + '了 ' + gap + '℃';
  },
  '焦壳': function (r, st) {
    return biggest([
      [100 - Math.min(100, r.avgCrust / 65 * 100), '表皮上色不够'],
      [r.avgChar * 1.25, '表皮煎糊了'],
      [st.oilSmokePenalty * 0.8, '锅太热，油一直在冒烟']
    ]);
  },
  '灰边': function () { return '外圈煎老的一层偏厚'; },
  '融脂': function (r, st) {
    return st.hasFatCapEdge && st.fatCapRendered < 35 ? '侧面的油边没煎化' : '里面的油花还没化开';
  },
  '香气': function (r, st) {
    if (!st.butterAdded) return st.oilSmokePenalty > 8 ? '油烟盖住了肉香' : '没下黄油，香味不够';
    return biggest([
      [80 - Math.min(100, st.aromaScore) * 0.8, '黄油没淋够'],
      [st.butterBurnScore * 0.9, '黄油烧苦了'],
      [st.aromaticBurnScore * 0.85, '香料烧苦了']
    ]);
  },
  '汁水': function (r) { return r.slicedEarly ? '切早了，肉汁流走了' : '外层太热，肉汁挤干了'; }
};

function lossLine(report, st) {
  var worst = report.dims.reduce(function (a, b) { return b.score < a.score ? b : a; });
  if (worst.score >= 90) return '六项都在 90 分以上';
  return '主要差在' + worst.label + ' ' + worst.score + ' 分：' + WHY[worst.label](report, st);
}

module.exports = { lossLine: lossLine };
