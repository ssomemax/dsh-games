import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const kbPath = path.join(projectRoot, 'data', 'steak_culinary_knowledge_base.json');
const kb = JSON.parse(fs.readFileSync(kbPath, 'utf8'));

const require = createRequire(import.meta.url);
const SI = require(path.join(projectRoot, 'physics', 'si_engine.js'));

let passed = 0;
let failed = 0;

function check(name, cond, detail) {
  if (cond) {
    passed++;
    console.log(`[PASS] ${name} -> ${detail}`);
  } else {
    failed++;
    console.error(`[FAIL] ${name} -> ${detail}`);
  }
}

console.log('=== 《你会煎牛排吗》严格 SI 国际单位制离线物理验收 ===');
console.log(`知识库版本: schema ${kb.metadata.schema_version} | 部位 ${kb.cuts.length} | 分级 ${kb.marbling_grades.normalized_tiers.length} | 锅具 ${kb.cookware_profiles.length}\n`);

// ---------------------------------------------------------------------------
// 断言 1：最薄 15 mm 板腱下 Fo <= 0.45，零 NaN
// ---------------------------------------------------------------------------
{
  const sim = SI.createSimulation(kb, {
    cutId: 'flat_iron',
    gradeId: 'aus_m1', // 最瘦导热最快极端边界
    panId: 'cast_iron',
    oilId: 'refined_avocado_oil',
    surfaceStateId: 'pat_dry',
    thicknessMm: 15,
    initialPanTempC: 230,
    stoveLevel: 4 // 猛火 2100W
  });
  let hasNaN = false;
  for (let s = 0; s < 1800; s++) {
    if (s > 0 && s % 250 === 0) sim.flip();
    sim.step();
    for (let i = 0; i < sim.state.N; i++) {
      if (!Number.isFinite(sim.state.T[i]) || !Number.isFinite(sim.state.W[i])) {
        hasNaN = true;
      }
    }
    if (!Number.isFinite(sim.state.panTemp)) hasNaN = true;
  }
  const fo = sim.state.maxFourierSeen;
  check(
    '① 最薄 15mm 板腱数值稳定性 (Fo <= 0.45 且零 NaN)',
    fo <= 0.45 && !hasNaN,
    `maxFo = ${fo.toFixed(4)}, hasNaN = ${hasNaN}, finalCore = ${sim.getCoreTemp().toFixed(1)}℃`
  );
}

// ---------------------------------------------------------------------------
// 断言 2：30 mm 特选级眼肉在 220℃ 铸铁锅高频翻面，中心达 50℃ 耗时落在 210s–360s
// ---------------------------------------------------------------------------
let simRibeyeForRest = null;
{
  const sim = SI.createSimulation(kb, {
    cutId: 'ribeye',
    gradeId: 'usda_choice',
    panId: 'cast_iron',
    oilId: 'refined_avocado_oil',
    surfaceStateId: 'pat_dry',
    thicknessMm: 30,
    initialPanTempC: 220,
    stoveLevel: 3 // 大火 1500W 维持 ~215-225℃
  });
  let timeTo50 = null;
  for (let step = 1; step <= 4500; step++) {
    // 恒温控火模拟玩家维持约 220℃ 铸铁锅，每 30 秒高频翻面
    if (sim.state.panTemp > 224) sim.setStoveLevel(2);
    else if (sim.state.panTemp < 216) sim.setStoveLevel(3);
    if (step % 300 === 0) sim.flip();
    sim.step();
    if (sim.getCoreTemp() >= 50.0) {
      timeTo50 = sim.state.searTime;
      break;
    }
  }
  simRibeyeForRest = sim;
  check(
    '② 30mm 特选级眼肉 220℃ 铸铁锅高频翻面至 50℃ 耗时 (210s–360s)',
    timeTo50 !== null && timeTo50 >= 210 && timeTo50 <= 360,
    `timeTo50 = ${timeTo50 ? timeTo50.toFixed(1) : '未达到'}s, pan = ${sim.state.panTemp.toFixed(1)}℃, bot = ${sim.state.T[0].toFixed(1)}℃, top = ${sim.state.T[19].toFixed(1)}℃, gray = ${sim.getGrayBandMm().toFixed(2)}mm`
  );
}

