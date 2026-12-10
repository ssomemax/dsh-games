/* ============================================================================
 * 烹饪节奏：默认快进，遇到需要玩家留意的提示就减速，随后自己恢复
 * 纯逻辑，不碰画布与物理；由 scripts/build.mjs 内嵌进 game.js
 * ============================================================================ */
'use strict';

var CRUISE = { sear: 4, rest: 15 };
var NEAR_SCALE = 2;       // 临近起锅：仍然推进，但留出反应时间
var NOTICE_SEC = 2.5;     // 普通提示的减速时长（真实秒）

function createPace() {
  var stage = 'sear';
  var auto = true;        // 玩家是否允许自动快进
  var pressed = false;    // 按住按钮临时快进
  var slowLeft = 0;
  var near = false;
  var stopped = false;

  function cruise() { return near ? NEAR_SCALE : CRUISE[stage]; }

  function scale() {
    if (pressed) return cruise();
    if (!auto || stopped || slowLeft > 0) return 1;
    return cruise();
  }

  return {
    reset: function (nextStage, leadSec) {
      stage = nextStage;
      slowLeft = leadSec || 0;
      near = false;
      stopped = false;
      pressed = false;
    },
    tick: function (dt) {
      if (slowLeft > 0) slowLeft = Math.max(0, slowLeft - dt);
    },
    scale: scale,
    press: function (on) { pressed = !!on; },
    toggle: function () {
      if (scale() > 1) {
        auto = false;
      } else {
        auto = true;
        stopped = false;
        slowLeft = 0;
      }
    },
    // kind: 'notice' 减速片刻 | 'near' 之后只以 2 倍前进 | 'final' 停在 1 倍
    // 返回是否真的从快进降了下来，供调用方决定要不要响提示音
    brake: function (kind) {
      var wasFast = scale() > 1;
      if (kind === 'final') stopped = true;
      else slowLeft = NOTICE_SEC;
      if (kind === 'near') near = true;
      pressed = false;
      return wasFast;
    }
  };
}

module.exports = { createPace: createPace, CRUISE: CRUISE };
