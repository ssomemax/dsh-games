/** 全部数值集中在这里。改动后跑 `npm run balance` 看节奏，`npm test` 里有节奏守卫。 */
export const BALANCE = {
  run: {
    /** 每秒下挖米数（未升级、未点击、表层） */
    digSpeed: 0.38,
    /** 土层变硬：深度每增加这么多米，挖掘时间多一倍基准 */
    hardnessDepth: 130,
    /** 点击加速：每次点击加的干劲、每秒流失的比例、满干劲时的额外倍率 */
    boostPerTap: 0.15,
    boostDecay: 0.5,
    boostBonus: 1,
    /** 按住不放：干劲每秒涨多少、能稳在多少（约等于每秒点 3 下） */
    holdRise: 1.2,
    holdBoost: 0.9,
    /** 浅层土松：满干劲时再加的倍率，随深度按 e 指数回落，让开局点起来立刻见效 */
    boostShallowBonus: 4,
    boostShallowDepth: 30,
    /** 发光裂缝：出现间隔、停留秒数；点中立刻前冲，相当于按当前速度多挖这么多秒 */
    crackFirst: 4,
    crackGap: [1.2, 2.4],
    crackLife: 2.2,
    crackSeconds: 1,
    /** 前冲快进倍数，越大冲得越猛 */
    dashSpeed: 5,
    /** 连中这么多次进入狂挖；漏掉一条裂缝扣几次连击 */
    comboForFrenzy: 5,
    comboMiss: 2,
    /** 狂挖：自动满干劲，速度再乘倍率，挖到的宝物直接飞回窝 */
    frenzySeconds: 5,
    frenzyDig: 1.5,
    /** 平均每隔几米出一件宝物 */
    lootSpacing: 1.1,
    haulers: 1,
    /** 搬运鼹鼠每秒跑几米；每趟最多背几件 */
    haulSpeed: 6,
    haulCapacity: 3,
    /** 到窝卸货、再出发前的停顿（秒） */
    unloadTime: 0.6,
    /** 地震值每秒基础涨幅（满值为 1），随深度加快 */
    quakeRate: 1 / 700,
    quakeDepth: 55,
    /** 头几局地震来得更快，让新玩家早点走完「挖—收工—升级」；之后恢复正常 */
    openingPace: [3.2, 2, 1.4],
    /** 第一局地震值到这里还没收工，就替玩家收一次；留出一次余震的余量 */
    firstRunAutoCashout: 0.9,
    /** 地震值过了这条线会有余震：随机间隔、随机跳涨 */
    tremorFrom: 0.6,
    tremorGap: [6, 12],
    tremorJump: [0.025, 0.08],
    /** 收工时额外的平安奖 */
    safeBonus: 0.2,
    /** 看视频“撑住洞顶”的续挖秒数，每局 1 次 */
    holdSeconds: 20,
    /** 爪印强化“塌方哨”：满值后还能撑的秒数 */
    alarmSeconds: 8,
  },
  upgradeCostGrowth: 1.22,
  move: {
    unlockDepth: 500,
    basePrints: 5,
    /** 爪印随本花园最深纪录增长的指数 */
    exponent: 1.6,
  },
  offline: {
    capSeconds: 8 * 3600,
    /** 低于这个时长不弹离线面板 */
    minSeconds: 5 * 60,
    /** 每小时产出 = 本花园单局最高收入 × 这个比例 */
    bestRunPerHour: 0.3,
  },
  ads: {
    goldShovelDig: 2,
    interstitialEvery: 3,
    interstitialFreeRuns: 3,
  },
} as const;

export type UpgradeId = 'dig' | 'crew' | 'carry' | 'brace' | 'value';

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  desc: string;
  baseCost: number;
  /** mul：每级乘 step；add：每级加 step */
  kind: 'mul' | 'add';
  step: number;
  max: number;
}

export const UPGRADES: readonly UpgradeDef[] = [
  { id: 'dig', name: '尖爪子', desc: '挖掘速度', baseCost: 40, kind: 'mul', step: 1.05, max: 999 },
  { id: 'crew', name: '搬运队', desc: '搬运鼹鼠', baseCost: 120, kind: 'add', step: 1, max: 19 },
  { id: 'carry', name: '小跑鞋', desc: '搬运速度', baseCost: 50, kind: 'mul', step: 1.045, max: 999 },
  { id: 'brace', name: '树根撑', desc: '地层抗震', baseCost: 80, kind: 'mul', step: 1.027, max: 999 },
  { id: 'value', name: '擦亮布', desc: '宝物价值', baseCost: 60, kind: 'mul', step: 1.05, max: 999 },
];

export type PerkId = 'yield' | 'start' | 'alarm';

export interface PerkDef {
  id: PerkId;
  name: string;
  desc: string;
  baseCost: number;
  costGrowth: number;
  step: number;
  max: number;
}

export const PERKS: readonly PerkDef[] = [
  { id: 'yield', name: '祖传眼光', desc: '所有收益', baseCost: 2, costGrowth: 1.5, step: 1.5, max: 99 },
  { id: 'start', name: '老地道', desc: '开局深度', baseCost: 2, costGrowth: 1.6, step: 15, max: 10 },
  { id: 'alarm', name: '塌方哨', desc: '地震满格后多撑 8 秒', baseCost: 3, costGrowth: 1, step: 1, max: 1 },
];