// ---------------------------------------------------------------------------
// 断言 3：底面 165℃ 翻面朝上 15 秒后，顶面温度保持在 95℃–130℃
// ---------------------------------------------------------------------------
{
  const sim = SI.createSimulation(kb, {
    cutId: 'ribeye',
    gradeId: 'usda_choice',
    panId: 'cast_iron',
    oilId: 'refined_avocado_oil',
    surfaceStateId: 'pat_dry',
    thicknessMm: 30,
    initialPanTempC: 220,
    stoveLevel: 3
  });
  let hit165 = false;
  for (let s = 0; s < 2000; s++) {
    sim.step();
    if (sim.state.T[0] >= 165.0) {
      hit165 = true;
      break;
    }
  }
  const beforeFlipBot = sim.state.T[0];
  sim.flip();
  const topRightAfterFlip = sim.state.T[19];
  for (let s = 0; s < 150; s++) sim.step(); // 15.0 s
  const topAfter15s = sim.state.T[19];
  check(
    '③ 底面 165℃ 翻面朝上 15 秒后顶面温度 (95℃–130℃)',
    hit165 && topAfter15s >= 95.0 && topAfter15s <= 130.0,
    `hit165=${hit165}, flip时=${beforeFlipBot.toFixed(1)}℃ (top=${topRightAfterFlip.toFixed(1)}℃) -> 15s后 top=${topAfter15s.toFixed(1)}℃`
  );
}

// ---------------------------------------------------------------------------
// 断言 4：30 mm 眼肉中心 50℃ 离锅醒肉 5 分钟，中心温度先持续上升 +3.0℃ 至 +6.5℃ 到达峰值
// ---------------------------------------------------------------------------
{
  const sim = simRibeyeForRest;
  sim.startRest();
  const pullCore = sim.getCoreTemp();
  let peakCore = pullCore;
  let peakTime = 0;
  let prevCore = pullCore;
  let roseMonotonicallyToPeak = true;
  for (let s = 1; s <= 3000; s++) { // 300s = 5 分钟
    sim.step();
    const c = sim.getCoreTemp();
    if (c > peakCore) {
      peakCore = c;
      peakTime = sim.state.restTime;
    }
    if (sim.state.restTime <= 60 && c < prevCore - 0.02) {
      roseMonotonicallyToPeak = false;
    }
    prevCore = c;
  }
  const rise = peakCore - pullCore;
  const endCore = sim.getCoreTemp();
  check(
    '④ 30mm 眼肉 50℃ 离锅醒肉 5 分钟余温爬升 (+3.0℃ 至 +6.5℃)',
    roseMonotonicallyToPeak && rise >= 3.0 && rise <= 6.5 && peakTime > 30 && sim.state.restPeakReached,
    `pull=${pullCore.toFixed(2)}℃ -> peak=${peakCore.toFixed(2)}℃ (+${rise.toFixed(2)}℃ @ ${peakTime.toFixed(0)}s) -> 300s=${endCore.toFixed(2)}℃, peakLocked=${sim.state.restPeakReached}`
  );
}

// ---------------------------------------------------------------------------
// 断言 5：未擦干湿表皮 (0.35mm) 突破 100℃ 耗时显著长于厨房纸擦干 (0.02mm) 与隔夜风干 (0.015mm)
// ---------------------------------------------------------------------------
{
  function measureBreak100(surfaceStateId) {
    const sim = SI.createSimulation(kb, {
      cutId: 'ribeye',
      gradeId: 'usda_choice',
      panId: 'cast_iron',
      oilId: 'refined_avocado_oil',
      surfaceStateId,
      thicknessMm: 30,
      initialPanTempC: 220,
      stoveLevel: 3
    });
    for (let s = 1; s <= 1500; s++) {
      sim.step();
      if (sim.state.T[0] > 100.5) return sim.state.searTime;
    }
    return null;
  }
  const tWet = measureBreak100('unwiped_wet');
  const tPat = measureBreak100('pat_dry');
  const tAir = measureBreak100('overnight_air_dry');
  check(
    '⑤ 表面水膜汽化潜热沸点钳制 (未擦干 >> 擦干 > 隔夜风干)',
    tWet !== null && tPat !== null && tAir !== null && tWet > tPat * 2.5 && tPat >= tAir,
    `未擦干(0.35mm)=${tWet?.toFixed(1)}s | 擦干(0.02mm)=${tPat?.toFixed(1)}s | 隔夜风干(0.015mm)=${tAir?.toFixed(1)}s`
  );
}

