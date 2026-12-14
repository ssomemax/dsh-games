/** 《叠完外婆的一百万个塑料袋》全部数值与配置表。改完跑 npm run balance 和 npm test 校验节奏。 */

export const TOTAL_BAGS = 1_000_000;
export const FOLDS_PER_BAG = 3;
export const BIG_BAG_INTERVAL = 50;
export const BIG_BAG_FOLDS = 6;
export const BIG_BAG_COUNT = 10;
export const HOLD_TAPS_PER_SEC = 3;
export const MAX_TAPS_PER_SEC = 8;
export const BOX_CAPACITY = 100;

export const TECHNIQUE = {
  name: '叠袋手法',
  desc: '每次点按多折 1 下',
  baseCost: 8,
  costGrowth: 1.80,
  maxLevel: 40,
  glassesMultiplier: 1.1,
} as const;

export type RoomId = 'drawer' | 'pantry' | 'closet' | 'attic' | 'garage' | 'basement';

export interface RoomDef {
  id: RoomId;
  index: number;
  name: string;
  bags: number;
  cumulative: number;
  wallColor: string;
  dadoColor: string;
  floorColor: string;
  accentColor: string;
  unlockNote: string;
}

export const ROOMS: readonly RoomDef[] = [
  {
    id: 'drawer',
    index: 0,
    name: '厨房抽屉',
    bags: 1_000,
    cumulative: 1_000,
    wallColor: '#F6EED9',
    dadoColor: '#6F9F82',
    floorColor: '#C9935B',
    accentColor: '#D96846',
    unlockNote: '解锁外公、晾衣夹',
  },
  {
    id: 'pantry',
    index: 1,
    name: '储物间',
    bags: 9_000,
    cumulative: 10_000,
    wallColor: '#F3E7CB',
    dadoColor: '#7A9666',
    floorColor: '#B8824D',
    accentColor: '#C87838',
    unlockNote: '解锁妈妈、压平板',
  },
  {
    id: 'closet',
    index: 2,
    name: '衣柜和床底',
    bags: 40_000,
    cumulative: 50_000,
    wallColor: '#EFE3CF',
    dadoColor: '#7E8D9D',
    floorColor: '#AE7645',
    accentColor: '#C45B61',
    unlockNote: '解锁表弟、折袋模板',
  },
  {
    id: 'attic',
    index: 3,
    name: '阁楼',
    bags: 100_000,
    cumulative: 150_000,
    wallColor: '#EADBC1',
    dadoColor: '#8B7963',
    floorColor: '#9C683D',
    accentColor: '#6D8C7B',
    unlockNote: '解锁王阿姨、半自动折袋机',
  },
  {
    id: 'garage',
    index: 4,
    name: '车库',
    bags: 250_000,
    cumulative: 400_000,
    wallColor: '#E6E2D8',
    dadoColor: '#6A7B86',
    floorColor: '#8A837B',
    accentColor: '#D08B36',
    unlockNote: '解锁折袋流水线',
  },
  {
    id: 'basement',
    index: 5,
    name: '地下室',
    bags: 600_000,
    cumulative: 1_000_000,
    wallColor: '#E2D8C8',
    dadoColor: '#6B6258',
    floorColor: '#7D6A5A',
    accentColor: '#B86245',
    unlockNote: '清空全屋，查看外婆的纸条',
  },
];

export type FamilyId = 'grandma' | 'grandpa' | 'mom' | 'cousin' | 'auntie';

export interface FamilyDef {
  id: FamilyId;
  name: string;
  role: string;
  baseRate: number;
  baseCost: number;
  costGrowth: number;
  unlockRoom: number;
  maxLevel: number;
  color: string;
  note: string;
}

export const FAMILY_GRADUATION_LEVEL = 10;
export const FAMILY_GRADUATION_MULT = 1.5;

