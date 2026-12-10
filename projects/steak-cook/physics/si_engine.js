/* ============================================================================
 * 《你会煎牛排吗》严格 SI 国际单位制 20 层热质耦合传热引擎
 * 唯一数据源：data/steak_culinary_knowledge_base.json (v3 / schema 1.2.0)
 * 单位约定：长度 m、质量 kg、时间 s、能量 J、功率 W、温度 ℃/K
 * 支持：连续 0–2100W 燃气旋钮功率、独立三香料多选萃取/焦苦、六维评分与 S~D- 诊断评级
 * ============================================================================ */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SteakSIPhysics = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var N_LAYERS = 20;
  var FIXED_DT = 0.1;               // 固定物理子步长 0.1 s (10 Hz)
  var SIGMA_SB = 5.670374419e-8;    // 斯蒂芬-玻尔兹曼常数 W/(m^2*K^4)
  var EMISSIVITY_MEAT = 0.85;       // 肉表面发射率
  var H_AIR = 10.0;                 // 静止空气自然对流换热系数 W/(m^2*K)
  var T_AMB = 22.0;                 // 默认厨房室温 ℃
  var RH_AMB = 0.45;                // 厨房相对湿度
  var T_START_MEAT = 18.0;          // 室温回温后下锅初温 ℃
  var L_VAP = 2.26e6;               // 水汽化潜热 J/kg
  var RHO_WATER = 1000.0;           // 液态水密度 kg/m^3
  var RHO_LEAN = 1070.0;            // 瘦牛肉密度 kg/m^3
  var RHO_FAT = 920.0;              // 牛脂密度 kg/m^3
  var K_CRUST_DRY = 0.14;           // 脱水干焦壳导热系数 W/(m*K)
  var H_CONTACT_OIL = 480.0;        // 有油贴锅接触换热系数 W/(m^2*K)
  var H_CONTACT_DRY = 250.0;        // 无油干煎接触换热系数 W/(m^2*K)
  var STOVE_POWERS_W = [0, 250, 850, 1500, 2100]; // 离火/小火/中火/大火/猛火
  var STOVE_NAMES_ZH = ['离', '小', '中', '大', '猛'];
  var MAX_STOVE_W = 2100.0;

  var CUT_GEOM = {
    filet_mignon: { area: 0.0074, perim: 0.31 },
    ribeye: { area: 0.0095, perim: 0.39 },
    striploin: { area: 0.0092, perim: 0.39 },
    chuck_eye: { area: 0.0088, perim: 0.37 },
    flat_iron: { area: 0.0098, perim: 0.41 },
    t_bone_porterhouse: { area: 0.0112, perim: 0.43 }
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  function hexToRgb(hex) {
    var h = String(hex || '#7D6A62').replace('#', '');
    return [
      parseInt(h.slice(0, 2), 16) || 0,
      parseInt(h.slice(2, 4), 16) || 0,
      parseInt(h.slice(4, 6), 16) || 0
    ];
  }

  function lerpRgb(c1, c2, t) {
    t = clamp(t, 0, 1);
    return [
      Math.round(c1[0] + (c2[0] - c1[0]) * t),
      Math.round(c1[1] + (c2[1] - c1[1]) * t),
      Math.round(c1[2] + (c2[2] - c1[2]) * t)
    ];
  }

  // 单一数据源：严格读取知识库 doneness_windows.levels 温度中点与 color_hex，
  // 依据该层全程经历的不可逆最高峰值温度 layerPeakTemp[i] 映射熟度色泽（降温绝不反红）
  function donenessColorFromPeakTemp(kb, peakTempC) {
    var levels = kb.doneness_windows.levels;
    var stops = [{ t: 38.0, rgb: hexToRgb('#7A1C24') }]; // 近生深红基准
    for (var i = 0; i < levels.length; i++) {
      var lv = levels[i];
      var midT = i === levels.length - 1
        ? lv.final_core_temp_c.min + 3.0
        : (lv.final_core_temp_c.min + lv.final_core_temp_c.max) * 0.5;
      stops.push({ t: midT, rgb: hexToRgb(lv.color_hex) });
    }
    // 焦壳外层高温美拉德褐化与碳化（>=135℃）
    stops.push({ t: 132.0, rgb: hexToRgb('#736058') });
    stops.push({ t: 155.0, rgb: [106, 56, 34] });
    stops.push({ t: 225.0, rgb: [46, 25, 16] });

    if (peakTempC <= stops[0].t) return stops[0].rgb.slice();
    for (var s = 0; s < stops.length - 1; s++) {
      if (peakTempC <= stops[s + 1].t) {
        var frac = (peakTempC - stops[s].t) / (stops[s + 1].t - stops[s].t);
        return lerpRgb(stops[s].rgb, stops[s + 1].rgb, frac);
      }
    }
    return stops[stops.length - 1].rgb.slice();
  }

  // 单一数据源：表面焦壳视觉色泽与美拉德/碳化积分完全共用同一套 crust/charAmt 变量
  function crustColorFromState(rawRgb, crustVal, charVal) {
    var searedCol = [102, 50, 32];
    var charCol = [38, 22, 16];
    var out = lerpRgb(rawRgb, searedCol, clamp((crustVal || 0) / 88.0, 0, 1));
    if (charVal > 5) {
      out = lerpRgb(out, charCol, clamp(charVal / 72.0, 0, 1));
    }
    return out;
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function radFlux(tempC, ambC, eps) {
    var tK = tempC + 273.15;
    var aK = ambC + 273.15;
    var tK2 = tK * tK;
    var aK2 = aK * aK;
    return eps * SIGMA_SB * (tK2 * tK2 - aK2 * aK2);
  }

  function satVaporDensity(tempC) {
    var tc = clamp(tempC, 0.0, 100.0);
    var pSat = 610.94 * Math.exp((17.625 * tc) / (tc + 243.04));
    return (pSat * 0.018015) / (8.31446 * (tc + 273.15));
  }

  var RHO_V_AMB = RH_AMB * satVaporDensity(T_AMB);

  function evapCoolFlux(tempC, waterActivity) {
    if (tempC <= T_AMB + 5.0 || waterActivity <= 0) return 0;
    var dRhoV = satVaporDensity(tempC) - RHO_V_AMB;
    if (dRhoV <= 0) return 0;
    var tFilmK = 0.5 * (Math.min(tempC, 120.0) + T_AMB) + 273.15;
    var rhoAirFilm = 352.9 / tFilmK;
    var hMass = H_AIR / (rhoAirFilm * 1007.0 * 0.84);
    return hMass * waterActivity * dRhoV * L_VAP;
  }

  function powerToNearestLevel(powerW) {
    var best = 0;
    var bestDist = Math.abs(powerW - STOVE_POWERS_W[0]);
    for (var i = 1; i < STOVE_POWERS_W.length; i++) {
      var d = Math.abs(powerW - STOVE_POWERS_W[i]);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  }

  function createSimulation(kb, opts) {
    opts = opts || {};
    var tc = kb.metadata.thermal_constants;
    var cut = findById(kb.cuts, opts.cutId || 'ribeye');
    var grade = findById(kb.marbling_grades.normalized_tiers, opts.gradeId || 'aus_m3');
    var pan = findById(kb.cookware_profiles, opts.panId || 'cast_iron');
    var surfaceState = findById(kb.prep_and_surface_moisture.surface_states, opts.surfaceStateId || 'pat_dry');
    var oil = null;
    if (opts.oilId && opts.oilId !== 'none') {
      oil = findById(kb.cooking_fats_and_oils, opts.oilId);
    } else if (opts.oilId !== 'none') {
      oil = findById(kb.cooking_fats_and_oils, 'canola_oil');
    }
    var butterData = findById(kb.cooking_fats_and_oils, 'unsalted_butter');
    var placementBuffers = kb.aromatics_and_extraction.placement_thermal_buffers;
    var fatCapCfg = kb.fat_cap_rendering || {
      char_onset_temp_c: 225.0,
      rendered_tallow_smoke_point_c: 205.0,
      rendered_tallow_h_contact_w_m2_k: 460.0,
      fat_cap_specific_heat_j_kg_k: 2200.0,
      impacts: {
        rendered_well: { min_rendered_pct: 75, max_char_pct: 20, crust_bonus: 6, fat_score_bonus: 10, aroma_bonus: 12 },
        under_rendered: { max_rendered_pct: 35, crust_penalty: 6, fat_score_penalty: 18, aroma_penalty: 6 },
        over_charred: { min_char_pct: 30, crust_penalty: 14, aroma_penalty: 14 }
      }
    };

    // 独立三种香料严格读取知识库参数：拍蒜、百里香、迷迭香
    var aromaticSpecs = {
      garlic: findById(kb.aromatics_and_extraction.ingredients, 'garlic_crushed_skin_on'),
      thyme: findById(kb.aromatics_and_extraction.ingredients, 'fresh_thyme'),
      rosemary: findById(kb.aromatics_and_extraction.ingredients, 'fresh_rosemary')
    };

    var thicknessMm = typeof opts.thicknessMm === 'number' ? opts.thicknessMm : cut.typical_thickness_mm.default;
    var L0 = thicknessMm / 1000.0;
    var dx = L0 / N_LAYERS;
    var geom = CUT_GEOM[cut.id] || CUT_GEOM.ribeye;
    var areaM2 = geom.area;
    var perimM = geom.perim;

    var imfPct = clamp(grade.imf_pct.default * 0.72 + cut.imf_pct.default * 0.28, 1.5, 48.0);
    var imfFrac = imfPct / 100.0;
    var rhoWet = RHO_LEAN * (1.0 - imfFrac) + RHO_FAT * imfFrac;

    var kDeltaCut = ((cut.imf_pct.default - 11.0) / 100.0) * (tc.beef_fat_conductivity_w_m_k - tc.lean_beef_conductivity_w_m_k) * 0.25;
    var kWet = clamp(grade.thermal_conductivity_w_m_k + kDeltaCut, 0.24, 0.48);
    var cpDeltaCut = ((cut.imf_pct.default - 11.0) / 100.0) * (-1500.0) * 0.25;
    var cpWet = clamp(grade.specific_heat_j_kg_k + cpDeltaCut, 2550.0, 3600.0);
    var fatMeltC = grade.fat_melting_point_c.default;

    var panHeatCap = pan.typical_mass_kg.default * pan.specific_heat_j_kg_k;
    var panEmissivity = pan.id === 'tri_ply_stainless' ? 0.42 : (pan.id === 'carbon_steel' ? 0.72 : 0.84);
    var panEnvArea = 0.145;
    var panAirH = 16.0;

    var hasInitialOil = !!oil;
    var baseHContact = (hasInitialOil ? H_CONTACT_OIL : H_CONTACT_DRY) * (cut.bone_contact_efficiency_modifier || 1.0);

    var bulkWaterDensity = rhoWet * 0.73 * (1.0 - imfFrac);
    var pellicleExtraMm = surfaceState.id === 'overnight_air_dry' ? 0.0 : 0.030;
    var surfWaterAreaKgM2 = (surfaceState.surface_water_layer_mm + pellicleExtraMm) * 1e-3 * RHO_WATER;
    var surfWaterDensityInit = surfWaterAreaKgM2 / dx;

    var initTempC = typeof opts.initialMeatTempC === 'number' ? opts.initialMeatTempC : T_START_MEAT;
    var T = new Float64Array(N_LAYERS);
    var prevT = new Float64Array(N_LAYERS);
    var maxT = new Float64Array(N_LAYERS);
    var W = new Float64Array(N_LAYERS);
    var WInit = new Float64Array(N_LAYERS);
    var fatMelted = new Float64Array(N_LAYERS);

    for (var i = 0; i < N_LAYERS; i++) {
      T[i] = initTempC;
      prevT[i] = initTempC;
      maxT[i] = initTempC;
      var w0 = (i === 0 || i === N_LAYERS - 1) ? surfWaterDensityInit : bulkWaterDensity;
      W[i] = w0;
      WInit[i] = w0;
      fatMelted[i] = 0;
    }

    var startPanTemp = typeof opts.initialPanTempC === 'number'
      ? opts.initialPanTempC
      : (pan.id === 'non_stick' ? 205.0 : 220.0);
    var initLvl = typeof opts.stoveLevel === 'number' ? clamp(Math.round(opts.stoveLevel), 0, 4) : 3;
    var initPowerW = typeof opts.stovePowerW === 'number' ? clamp(opts.stovePowerW, 0, MAX_STOVE_W) : STOVE_POWERS_W[initLvl];

    var state = {
      N: N_LAYERS,
      dt: FIXED_DT,
      L0: L0,
      L: L0,
      dx: dx,
      thicknessMm: thicknessMm,
      areaM2: areaM2,
      perimM: perimM,
      steakMassKg: rhoWet * areaM2 * L0,
      imfPct: imfPct,
      rhoWet: rhoWet,
      kWet: kWet,
      cpWet: cpWet,
      fatMeltC: fatMeltC,
      panHeatCap: panHeatCap,
      baseHContact: baseHContact,
      cut: cut,
      grade: grade,
      pan: pan,
      oil: oil,
      surfaceState: surfaceState,
      butterData: butterData,
      aromaticSpecs: aromaticSpecs,
      thermalConstants: tc,
      // 本块牛排要煎到的中心温：缺省为部位理想温，顾客点名熟度时由调用方指定
      targetCoreC: typeof opts.targetCoreC === 'number' ? opts.targetCoreC : cut.recommended_core_temp_c.ideal,

      T: T,
      prevT: prevT,
      maxT: maxT,
      layerPeakTemp: maxT, // 单一数据源：每层全程不可逆最高峰值温度
      W: W,
      WInit: WInit,
      fatMelted: fatMelted,
      panTemp: startPanTemp,
      prevPanTemp: startPanTemp,
      stoveLevel: powerToNearestLevel(initPowerW),
      stovePowerW: initPowerW,
      mode: 'sear',

      sideFlippedParity: 0,
      flipCount: 0,
      lastFlipTime: 0,
      searTime: 0,
      restTime: 0,
      crust: [0, 0],
      charAmt: [0, 0],
      butterAdded: false,
      butterTime: 0,
      bastingActiveTimer: 0,

      // 西冷等带厚脂肪帽部位的立煎油边与现炼牛油状态
      hasFatCapEdge: !!(cut.has_fat_cap && cut.requires_fat_cap_presear),
      posture: 'flat', // 'flat' | 'edge'
      fatCapTemp: initTempC,
      fatCapRendered: 0,
      fatCapChar: 0,
      fatCapEdgeTime: 0,
      renderedTallow: 0,
      fatCapGoldenNotified: false,

      // 独立三香料开关与各自受热/萃取/过萃累计
      aromatics: { garlic: false, thyme: false, rosemary: false },
      aromaticsAdded: false,
      aromaticsPlacement: 'atop_steak_basted',
      aromaticHotSec: { garlic: 0, thyme: 0, rosemary: 0 },
      rosemaryExtractSec: 0,
      aromaScore: 0,
      butterBurnScore: 0,
      aromaticBurnScore: 0,
      oilSmokePenalty: 0,
      oilSmoking: false,
      coatingOverheat: false,

      pullCoreTemp: initTempC,
      peakCoreTemp: initTempC,
      restPeakReached: false,
      restDownTicks: 0,

      maxFourierSeen: 0,
      surfaceBroke100Time: [null, null],
      maillardTriggered: false,
      butterGoldenNotified: false,
      aromaticBurnNotified: false
    };

    function getCoreTemp() {
      return (state.T[9] + state.T[10]) * 0.5;
    }

    function syncAromaticsFlag() {
      state.aromaticsAdded = !!(state.aromatics.garlic || state.aromatics.thyme || state.aromatics.rosemary);
    }

    function getLayerK(idx, curDx) {
      var wInit = state.WInit[idx];
      var wetFrac = wInit > 1e-9 ? clamp(state.W[idx] / wInit, 0, 1) : 0;
      var kTemp = state.kWet * (1.0 + 0.0028 * clamp(state.T[idx] - 20.0, 0.0, 75.0));
      if (idx === 0 || idx === N_LAYERS - 1) {
        var faceCrust = idx === 0 ? state.crust[0] : state.crust[1];
        var dDryM = Math.min(curDx * 0.65, (0.00028 + 0.00018 * clamp(faceCrust / 100.0, 0, 1)) * (1.0 - wetFrac));
        return curDx / (dDryM / K_CRUST_DRY + (curDx - dDryM) / kTemp);
      }
      var dryInternal = 1.0 - wetFrac;
      return kTemp * (1.0 - 0.30 * dryInternal);
    }

    function getLayerVolHeatCap(idx) {
      var wInit = state.WInit[idx];
      var wetFrac = wInit > 1e-9 ? clamp(state.W[idx] / wInit, 0, 1) : 0;
      var scale = (idx === 0 || idx === N_LAYERS - 1) ? (0.72 + 0.28 * wetFrac) : (0.82 + 0.18 * wetFrac);
      return state.rhoWet * state.cpWet * scale;
    }

    function getButterThermalState(oilTempC) {
      var list = state.butterData.basting_thermal_states;
      for (var i = 0; i < list.length; i++) {
        if (oilTempC >= list[i].temp_c.min && oilTempC <= list[i].temp_c.max) {
          return list[i];
        }
      }
      if (oilTempC > 145.0 && oilTempC < 160.0) {
        var t = (oilTempC - 145.0) / 15.0;
        return {
          stage: 'beurre_noisette_hot_edge',
          heat_transfer_coeff_w_m2_k: 400.0 - 20.0 * t,
          aroma_generation_rate: 1.0 - 0.7 * t,
          burn_rate: 0.02 + 0.38 * t
        };
      }
      if (oilTempC < 35.0) {
        return { stage: 'solid', heat_transfer_coeff_w_m2_k: H_AIR, aroma_generation_rate: 0, burn_rate: 0 };
      }
      return list[list.length - 1];
    }

    function flip() {
      if (state.mode !== 'sear') return;
      if (state.posture === 'edge') state.posture = 'flat';
      for (var i = 0; i < N_LAYERS / 2; i++) {
        var j = N_LAYERS - 1 - i;
        var tmp;
        tmp = state.T[i]; state.T[i] = state.T[j]; state.T[j] = tmp;
        tmp = state.prevT[i]; state.prevT[i] = state.prevT[j]; state.prevT[j] = tmp;
        tmp = state.maxT[i]; state.maxT[i] = state.maxT[j]; state.maxT[j] = tmp;
        tmp = state.W[i]; state.W[i] = state.W[j]; state.W[j] = tmp;
        tmp = state.WInit[i]; state.WInit[i] = state.WInit[j]; state.WInit[j] = tmp;
        tmp = state.fatMelted[i]; state.fatMelted[i] = state.fatMelted[j]; state.fatMelted[j] = tmp;
      }
      var cTmp = state.crust[0]; state.crust[0] = state.crust[1]; state.crust[1] = cTmp;
      var chTmp = state.charAmt[0]; state.charAmt[0] = state.charAmt[1]; state.charAmt[1] = chTmp;
      state.sideFlippedParity = 1 - state.sideFlippedParity;
      state.flipCount++;
      state.lastFlipTime = state.searTime;
    }

    function setStoveLevel(lvl) {
      var l = clamp(Math.round(lvl), 0, STOVE_POWERS_W.length - 1);
      state.stoveLevel = l;
      state.stovePowerW = STOVE_POWERS_W[l];
    }

    function setStovePowerW(watts) {
      var w = clamp(watts, 0, MAX_STOVE_W);
      if (w < 40) w = 0;
      state.stovePowerW = w;
      state.stoveLevel = powerToNearestLevel(w);
    }

    function addButter() {
      if (state.butterAdded || state.mode !== 'sear') return false;
      state.butterAdded = true;
      state.butterTime = state.searTime;
      var dTButter = (0.025 * 2200.0 * Math.max(0, state.panTemp - 10.0) + 0.025 * 0.16 * 334000.0) / state.panHeatCap;
      state.panTemp = Math.max(T_AMB, state.panTemp - dTButter);
      return true;
    }

    function toggleAromatic(key) {
      if (state.mode !== 'sear' || !state.aromaticSpecs[key]) return false;
      state.aromatics[key] = !state.aromatics[key];
      syncAromaticsFlag();
      return state.aromatics[key];
    }

    function setAromatic(key, enabled) {
      if (state.mode !== 'sear' || !state.aromaticSpecs[key]) return false;
      state.aromatics[key] = !!enabled;
      syncAromaticsFlag();
      return state.aromatics[key];
    }

    function addAromatics(placement) {
      if (state.mode !== 'sear') return false;
      if (placement === 'pan_oil_pool' || placement === 'atop_steak_basted') {
        state.aromaticsPlacement = placement;
      }
      state.aromatics.garlic = true;
      state.aromatics.thyme = true;
      syncAromaticsFlag();
      return true;
    }

    function toggleAromaticsPlacement() {
      state.aromaticsPlacement = state.aromaticsPlacement === 'atop_steak_basted'
        ? 'pan_oil_pool'
        : 'atop_steak_basted';
      return state.aromaticsPlacement;
    }

    function triggerBaste(durationSec) {
      if (!state.butterAdded || state.mode !== 'sear') return false;
      state.bastingActiveTimer = Math.max(state.bastingActiveTimer, durationSec || 0.85);
      return true;
    }

    function setPosture(p) {
      if (state.mode !== 'sear' || !state.hasFatCapEdge) return false;
      state.posture = p === 'edge' ? 'edge' : 'flat';
      return true;
    }

    function toggleEdgeSear() {
      if (state.mode !== 'sear' || !state.hasFatCapEdge) return 'flat';
      state.posture = state.posture === 'edge' ? 'flat' : 'edge';
      return state.posture;
    }

    function startRest() {
      state.mode = 'rest';
      state.posture = 'flat';
      state.restTime = 0;
      state.pullCoreTemp = getCoreTemp();
      state.peakCoreTemp = state.pullCoreTemp;
      state.restPeakReached = false;
      state.restDownTicks = 0;
      for (var i = 0; i < N_LAYERS; i++) state.prevT[i] = state.T[i];
    }

    // 复制一份当前牛排并立刻离火醒肉，用来推算「现在起锅，余温会到几度」，不影响正在煎的这块
    function forkToRest() {
      var fork = createSimulation(kb, opts);
      Object.keys(state).forEach(function (key) {
        var v = state[key];
        if (v instanceof Float64Array) fork.state[key].set(v);
        else if (Array.isArray(v)) fork.state[key] = v.slice();
        else if (key === 'aromatics' || key === 'aromaticHotSec') {
          for (var k in v) fork.state[key][k] = v[k];
        } else if (v === null || typeof v !== 'object') fork.state[key] = v;
      });
      fork.startRest();
      return fork;
    }

    function getCurrentFourier() {
      var maxFo = 0;
      for (var i = 0; i < N_LAYERS; i++) {
        var alpha = getLayerK(i, state.dx) / getLayerVolHeatCap(i);
        var fo = alpha * FIXED_DT / (state.dx * state.dx);
        if (fo > maxFo) maxFo = fo;
      }
      return maxFo;
    }

    function step() {
      var dt = FIXED_DT;
      var events = {
        broke100: false,
        maillardOnset: false,
        panHitButterWindow: false,
        panButterOverheat: false,
        butterGolden: false,
        oilSmokingStart: false,
        aromaticBurning: false,
        fatCapGolden: false,
        restPeakReached: false
      };

      var prevPan = state.panTemp;
      state.prevPanTemp = prevPan;
      for (var p = 0; p < N_LAYERS; p++) state.prevT[p] = state.T[p];

      var cookedFrac = 0;
      for (var c = 0; c < N_LAYERS; c++) {
        if (state.maxT[c] > 55.0) cookedFrac += clamp((state.maxT[c] - 55.0) / 25.0, 0, 1) / N_LAYERS;
      }
      var curL = state.L0 * (1.0 - 0.08 * cookedFrac);
      var curDx = curL / N_LAYERS;
      state.L = curL;
      state.dx = curDx;

      var kArr = new Float64Array(N_LAYERS);
      var capArr = new Float64Array(N_LAYERS);
      for (var i = 0; i < N_LAYERS; i++) {
        kArr[i] = getLayerK(i, curDx);
        capArr[i] = getLayerVolHeatCap(i);
        var fo = (kArr[i] / capArr[i]) * dt / (curDx * curDx);
        if (fo > state.maxFourierSeen) state.maxFourierSeen = fo;
      }

      var qBot = 0;
      var qTop = 0;
      var powerPanToSteak = 0;
      var powerBasteFromPan = 0;

      var tCavity = T_AMB + (state.panTemp - T_AMB) * 0.60;

      if (state.mode === 'sear') {
        state.searTime += dt;

        var topWetFrac = state.WInit[N_LAYERS - 1] > 1e-9 ? clamp(state.W[N_LAYERS - 1] / state.WInit[N_LAYERS - 1], 0, 1) : 0;
        var topAw = 0.12 + 0.72 * topWetFrac;
        var qTopAir = H_AIR * (T_AMB - state.T[N_LAYERS - 1])
          - radFlux(state.T[N_LAYERS - 1], T_AMB, EMISSIVITY_MEAT)
          - evapCoolFlux(state.T[N_LAYERS - 1], topAw);

        if (state.posture === 'edge' && state.hasFatCapEdge) {
          // 竖立煎油边：厚脂肪帽表层(约1.8mm)直接触锅导热化油，低导热牛脂阻隔肉心使主肉正反面悬空不拉厚灰边
          state.fatCapEdgeTime += dt;
          var capArea = clamp(state.perimM * 0.36 * curL, 0.0022, 0.0065);
          var cCap = RHO_FAT * capArea * 0.0018 * (fatCapCfg.fat_cap_specific_heat_j_kg_k || 2200.0);
          var tallowLub = clamp((state.oil ? 0.75 : 0) + state.renderedTallow * 1.4, 0, 1);
          var hCap = lerp(320.0, 480.0, tallowLub);
          var qCap = hCap * (state.panTemp - state.fatCapTemp);
          powerPanToSteak = Math.max(0, qCap * capArea);
          var qCapToMeat = 42.0 * (state.fatCapTemp - getCoreTemp());
          var dTCap = (qCap - qCapToMeat) * capArea * dt / cCap;
          state.fatCapTemp = clamp(state.fatCapTemp + dTCap, T_AMB, 310.0);

          if (state.fatCapTemp >= 115.0) {
            var renderRate = clamp((state.fatCapTemp - 110.0) / 50.0, 0.35, 1.95) * 1.45;
            state.fatCapRendered = clamp(state.fatCapRendered + renderRate * dt, 0, 100);
            state.renderedTallow = clamp(state.renderedTallow + renderRate * 0.0115 * dt, 0, 1);
            state.aromaScore = clamp(state.aromaScore + 0.14 * dt, 0, 100);
          }
          var capCharOnset = fatCapCfg.char_onset_temp_c || 225.0;
          if (state.fatCapTemp > capCharOnset) {
            state.fatCapChar = clamp(state.fatCapChar + (state.fatCapTemp - capCharOnset) * 0.28 * dt, 0, 100);
          } else if (state.fatCapRendered > 98.0 && state.fatCapTemp > 195.0) {
            state.fatCapChar = clamp(state.fatCapChar + (state.fatCapTemp - 195.0) * 0.08 * dt, 0, 100);
          }
          if (state.fatCapRendered >= 85.0 && !state.fatCapGoldenNotified) {
            state.fatCapGoldenNotified = true;
            events.fatCapGolden = true;
          }

          var botWetFracE = state.WInit[0] > 1e-9 ? clamp(state.W[0] / state.WInit[0], 0, 1) : 0;
          var botAwE = 0.12 + 0.72 * botWetFracE;
          qBot = 14.0 * (tCavity - state.T[0]) + radFlux(tCavity, state.T[0], 0.38) - evapCoolFlux(state.T[0], botAwE);
          qTop = qTopAir;
        } else {
          // 平放煎制：若无外加油但西冷已炼出天然牛油，接触换热系数按炼油量提升
          var tallowBoostH = (!state.oil && state.renderedTallow > 0)
            ? lerp(H_CONTACT_DRY, fatCapCfg.rendered_tallow_h_contact_w_m2_k || 460.0, clamp(state.renderedTallow / 0.45, 0, 1)) * (state.cut.bone_contact_efficiency_modifier || 1.0)
            : state.baseHContact;
          var hBot = state.butterAdded
            ? H_CONTACT_OIL * (state.cut.bone_contact_efficiency_modifier || 1.0)
            : tallowBoostH;
          qBot = hBot * (state.panTemp - state.T[0]);
          powerPanToSteak = qBot * state.areaM2;

          // 平放时侧边厚脂肪帽仅受温和锅腔环境影响，无法获得直接触锅高导热
          if (state.hasFatCapEdge) {
            var flatCapEq = Math.min(98.0, 68.0 + (state.panTemp - 140.0) * 0.25);
            state.fatCapTemp += (flatCapEq - state.fatCapTemp) * 0.03 * dt;
          }
        }

        var pOffset = placementBuffers[state.aromaticsPlacement].temp_offset_c;
        var aromEffTemp = state.panTemp + pOffset;
        var aromKeys = ['garlic', 'thyme', 'rosemary'];

        if (state.butterAdded && state.bastingActiveTimer > 0 && state.posture !== 'edge') {
          state.bastingActiveTimer = Math.max(0, state.bastingActiveTimer - dt);
          var bOilT = Math.max(T_AMB, state.panTemp - 4.0);
          var bState = getButterThermalState(bOilT);
          qTop = bState.heat_transfer_coeff_w_m2_k * (bOilT - state.T[N_LAYERS - 1]);
          powerBasteFromPan = Math.max(0, qTop * state.areaM2 * 0.65);

          // 三种独立香料分别按知识库萃取速率与温窗累加香气倍率
          var herbMult = 1.0;
          var activeHerbs = 0;
          for (var ai = 0; ai < aromKeys.length; ai++) {
            var ak = aromKeys[ai];
            if (!state.aromatics[ak]) continue;
            activeHerbs++;
            var spec = state.aromaticSpecs[ak];
            if (aromEffTemp >= spec.optimal_extraction_temp_c.min && aromEffTemp <= spec.optimal_extraction_temp_c.max) {
              herbMult += 0.28 * Math.min(2.0, spec.extraction_speed_multiplier);
            }
          }
          // 合理多选组合奖励
          if (activeHerbs >= 2) herbMult += 0.12;

          if (bState.aroma_generation_rate > 0) {
            state.aromaScore = clamp(state.aromaScore + bState.aroma_generation_rate * herbMult * 2.5 * dt, 0, 100);
          }
          if (bState.stage === 'beurre_noisette_golden' && !state.butterGoldenNotified) {
            state.butterGoldenNotified = true;
            events.butterGolden = true;
          }
        } else {
          qTop = qTopAir;
        }

        // 即使未淋油，若在温油池或肉顶投放了香料，也以较缓速率静态释香
        if (state.aromaticsAdded && (!state.butterAdded || state.bastingActiveTimer <= 0)) {
          for (var si = 0; si < aromKeys.length; si++) {
            var sk = aromKeys[si];
            if (!state.aromatics[sk]) continue;
            var sSpec = state.aromaticSpecs[sk];
            if (aromEffTemp >= sSpec.optimal_extraction_temp_c.min && aromEffTemp <= sSpec.optimal_extraction_temp_c.max) {
              state.aromaScore = clamp(state.aromaScore + 0.35 * Math.min(2.0, sSpec.extraction_speed_multiplier) * dt, 0, 100);
            }
          }
        }

        if (state.butterAdded) {
          var bNow = getButterThermalState(state.panTemp);
          if (bNow.burn_rate > 0.05) {
            state.butterBurnScore = clamp(state.butterBurnScore + bNow.burn_rate * 4.2 * dt, 0, 100);
          }
          if (state.panTemp >= 100 && state.panTemp <= 122 && (state.searTime - state.butterTime) < 12) {
            powerBasteFromPan += 90.0;
          }
        }

        // 独立监控三种香料各自的焦苦阈值与迷迭香过萃上限
        if (state.aromaticsAdded) {
          for (var bi = 0; bi < aromKeys.length; bi++) {
            var bk = aromKeys[bi];
            if (!state.aromatics[bk]) continue;
            var bSpec = state.aromaticSpecs[bk];
            if (aromEffTemp > bSpec.burn_threshold_temp_c) {
              state.aromaticHotSec[bk] += dt;
              if (state.aromaticHotSec[bk] > bSpec.burn_exposure_limit_s * 0.25) {
                state.aromaticBurnScore = clamp(state.aromaticBurnScore + 3.0 * dt, 0, 100);
                if (!state.aromaticBurnNotified) {
                  state.aromaticBurnNotified = true;
                  events.aromaticBurning = true;
                }
              }
            }
            if (bk === 'rosemary' && bSpec.over_extraction_limit_s && aromEffTemp >= bSpec.optimal_extraction_temp_c.min) {
              state.rosemaryExtractSec += dt;
              if (state.rosemaryExtractSec > bSpec.over_extraction_limit_s) {
                state.aromaticBurnScore = clamp(state.aromaticBurnScore + 1.2 * dt, 0, 100);
              }
            }
          }
        }

        // 锅具能量守恒：连续 0–2100W 燃气功率
        var pStove = state.stovePowerW;
        var hPanEff = pStove < 40 ? 25.0 : panAirH;
        var qPanLoss = hPanEff * (state.panTemp - T_AMB) + radFlux(state.panTemp, T_AMB, panEmissivity);
        var pPanLoss = qPanLoss * panEnvArea;
        var dTPan = (pStove - pPanLoss - powerPanToSteak - powerBasteFromPan) * dt / state.panHeatCap;
        state.panTemp = clamp(state.panTemp + dTPan, T_AMB, 330.0);

        var prevSmoke = state.oilSmoking;
        var activeSmokePt = state.butterAdded
          ? state.butterData.smoke_point_c.default
          : (state.oil ? state.oil.smoke_point_c.default : (state.renderedTallow >= 0.25 ? (fatCapCfg.rendered_tallow_smoke_point_c || 205.0) : 265.0));
        state.oilSmoking = state.panTemp > activeSmokePt;
        if (state.oilSmoking) {
          state.oilSmokePenalty = clamp(state.oilSmokePenalty + (state.panTemp - activeSmokePt) * 0.08 * dt, 0, 35);
          if (!prevSmoke) events.oilSmokingStart = true;
        }
        state.coatingOverheat = state.pan.id === 'non_stick' && state.panTemp > state.pan.max_safe_temp_c;

        if (prevPan > 145.0 && state.panTemp <= 145.0 && !state.butterAdded) {
          events.panHitButterWindow = true;
        }
        if (prevPan < 158.0 && state.panTemp >= 158.0 && (state.butterAdded || state.aromaticsAdded)) {
          events.panButterOverheat = true;
        }
      } else {
        state.restTime += dt;
        var restAw = 0.99;
        qBot = H_AIR * (T_AMB - state.T[0])
          - radFlux(state.T[0], T_AMB, EMISSIVITY_MEAT)
          - evapCoolFlux(state.T[0], restAw);
        qTop = H_AIR * (T_AMB - state.T[N_LAYERS - 1])
          - radFlux(state.T[N_LAYERS - 1], T_AMB, EMISSIVITY_MEAT)
          - evapCoolFlux(state.T[N_LAYERS - 1], restAw);
      }

      var nextT = new Float64Array(N_LAYERS);
      var sideRatio = (state.perimM * curDx) / state.areaM2;

      for (var k = 0; k < N_LAYERS; k++) {
        var qIn = 0;
        var qOut = 0;
        if (k === 0) {
          qIn = qBot;
        } else {
          var kLeft = (2.0 * kArr[k - 1] * kArr[k]) / (kArr[k - 1] + kArr[k]);
          qIn = kLeft * (state.T[k - 1] - state.T[k]) / curDx;
        }
        if (k === N_LAYERS - 1) {
          qOut = -qTop;
        } else {
          var kRight = (2.0 * kArr[k] * kArr[k + 1]) / (kArr[k] + kArr[k + 1]);
          qOut = kRight * (state.T[k] - state.T[k + 1]) / curDx;
        }

        var qSide = 0;
        if (state.mode === 'sear') {
          qSide = (18.0 * (tCavity - state.T[k]) + radFlux(tCavity, state.T[k], 0.45)) * sideRatio;
        } else {
          qSide = (H_AIR * (T_AMB - state.T[k])
            - radFlux(state.T[k], T_AMB, EMISSIVITY_MEAT)
            - evapCoolFlux(state.T[k], 0.99)) * sideRatio;
        }

        var cArea = capArr[k] * curDx;
        var dEArea = (qIn - qOut + qSide) * dt;
        var tCand = state.T[k] + dEArea / cArea;

        if (tCand >= tc.boiling_point_clamp_c && state.W[k] > 0) {
          var excessE = (tCand - tc.boiling_point_clamp_c) * cArea;
          var evapMassArea = excessE / L_VAP;
          var availMassArea = state.W[k] * curDx;
          if (evapMassArea <= availMassArea) {
            state.W[k] = Math.max(0, (availMassArea - evapMassArea) / curDx);
            tCand = tc.boiling_point_clamp_c;
          } else {
            var leftoverE = excessE - availMassArea * L_VAP;
            state.W[k] = 0;
            tCand = tc.boiling_point_clamp_c + leftoverE / cArea;
          }
        }

        nextT[k] = tCand;
      }

      var bottomPhysIdx = state.sideFlippedParity;
      var prevBotT = state.T[0];
      for (var m = 0; m < N_LAYERS; m++) {
        state.T[m] = nextT[m];
        if (nextT[m] > state.maxT[m]) state.maxT[m] = nextT[m];
        if (nextT[m] >= state.fatMeltC) {
          var meltRate = clamp((nextT[m] - state.fatMeltC) / 14.0, 0.08, 1.5) * 0.032;
          state.fatMelted[m] = clamp(state.fatMelted[m] + meltRate * dt, 0, 1);
        }
      }

      if (state.mode === 'sear') {
        if (state.posture === 'flat') {
          var botT = state.T[0];
          if (prevBotT <= tc.boiling_point_clamp_c + 0.5 && botT > tc.boiling_point_clamp_c + 0.5) {
            if (state.surfaceBroke100Time[bottomPhysIdx] === null) {
              state.surfaceBroke100Time[bottomPhysIdx] = state.searTime;
              events.broke100 = true;
            }
          }

          if (botT >= tc.maillard_onset_c) {
            if (!state.maillardTriggered) {
              state.maillardTriggered = true;
              events.maillardOnset = true;
            }
            var mRate;
            if (botT < tc.maillard_rapid_range_c.min) {
              mRate = 0.55 + 1.15 * ((botT - tc.maillard_onset_c) / (tc.maillard_rapid_range_c.min - tc.maillard_onset_c));
            } else if (botT <= tc.maillard_rapid_range_c.max) {
              mRate = 2.15;
            } else {
              mRate = 2.35;
            }
            state.crust[0] = clamp(state.crust[0] + mRate * state.surfaceState.crust_modifier * dt, 0, 100);
          }

          if (botT > tc.pyrolysis_charring_onset_c) {
            state.charAmt[0] = clamp(state.charAmt[0] + (botT - tc.pyrolysis_charring_onset_c) * 0.22 * dt, 0, 100);
          } else if (state.crust[0] > 97.0 && botT > 195.0) {
            state.charAmt[0] = clamp(state.charAmt[0] + (botT - 195.0) * 0.04 * dt, 0, 100);
          }
        }
      } else {
        var cNow = getCoreTemp();
        if (cNow > state.peakCoreTemp + 0.002) {
          state.peakCoreTemp = cNow;
          state.restDownTicks = 0;
        } else if (state.restTime >= 25.0) {
          state.restDownTicks++;
          if (!state.restPeakReached && (cNow <= state.peakCoreTemp - 0.04 || state.restDownTicks >= 12)) {
            state.restPeakReached = true;
            events.restPeakReached = true;
          }
        }
      }

      return events;
    }

    function getGrayBandMm() {
      var thr = tc.gray_band_threshold_c;
      var count = 0;
      for (var i = 0; i < N_LAYERS; i++) {
        var isCrustSkin = (i === 0 || i === N_LAYERS - 1) && state.maxT[i] >= 130.0;
        if (!isCrustSkin && state.maxT[i] > thr) count++;
      }
      return (count * state.thicknessMm / N_LAYERS) * 0.5;
    }

    function getDonenessInfo(coreC) {
      var levels = kb.doneness_windows.levels;
      if (coreC < 48.0) {
        return { id: 'blue_rare', name_zh: '近生', color_hex: '#7A1C24' };
      }
      for (var i = 0; i < levels.length; i++) {
        var lv = levels[i];
        var nextMin = i + 1 < levels.length ? levels[i + 1].final_core_temp_c.min : 999;
        var upper = (lv.final_core_temp_c.max + nextMin) * 0.5;
        if (coreC <= upper || i === levels.length - 1) {
          return lv;
        }
      }
      return levels[levels.length - 1];
    }

    function getGradeStamp(total) {
      if (total >= 95) return 'S';
      if (total >= 90) return 'A+';
      if (total >= 85) return 'A';
      if (total >= 78) return 'B+';
      if (total >= 70) return 'B';
      if (total >= 55) return 'C';
      if (total >= 35) return 'D';
      return 'D-';
    }

    function pickRoast(total, coreMax, grayMm, sGray, avgChar, butterBurn, aromBurn) {
      if (coreMax < 40.0) {
        return '这牛排再晚点送医，就要自己跑回草原了';
      }
      if (coreMax > 72.0 || avgChar > 35.0) {
        return '恭喜成功炼成一块耐嚼的优质活性炭';
      }
      if (butterBurn > 30.0 || aromBurn > 25.0) {
        return '锅温拉满炼焦蒜，苦得米其林主厨连夜辞职';
      }
      var fImpR = (fatCapCfg && fatCapCfg.impacts) || {};
      var overCharMin = (fImpR.over_charred && fImpR.over_charred.min_char_pct) || 30.0;
      var underRendMax = (fImpR.under_rendered && fImpR.under_rendered.max_rendered_pct) || 35.0;
      if (state.hasFatCapEdge && state.fatCapChar >= overCharMin) {
        return '西冷油边炼过头焦黑了，苦味抢了肉香';
      }
      if (state.hasFatCapEdge && state.fatCapRendered < underRendMax && total < 90) {
        return '西冷厚油边没立着煎，嚼起来像白橡皮筋';
      }
      if (total >= 90) {
        return '刀落粉心、灰边如纸，后厨主厨的位置让给你';
      }
      if (grayMm > 5.0 && sGray < 82) {
        return '外层橡胶鞋底，中间勉强还能抢救一下';
      }
      if (total >= 78) {
        return '火候相当老道，离封神只差临门一勺油';
      }
      if (total >= 55) {
        return '能吃但不够惊艳，下次勤翻面少发呆';
      }
      return '牛要是知道自己最后煎成这样，估计会气活';
    }

    function evaluateResult(slicedEarly) {
      var coreMax = (state.layerPeakTemp[9] + state.layerPeakTemp[10]) * 0.5;
      var targetCore = state.targetCoreC;
      var grayMm = getGrayBandMm();
      var avgCrust = (state.crust[0] + state.crust[1]) * 0.5;
      var avgChar = (state.charAmt[0] + state.charAmt[1]) * 0.5;

      // 六维独立评分：熟度、焦壳、灰边、融脂、香气、汁水（与视觉切面共用同一套峰值温与焦壳积分）
      var diffCore = Math.abs(coreMax - targetCore);
      var sDoneness = Math.round(clamp(100 - diffCore * 8.5, 5, 100));

      var crustBase = avgCrust >= 65 ? 100 : (avgCrust / 65.0) * 100;
      var sCrust = Math.round(clamp(crustBase - avgChar * 1.25 - state.oilSmokePenalty * 0.8, 5, 100));

      var idealGray = Math.max(2.6, state.thicknessMm * 0.165);
      var sGray = Math.round(clamp(100 - Math.max(0, grayMm - idealGray) * 14.0, 5, 100));

      var meltSum = 0;
      for (var i = 2; i < N_LAYERS - 2; i++) meltSum += state.fatMelted[i];
      var meltRatio = meltSum / (N_LAYERS - 4);
      var sFat = Math.round(clamp(25 + meltRatio * 75, 10, 100));

      var sAroma;
      if (!state.grade.butter_basting_recommended && !state.butterAdded) {
        var herbBonus = state.aromaticsAdded ? Math.min(8, state.aromaScore * 0.25) : 0;
        sAroma = Math.round(clamp(88 + herbBonus - state.oilSmokePenalty * 0.8 - state.aromaticBurnScore * 0.85, 20, 98));
      } else {
        sAroma = Math.round(clamp(20 + state.aromaScore * 0.8 - state.butterBurnScore * 0.9 - state.aromaticBurnScore * 0.85, 5, 100));
      }

      // 仅对带可立煎厚脂肪帽的部位（如西冷）按知识库 fat_cap_rendering.impacts 联动评分
      if (state.hasFatCapEdge && fatCapCfg && fatCapCfg.impacts) {
        var rw = fatCapCfg.impacts.rendered_well;
        var ur = fatCapCfg.impacts.under_rendered;
        var oc = fatCapCfg.impacts.over_charred;
        if (oc && state.fatCapChar >= oc.min_char_pct) {
          sCrust = Math.round(clamp(sCrust - oc.crust_penalty, 5, 100));
          sAroma = Math.round(clamp(sAroma - oc.aroma_penalty, 5, 100));
        } else if (rw && state.fatCapRendered >= rw.min_rendered_pct && state.fatCapChar < rw.max_char_pct) {
          sCrust = Math.round(clamp(sCrust + rw.crust_bonus, 5, 100));
          sFat = Math.round(clamp(sFat + rw.fat_score_bonus, 10, 100));
          sAroma = Math.round(clamp(sAroma + rw.aroma_bonus, 5, 100));
        } else if (ur && state.fatCapRendered < ur.max_rendered_pct) {
          sCrust = Math.round(clamp(sCrust - ur.crust_penalty, 5, 100));
          sFat = Math.round(clamp(sFat - ur.fat_score_penalty, 10, 100));
          sAroma = Math.round(clamp(sAroma - ur.aroma_penalty, 5, 100));
        }
      }

      var over68 = 0;
      for (var j = 1; j < N_LAYERS - 1; j++) {
        if (state.layerPeakTemp[j] > tc.severe_moisture_squeeze_c) over68++;
      }
      var squeezePen = Math.max(0, (over68 / (N_LAYERS - 2)) - 0.25) * 65.0;
      var earlyPen = slicedEarly ? 28.0 : 0.0;
      var dryBonus = state.surfaceState.water_retention_bonus_pct || 0;
      var sJuice = Math.round(clamp(100 - squeezePen - earlyPen + dryBonus - (state.coatingOverheat ? 10 : 0), 10, 100));

      var total = Math.round(
        sDoneness * 0.26 +
        sCrust * 0.18 +
        sGray * 0.14 +
        sFat * 0.14 +
        sAroma * 0.14 +
        sJuice * 0.14
      );
      var doneness = getDonenessInfo(coreMax);
      var centerColorRgb = donenessColorFromPeakTemp(kb, coreMax);
      var stamp = getGradeStamp(total);
      var roast = pickRoast(total, coreMax, grayMm, sGray, avgChar, state.butterBurnScore, state.aromaticBurnScore);

      return {
        total: total,
        stamp: stamp,
        roast: roast,
        doneness: doneness,
        centerColorRgb: centerColorRgb,
        coreMax: coreMax,
        targetCore: targetCore,
        grayMm: grayMm,
        carryoverC: Math.max(0, state.peakCoreTemp - state.pullCoreTemp),
        avgCrust: avgCrust,
        avgChar: avgChar,
        hasFatCapEdge: state.hasFatCapEdge,
        fatCapRendered: state.fatCapRendered,
        fatCapChar: state.fatCapChar,
        renderedTallow: state.renderedTallow,
        dims: [
          { label: '熟度', score: sDoneness },
          { label: '焦壳', score: sCrust },
          { label: '灰边', score: sGray },
          { label: '融脂', score: sFat },
          { label: '香气', score: sAroma },
          { label: '汁水', score: sJuice }
        ]
      };
    }

    return {
      state: state,
      getCoreTemp: getCoreTemp,
      getGrayBandMm: getGrayBandMm,
      getCurrentFourier: getCurrentFourier,
      getButterThermalState: getButterThermalState,
      getDonenessInfo: getDonenessInfo,
      flip: flip,
      setPosture: setPosture,
      toggleEdgeSear: toggleEdgeSear,
      setStoveLevel: setStoveLevel,
      setStovePowerW: setStovePowerW,
      addButter: addButter,
      toggleAromatic: toggleAromatic,
      setAromatic: setAromatic,
      addAromatics: addAromatics,
      toggleAromaticsPlacement: toggleAromaticsPlacement,
      triggerBaste: triggerBaste,
      startRest: startRest,
      forkToRest: forkToRest,
      step: step,
      evaluateResult: evaluateResult
    };
  }

  return {
    N_LAYERS: N_LAYERS,
    FIXED_DT: FIXED_DT,
    MAX_STOVE_W: MAX_STOVE_W,
    STOVE_POWERS_W: STOVE_POWERS_W,
    STOVE_NAMES_ZH: STOVE_NAMES_ZH,
    hexToRgb: hexToRgb,
    donenessColorFromPeakTemp: donenessColorFromPeakTemp,
    crustColorFromState: crustColorFromState,
    createSimulation: createSimulation
  };
});