// ---------------------------------------------------------------------------
// 断言 6：视觉-评估一致性审计（近生 / 三分熟 / 全熟 三种工况，切面色值、不可逆峰值温、熟度标签与评级完全吻合）
// ---------------------------------------------------------------------------
{
  function rgbDist(a, b) {
    return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  }
  function runToCore(targetPullC, restSec) {
    const sim = SI.createSimulation(kb, {
      cutId: 'striploin',
      gradeId: 'aus_m6',
      panId: 'cast_iron',
      oilId: 'canola_oil',
      surfaceStateId: 'pat_dry',
      thicknessMm: 20,
      initialPanTempC: 200,
      stoveLevel: 3
    });
    for (let s = 1; s <= 4500; s++) {
      if (s % 180 === 0) sim.flip();
      if (sim.state.panTemp > 202) sim.setStovePowerW(700);
      else sim.setStovePowerW(1650);
      sim.step();
      if (sim.getCoreTemp() >= targetPullC) break;
    }
    sim.startRest();
    const peakBeforeCool = Float64Array.from(sim.state.layerPeakTemp);
    for (let s = 1; s <= restSec * 10; s++) sim.step();
    // 校验不可逆性：醒肉降温后，任何层的 layerPeakTemp 绝不可回退
    let irreversibleOk = true;
    for (let i = 0; i < sim.state.N; i++) {
      if (sim.state.layerPeakTemp[i] < peakBeforeCool[i] - 1e-6) irreversibleOk = false;
    }
    return { sim, res: sim.evaluateResult(false), irreversibleOk };
  }

  // 工况 A：近生 (<40℃)
  const rawCase = runToCore(30.0, 20);
  const rawTargetRgb = SI.hexToRgb('#7A1C24');
  const rawDist = rgbDist(rawCase.res.centerColorRgb, rawTargetRgb);
  const rawOk = rawCase.res.doneness.id === 'blue_rare' &&
    rawCase.res.doneness.name_zh === '近生' &&
    rawDist < 12 &&
    rawCase.res.roast.includes('草原') &&
    rawCase.irreversibleOk;

  // 工况 B：三分熟 (54–57℃)
  const mrCase = runToCore(47.0, 140);
  const mrKb = kb.doneness_windows.levels.find(l => l.id === 'medium_rare');
  const mrDist = rgbDist(mrCase.res.centerColorRgb, SI.hexToRgb(mrKb.color_hex));
  const mrGrayCount = Array.from(mrCase.sim.state.layerPeakTemp).filter((t, i) => !((i === 0 || i === 19) && t >= 130) && t > 65).length;
  const mrExpectedGray = (mrGrayCount * 20 / 20) * 0.5;
  const mrOk = mrCase.res.doneness.id === 'medium_rare' &&
    mrCase.res.doneness.name_zh === '三分熟' &&
    mrDist < 28 &&
    Math.abs(mrCase.res.grayMm - mrExpectedGray) < 0.01 &&
    mrCase.irreversibleOk;

  // 工况 C：全熟 (>=71℃)
  const wdCase = runToCore(73.0, 120);
  const wdKb = kb.doneness_windows.levels.find(l => l.id === 'well_done');
  const wdDist = rgbDist(wdCase.res.centerColorRgb, SI.hexToRgb(wdKb.color_hex));
  const wdOk = wdCase.res.doneness.id === 'well_done' &&
    wdCase.res.doneness.name_zh === '全熟' &&
    wdDist < 12 &&
    wdCase.res.grayMm >= 8.0 &&
    wdCase.res.roast.includes('活性炭') &&
    wdCase.irreversibleOk;

  check(
    '⑥ 视觉-评估单一数据源一致性 (近生/三分熟/全熟 不可逆峰值色、灰边与评级吻合)',
    rawOk && mrOk && wdOk,
    `近生(${rawCase.res.coreMax.toFixed(1)}℃ ${rawCase.res.doneness.name_zh} ΔRGB=${rawDist.toFixed(0)}) | 三分(${mrCase.res.coreMax.toFixed(1)}℃ ${mrCase.res.doneness.name_zh} ΔRGB=${mrDist.toFixed(0)} 灰边=${mrCase.res.grayMm.toFixed(1)}mm) | 全熟(${wdCase.res.coreMax.toFixed(1)}℃ ${wdCase.res.doneness.name_zh} ΔRGB=${wdDist.toFixed(0)} 灰边=${wdCase.res.grayMm.toFixed(1)}mm)`
  );
}

