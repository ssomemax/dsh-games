/** 《包完一亿个饺子》全部数值与配置表（配置驱动）。改完跑 npm run balance 和 npm run check。 */

export const TOTAL_DUMPLINGS = 100_000_000;
export const STEPS_PER_DUMPLING = 3; // 0: 擀皮, 1: 放馅, 2: 捏褶
export const HOLD_TAPS_PER_SEC = 3;
export const MAX_TAPS_PER_SEC = 8;
export const MAT_CAPACITY = 100; // 一张竹编盖帘摆满 100 个
export const MIN_OFFLINE_POPUP_SECONDS = 300;
export const GOODS_BONUS_PER_ITEM = 0.02;
export const FILLING_BONUS_BASE = 1.1;

export const POWU_TARGET = 100_000;
export const LANTERN_TARGET = 50_000;

export const TECHNIQUE = {
  name: '包饺手法',
  desc: '每次点按多走 1 步',
  baseCost: 10,
  costGrowth: 1.7,
  maxLevel: 60,
  glassesMultiplier: 1.1,
} as const;

export type VenueId =
  | 'kitchen'
  | 'living_room'
  | 'building'
  | 'community'
  | 'canteen'
  | 'stadium'
  | 'plaza';

export interface VenueDef {
  id: VenueId;
  index: number;
  name: string;
  dumplings: number;
  cumulative: number;
  wallColor: string;
  dadoColor: string;
  floorColor: string;
  accentColor: string;
  unlockNote: string;
  cameraZoom: number;
}

export const VENUES: readonly VenueDef[] = [
  {
    id: 'kitchen',
    index: 0,
    name: '奶奶家厨房',
    dumplings: 2_000,
    cumulative: 2_000,
    wallColor: '#FFF3DF',
    dadoColor: '#6E9B7D',
    floorColor: '#C98F5A',
    accentColor: '#D64B38',
    unlockNote: '解锁爸爸、双头擀面杖、韭菜鸡蛋馅',
    cameraZoom: 1.0,
  },
  {
    id: 'living_room',
    index: 1,
    name: '客厅八仙桌',
    dumplings: 18_000,
    cumulative: 20_000,
    wallColor: '#FCECD2',
    dadoColor: '#A96B4A',
    floorColor: '#B57B48',
    accentColor: '#CC4E3A',
    unlockNote: '解锁小姑、压皮机、三鲜馅',
    cameraZoom: 0.9,
  },
  {
    id: 'building',
    index: 2,
    name: '整栋楼',
    dumplings: 180_000,
    cumulative: 200_000,
    wallColor: '#F5E6CD',
    dadoColor: '#7B8A96',
    floorColor: '#A47247',
    accentColor: '#C8563F',
    unlockNote: '解锁张叔一家、饺子模具、酸菜馅',
    cameraZoom: 0.78,
  },
  {
    id: 'community',
    index: 3,
    name: '小区活动室',
    dumplings: 1_800_000,
    cumulative: 2_000_000,
    wallColor: '#F4E8D5',
    dadoColor: '#5F8B78',
    floorColor: '#AE7A4C',
    accentColor: '#D2623B',
    unlockNote: '解锁小区志愿队、小型饺子机、羊肉胡萝卜馅',
    cameraZoom: 0.65,
  },
  {
    id: 'canteen',
    index: 4,
    name: '桂花镇大食堂',
    dumplings: 8_000_000,
    cumulative: 10_000_000,
    wallColor: '#F2E5CE',
    dadoColor: '#697F8C',
    floorColor: '#987556',
    accentColor: '#CA5737',
    unlockNote: '解锁食堂大师傅、饺子流水线、玉米猪肉馅',
    cameraZoom: 0.52,
  },
  {
    id: 'stadium',
    index: 5,
    name: '安平县体育馆',
    dumplings: 30_000_000,
    cumulative: 40_000_000,
    wallColor: '#EDE6D8',
    dadoColor: '#4E728D',
    floorColor: '#B58958',
    accentColor: '#D44637',
    unlockNote: '解锁年夜饭中央厨房、鲅鱼馅',
    cameraZoom: 0.4,
  },
  {
    id: 'plaza',
    index: 6,
    name: '全城年夜饭广场',
    dumplings: 60_000_000,
    cumulative: 100_000_000,
    wallColor: '#2E2333',
    dadoColor: '#8D332D',
    floorColor: '#7A5944',
    accentColor: '#E54E3A',
    unlockNote: '一亿个饺子全数包完，静候除夕开席！',
    cameraZoom: 0.3,
  },
];

export type HelperId = 'grandma' | 'dad' | 'aunt' | 'zhang' | 'volunteers' | 'chef';

export interface HelperDef {
  id: HelperId;
  name: string;
  role: string;
  baseRate: number;
  baseCost: number;
  costGrowth: number;
  unlockVenue: number;
  initialLevel: number;
  maxLevel: number;
  color: string;
  note: string;
}