export const FAMILY: readonly FamilyDef[] = [
  {
    id: 'grandma',
    name: '外婆',
    role: '总指挥',
    baseRate: 0.05,
    baseCost: 15,
    costGrowth: 2.02,
    unlockRoom: 0,
    maxLevel: 50,
    color: '#D96846',
    note: '边叠边念叨，好袋子总想再留一个',
  },
  {
    id: 'grandpa',
    name: '外公',
    role: '搬箱专员',
    baseRate: 0.068,
    baseCost: 240,
    costGrowth: 1.88,
    unlockRoom: 1,
    maxLevel: 50,
    color: '#5C8291',
    note: '听着老收音机慢悠悠叠，还负责抱满箱',
  },
  {
    id: 'mom',
    name: '妈妈',
    role: '快手主力',
    baseRate: 0.11,
    baseCost: 3_000,
    costGrowth: 1.78,
    unlockRoom: 2,
    maxLevel: 50,
    color: '#7A63B8',
    note: '手速最快，顺手把外婆藏的袋子也翻出来',
  },
  {
    id: 'cousin',
    name: '表弟',
    role: '周末苦力',
    baseRate: 0.19,
    baseCost: 16_000,
    costGrowth: 1.66,
    unlockRoom: 3,
    maxLevel: 50,
    color: '#4E946C',
    note: '戴着耳机来帮忙，边叠边打两局游戏',
  },
  {
    id: 'auntie',
    name: '王阿姨',
    role: '广场舞领队',
    baseRate: 0.34,
    baseCost: 54_000,
    costGrowth: 1.58,
    unlockRoom: 4,
    maxLevel: 50,
    color: '#D68B30',
    note: '热心隔壁邻里，带着舞队一起来叠',
  },
];

export type ToolId = 'clip' | 'board' | 'stencil' | 'machine' | 'line';

export interface ToolDef {
  id: ToolId;
  name: string;
  cost: number;
  unlockRoom: number;
  desc: string;
}

export const TOOL_BONUS = 1.25;

export const TOOLS: readonly ToolDef[] = [
  { id: 'clip', name: '晾衣夹', cost: 2_000, unlockRoom: 1, desc: '夹住袋口不乱飞，点按与家人 ×1.25' },
  { id: 'board', name: '压平板', cost: 20_000, unlockRoom: 2, desc: '一压就平整，点按与家人 ×1.25' },
  { id: 'stencil', name: '折袋模板', cost: 80_000, unlockRoom: 3, desc: '顺着凹槽折三角，点按与家人 ×1.25' },
  { id: 'machine', name: '半自动折袋机', cost: 240_000, unlockRoom: 4, desc: '外公淘来的桌面小机器，全体 ×1.25' },
  { id: 'line', name: '折袋流水线', cost: 600_000, unlockRoom: 5, desc: '全自动传送带，全体再 ×1.25' },
];

export interface OfflineCapDef {
  hours: number;
  cost: number;
}

export const OFFLINE_CAPS: readonly OfflineCapDef[] = [
  { hours: 2, cost: 0 },
  { hours: 4, cost: 5_000 },
  { hours: 6, cost: 50_000 },
  { hours: 8, cost: 300_000 },
];

export const MIN_OFFLINE_POPUP_SECONDS = 300;
export const COLLECTION_BONUS_PER_ITEM = 0.02;

export const FEEL = {
  comboThreshold: 10,
  comboMultiplier: 1.2,
  comboDecaySeconds: 2.0,
  perfectChance: 0.05,
  perfectMultiplier: 3,
} as const;

export const MILESTONES: readonly number[] = [100, 10_000, 100_000, 500_000, 1_000_000];

export const AD_BALANCE = {
  snackDurationSec: 180,
  snackCooldownSec: 600,
  snackDailyLimit: 8,
  snackMultiplier: 2,
  helperBurstSec: 1800,
  helperMinTidy: 60,
  helperDailyLimit: 5,
  toolTrialSec: 600,
  interstitialMinRoom: 2,
  interstitialMinGapSec: 300,
} as const;

export interface CheckInDef {
  day: number;
  label: string;
  tidy: number;
  glasses?: boolean;
}

export const CHECKIN_REWARDS: readonly CheckInDef[] = [
  { day: 1, label: '第1天', tidy: 80 },
  { day: 2, label: '第2天', tidy: 300 },
  { day: 3, label: '第3天', tidy: 1_200 },
  { day: 4, label: '第4天', tidy: 4_000 },
  { day: 5, label: '第5天', tidy: 12_000 },
  { day: 6, label: '第6天', tidy: 35_000 },
  { day: 7, label: '第7天', tidy: 60_000, glasses: true },
];

export type QuestKind = 'fold_manual' | 'upgrade_any' | 'box_full';

export interface QuestTemplate {
  id: QuestKind;
  title: string;
  target: number;
  reward: number;
}

export const DAILY_QUEST_TEMPLATES: readonly QuestTemplate[] = [
  { id: 'fold_manual', title: '亲手叠 30 个袋子', target: 30, reward: 120 },
  { id: 'upgrade_any', title: '升级手法或家人 2 次', target: 2, reward: 240 },
  { id: 'box_full', title: '装满 1 个百袋收纳箱', target: 1, reward: 360 },
];