// ---------------------------------------------------------------------------
// 断言 7：西冷无油立煎脂肪边 55s 热力学、牛油析出、零提前灰边及出品评分联动
// ---------------------------------------------------------------------------
{
  const simEdge = SI.createSimulation(kb, {
    cutId: 'striploin',
    gradeId: 'aus_m3',
    panId: 'cast_iron',
    oilId: 'none',
    surfaceStateId: 'pat_dry',
    thicknessMm: 30,
    initialPanTempC: 205,
    stoveLevel: 3
  });
  simEdge.setPosture('edge');
  let edgeGoldenSeen = false;
  for (let i = 0; i < 550; i++) {
    const ev = simEdge.step();
    if (ev.fatCapGolden) edgeGoldenSeen = true;
  }
  const renderedEdge = simEdge.state.fatCapRendered;
  const tallowEdge = simEdge.state.renderedTallow;
  const grayAfterEdge = simEdge.getGrayBandMm();

  // 立煎结束后放平再煎至接近目标温度，对比纯平煎未立边对照组
  simEdge.setPosture('flat');
  while (simEdge.getCoreTemp() < 50.0 && simEdge.state.searTime < 420) {
    if (simEdge.state.searTime - simEdge.state.lastFlipTime >= 30.0) simEdge.flip();
    simEdge.step();
  }
  const resEdge = simEdge.evaluateResult(false);

  const simFlatOnly = SI.createSimulation(kb, {
    cutId: 'striploin',
    gradeId: 'aus_m3',
    panId: 'cast_iron',
    oilId: 'none',
    surfaceStateId: 'pat_dry',
    thicknessMm: 30,
    initialPanTempC: 205,
    stoveLevel: 3
  });
  while (simFlatOnly.getCoreTemp() < 50.0 && simFlatOnly.state.searTime < 420) {
    if (simFlatOnly.state.searTime - simFlatOnly.state.lastFlipTime >= 30.0) simFlatOnly.flip();
    simFlatOnly.step();
  }
  const resFlatOnly = simFlatOnly.evaluateResult(false);

  const edgeFatScore = resEdge.dims.find(d => d.label === '融脂').score;
  const flatFatScore = resFlatOnly.dims.find(d => d.label === '融脂').score;
  const ok7 = edgeGoldenSeen &&
    renderedEdge >= 75 &&
    tallowEdge >= 0.45 &&
    grayAfterEdge <= 0.5 &&
    resFlatOnly.fatCapRendered < 35 &&
    edgeFatScore > flatFatScore + 10 &&
    resEdge.total > resFlatOnly.total;

  check(
    '⑦ 西冷无油立煎油边 55s 热力学与出品评分联动 (金黄炼油/零灰边/融脂与总分显著优于未立煎)',
    ok7,
    `立煎55s化油=${renderedEdge.toFixed(1)}% 牛油=${tallowEdge.toFixed(2)} 立煎灰边=${grayAfterEdge.toFixed(1)}mm | 立煎(总${resEdge.total}/融脂${edgeFatScore}) vs 纯平煎(总${resFlatOnly.total}/融脂${flatFatScore} 化油=${resFlatOnly.fatCapRendered.toFixed(1)}%)`
  );
}

// 额外补充打印：澳洲三级/六级/九级 & 锅具热容差异信息
console.log('\n--- 附：锅具热容与澳洲三档分级参数校验 ---');
for (const pan of kb.cookware_profiles) {
  const cPan = Math.round(pan.typical_mass_kg.default * pan.specific_heat_j_kg_k);
  console.log(`  锅具 ${pan.name_zh}: C_pan = ${cPan} J/K (耐温上限 ${pan.max_safe_temp_c}℃)`);
}
for (const gid of ['aus_m3', 'aus_m6', 'aus_m9']) {
  const g = kb.marbling_grades.normalized_tiers.find(x => x.id === gid);
  console.log(`  分级 ${g.name_zh}: IMF=${g.imf_pct.default}%, k=${g.thermal_conductivity_w_m_k} W/(m·K), cp=${g.specific_heat_j_kg_k} J/(kg·K), 熔点=${g.fat_melting_point_c.default}℃`);
}

console.log(`\n总计: ${passed} 项通过, ${failed} 项失败`);
if (failed > 0) process.exit(1);