export const HELPER_GRADUATION_LEVELS: readonly number[] = [10, 25, 50];
export const HELPER_GRADUATION_MULT = 1.5;

export const HELPERS: readonly HelperDef[] = [
  {
    id: 'grandma',
    name: '奶奶',
    role: '总指挥',
    baseRate: 0.075,
    baseCost: 15,
    costGrowth: 1.66,
    unlockVenue: 0,
    initialLevel: 0,
    maxLevel: 60,
    color: '#D64B38',
    note: '嘴上嫌你包得慢，手上翻飞最快',
  },
  {
    id: 'dad',
    name: '爸爸',
    role: '擀皮专员',
    baseRate: 0.1,
    baseCost: 300,
    costGrowth: 1.64,
    unlockVenue: 1,
    initialLevel: 0,
    maxLevel: 60,
    color: '#4F778D',
    note: '只管擀皮，边薄中间厚',
  },
  {
    id: 'aunt',
    name: '小姑',
    role: '调馅高手',
    baseRate: 0.27,
    baseCost: 5_500,
    costGrowth: 1.62,
    unlockVenue: 2,
    initialLevel: 0,
    maxLevel: 60,
    color: '#7C5BB2',
    note: '一边打鸡蛋调馅一边问对象',
  },
  {
    id: 'zhang',
    name: '张叔一家',
    role: '楼下邻居',
    baseRate: 0.36,
    baseCost: 45_000,
    costGrowth: 1.6,
    unlockVenue: 3,
    initialLevel: 1,
    maxLevel: 60,
    color: '#D4663A',
    note: '直接扛着自家大案板上楼',
  },
  {
    id: 'volunteers',
    name: '小区志愿队',
    role: '红马甲小队',
    baseRate: 1.15,
    baseCost: 400_000,
    costGrowth: 1.58,
    unlockVenue: 4,
    initialLevel: 1,
    maxLevel: 60,
    color: '#C73B36',
    note: '穿红马甲一来来一队，手速贼稳',
  },
  {
    id: 'chef',
    name: '食堂大师傅',
    role: '铁勺掌门',
    baseRate: 3.8,
    baseCost: 3_200_000,
    costGrowth: 1.56,
    unlockVenue: 5,
    initialLevel: 1,
    maxLevel: 60,
    color: '#3F835C',
    note: '戴白高帽甩两下胳膊顶一个班',
  },
];

export type ToolId = 'roller' | 'press' | 'mold' | 'mini' | 'line' | 'kitchen';

export interface ToolDef {
  id: ToolId;
  name: string;
  cost: number;
  unlockVenue: number;
  multiplier: number;
  desc: string;
}

export const TOOLS: readonly ToolDef[] = [
  { id: 'roller', name: '双头擀面杖', cost: 3_000, unlockVenue: 1, multiplier: 1.25, desc: '一次擀两张皮，全体 ×1.25' },
  { id: 'press', name: '压皮机', cost: 40_000, unlockVenue: 2, multiplier: 1.25, desc: '一压一摞圆皮，全体 ×1.25' },
  { id: 'mold', name: '饺子模具', cost: 500_000, unlockVenue: 3, multiplier: 1.25, desc: '咔哒一合不露馅，全体 ×1.25' },
  { id: 'mini', name: '小型饺子机', cost: 4_000_000, unlockVenue: 4, multiplier: 1.5, desc: '咔咔往外吐饺子，全体 ×1.5' },
  { id: 'line', name: '饺子流水线', cost: 18_000_000, unlockVenue: 5, multiplier: 1.5, desc: '案板连成传送带，全体 ×1.5' },
  { id: 'kitchen', name: '年夜饭中央厨房', cost: 42_000_000, unlockVenue: 6, multiplier: 1.5, desc: '冷链直发全城，全体 ×1.5' },
];

export type FillingId =
  | 'cabbage_pork'
  | 'chive_egg'
  | 'three_delicacies'
  | 'sauerkraut'
  | 'lamb_carrot'
  | 'corn_pork'
  | 'mackerel';

export interface FillingDef {
  id: FillingId;
  name: string;
  unlockVenue: number;
  doughTint: string;
  rimColor: string;
  fillingColor: string;
  speckColor: string;
  note: string;
}

