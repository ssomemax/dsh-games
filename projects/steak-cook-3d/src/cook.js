import { KB, SI } from './generated/physics.js';

export const DT = SI.FIXED_DT;
export const MAX_W = SI.MAX_STOVE_W;

// 与 2D 版 startSear 里的开局条件一致：眼肉、铸铁锅、菜籽油、200℃ 下锅
export const ORDER = { cutId: 'ribeye', gradeId: 'aus_m6', panId: 'cast_iron', oilId: 'canola_oil', surfaceStateId: 'pat_dry', thicknessMm: 30 };
export const ORDER_TEXT = { cut: '眼肉 M6', size: '30 毫米', want: '三分熟' };

export function newSim(extra = {}) {
  return SI.createSimulation(KB, { ...ORDER, initialPanTempC: 200, stoveLevel: 3, ...extra });
}

export const avgCrust = (s) => (s.crust[0] + s.crust[1]) / 2;

// 照着状态做决定的示范打法，对照组和自动验证都用它
export function makeCook({ pullAt, flipEvery = 24, careless = false }) {
  return function act(sim) {
    const s = sim.state;
    if (careless) {
      if (s.stovePowerW !== MAX_W) sim.setStovePowerW(MAX_W);
      if (s.searTime - s.lastFlipTime >= 150) sim.flip();
      return sim.getCoreTemp() >= pullAt;
    }
    if (s.searTime - s.lastFlipTime >= flipEvery) sim.flip();
    if (avgCrust(s) < 70) sim.setStovePowerW(s.panTemp > 204 ? 700 : 1850);
    else {
      sim.setStovePowerW(s.panTemp > 142 ? 0 : s.panTemp < 130 ? 850 : 250);
      if (s.panTemp <= 165) for (const k of ['garlic', 'thyme', 'rosemary']) sim.setAromatic(k, true);
      if (s.panTemp <= 145) sim.addButter();
      if (s.butterAdded && s.panTemp <= 150) sim.triggerBaste(0.95);
    }
    return sim.getCoreTemp() >= pullAt;
  };
}

export const RECIPES = {
  rare: { pullAt: 40, label: '一分熟' },
  mediumRare: { pullAt: 49, label: '三分熟' },
  medium: { pullAt: 57.5, label: '五分熟' },
  well: { pullAt: 64, label: '全熟' },
  burnt: { pullAt: 80, careless: true, label: '焦糊' },
};

export function runToEnd(recipe, extra) {
  const sim = newSim(extra);
  if (!recipe) return { sim, report: null };
  const act = makeCook(recipe);
  for (let i = 0; i < 30000 && !act(sim); i++) sim.step();
  sim.startRest();
  for (let i = 0; i < 6000 && !sim.state.restPeakReached; i++) sim.step();
  return { sim, report: sim.evaluateResult(false) };
}
