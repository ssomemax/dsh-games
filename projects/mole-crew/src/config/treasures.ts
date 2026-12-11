/** 8 种宝物。minDepth 起开始出现，越深的越值钱；peak 之后出现概率逐渐回落。 */
export type TreasureId =
  | 'seed' | 'cap' | 'radish' | 'marble' | 'bell' | 'crystal' | 'fossil' | 'lantern';

export interface TreasureDef {
  id: TreasureId;
  name: string;
  minDepth: number;
  /** 出现概率最高的深度（米） */
  peak: number;
  value: number;
}

export const TREASURES: readonly TreasureDef[] = [
  { id: 'seed', name: '南瓜籽', minDepth: 0, peak: 0, value: 1 },
  { id: 'cap', name: '旧瓶盖', minDepth: 8, peak: 25, value: 3 },
  { id: 'radish', name: '胖萝卜根', minDepth: 25, peak: 55, value: 8 },
  { id: 'marble', name: '玻璃弹珠', minDepth: 55, peak: 100, value: 22 },
  { id: 'bell', name: '哑铃铛', minDepth: 100, peak: 170, value: 60 },
  { id: 'crystal', name: '露水晶', minDepth: 170, peak: 270, value: 170 },
  { id: 'fossil', name: '卷卷化石', minDepth: 270, peak: 390, value: 480 },
  { id: 'lantern', name: '萤火灯笼', minDepth: 400, peak: 600, value: 1400 },
];