export const FILLINGS: readonly FillingDef[] = [
  {
    id: 'cabbage_pork',
    name: '白菜猪肉',
    unlockVenue: 0,
    doughTint: '#FFFDF7',
    rimColor: '#EADBC1',
    fillingColor: '#E38D74',
    speckColor: '#6EA166',
    note: '过年头一锅，百财进门最稳妥',
  },
  {
    id: 'chive_egg',
    name: '韭菜鸡蛋',
    unlockVenue: 1,
    doughTint: '#FCFDF4',
    rimColor: '#88BA6C',
    fillingColor: '#F2C94C',
    speckColor: '#4B8E42',
    note: '绿韭黄蛋鲜掉眉，薄皮透绿真好看',
  },
  {
    id: 'three_delicacies',
    name: '三鲜',
    unlockVenue: 2,
    doughTint: '#FFF9F0',
    rimColor: '#EB976B',
    fillingColor: '#EB8368',
    speckColor: '#569567',
    note: '虾仁肉末配韭菜，一口鲜到天灵盖',
  },
  {
    id: 'sauerkraut',
    name: '酸菜',
    unlockVenue: 3,
    doughTint: '#FFF9E8',
    rimColor: '#D6B15C',
    fillingColor: '#DFB65A',
    speckColor: '#9C7032',
    note: '爽脆酸香解油腻，连吃两盘不嫌多',
  },
  {
    id: 'lamb_carrot',
    name: '羊肉胡萝卜',
    unlockVenue: 4,
    doughTint: '#FFF6EB',
    rimColor: '#DF8148',
    fillingColor: '#C96D45',
    speckColor: '#EB8B38',
    note: '大冷天来一碗，从头暖到脚后跟',
  },
  {
    id: 'corn_pork',
    name: '玉米猪肉',
    unlockVenue: 5,
    doughTint: '#FFFDF2',
    rimColor: '#EFC245',
    fillingColor: '#E08C6A',
    speckColor: '#F3CB40',
    note: '孩子最爱金玉米粒，咬开甜甜脆脆',
  },
  {
    id: 'mackerel',
    name: '鲅鱼',
    unlockVenue: 6,
    doughTint: '#FAFCFF',
    rimColor: '#759BB5',
    fillingColor: '#E6ECEF',
    speckColor: '#5D8E68',
    note: '胶东大馅白胖胖，一口顶平时俩',
  },
];

export interface OfflineCapDef {
  hours: number;
  cost: number;
}

export const OFFLINE_CAPS: readonly OfflineCapDef[] = [
  { hours: 2, cost: 0 },
  { hours: 4, cost: 5_000 },
  { hours: 8, cost: 200_000 },
  { hours: 12, cost: 5_000_000 },
];

export const FEEL = {
  comboThreshold: 10,
  comboMultiplier: 1.2,
  comboDecaySeconds: 2.0,
  coinInterval: 88, // 每第 88 个固定出「福」字铜钱饺
  coinMultiplier: 8,
  ingotComboInterval: 18, // 连击满 18 的倍数下个捏成元宝饺
  ingotMultiplier: 3,
} as const;

export const MILESTONES: readonly number[] = [10_000, 1_000_000, 10_000_000, 100_000_000];

export const AD_BALANCE = {
  soupDurationSec: 180,
  soupCooldownSec: 600,
  soupDailyLimit: 8,
  soupMultiplier: 2,
  relativesBurstSec: 1800,
  relativesMinNianwei: 120,
  relativesDailyLimit: 5,
  toolTrialSec: 600,
  interstitialMinVenue: 2, // 第 3 场地起
  interstitialMaxCount: 4,
  interstitialMinGapSec: 300,
} as const;

export interface CheckInDef {
  day: number;
  label: string;
  nianwei: number;
  glasses?: boolean;
}

export const CHECKIN_REWARDS: readonly CheckInDef[] = [
  { day: 1, label: '第1天', nianwei: 120 },
  { day: 2, label: '第2天', nianwei: 600 },
  { day: 3, label: '第3天', nianwei: 3_000 },
  { day: 4, label: '第4天', nianwei: 15_000 },
  { day: 5, label: '第5天', nianwei: 60_000 },
  { day: 6, label: '第6天', nianwei: 200_000 },
  { day: 7, label: '第7天', nianwei: 500_000, glasses: true },
];

export type QuestKind = 'make_manual' | 'upgrade_any' | 'mat_full';

export interface QuestTemplate {
  id: QuestKind;
  title: string;
  target: number;
  reward: number;
}

export const DAILY_QUEST_TEMPLATES: readonly QuestTemplate[] = [
  { id: 'make_manual', title: '亲手包 30 个饺子', target: 30, reward: 200 },
  { id: 'upgrade_any', title: '升级手法或帮手 2 次', target: 2, reward: 400 },
  { id: 'mat_full', title: '摆满 1 张百饺盖帘', target: 1, reward: 600 },
];

export interface TableDecorState {
  cloth: number; // 0: 喜庆红布, 1: 蓝印花布, 2: 金穗锦缎
  cutout: number; // 0: 春字窗花, 1: 锦鲤窗花, 2: 福蝶窗花
  lantern: number; // 0: 大红宫灯, 1: 金边走马灯, 2: 彩纸灯笼
}

export const TABLE_DECOR_NAMES = {
  cloth: ['喜庆红布', '蓝印花布', '金穗锦缎'],
  cutout: ['春字窗花', '锦鲤窗花', '福蝶窗花'],
  lantern: ['大红宫灯', '金边走马灯', '彩纸灯笼'],
} as const;
