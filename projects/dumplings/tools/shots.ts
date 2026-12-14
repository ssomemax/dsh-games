/** 备案截图用的 15 个画面：只预设存档进度和打开的面板，画面全部由正式游戏代码绘制。 */
import type { App } from '../src/app.ts';
import type { SaveData } from '../src/core/save.ts';
import { newSave } from '../src/core/save.ts';

export const SHOT_DAY = '2027-01-18T10:00';

interface Shot {
  name: string;
  made: number;
  venue: number;
  save?: Partial<SaveData>;
  drawer?: App['activeDrawer'];
  modal?: App['modal'];
  opening?: boolean;
  tap?: boolean;
}

const lv = (grandma: number, dad: number, aunt: number, zhang: number, volunteers: number, chef: number): SaveData['helperLevels'] =>
  ({ grandma, dad, aunt, zhang, volunteers, chef });
const goods = ['garlic_jar', 'bamboo_mat', 'kitchen_god', 'paper_cut', 'maltose', 'pastry_box', 'couplet'];
const mid: Partial<SaveData> = { helperLevels: lv(12, 9, 7, 5, 0, 0), toolsOwned: ['roller', 'press'], nianweiValue: 86_000, techniqueLevel: 14, discoveredGoods: goods };
const late: Partial<SaveData> = { helperLevels: lv(30, 26, 22, 18, 12, 6), toolsOwned: ['roller', 'press', 'mold', 'mini'], nianweiValue: 5_200_000, techniqueLevel: 26, discoveredGoods: goods };
const building = { made: 96_000, venue: 2, save: mid };

export const SHOTS: readonly Shot[] = [
  { name: '01-场景/01_奶奶家厨房', made: 860, venue: 0, save: { nianweiValue: 46, techniqueLevel: 3 } },
  { name: '01-场景/02_客厅八仙桌', made: 9_600, venue: 1, save: { helperLevels: lv(8, 4, 0, 0, 0, 0), nianweiValue: 2_300, techniqueLevel: 8 } },
  { name: '01-场景/03_整栋楼', ...building },
  { name: '01-场景/04_小区活动室', made: 920_000, venue: 3, save: { ...mid, nianweiValue: 420_000 } },
  { name: '01-场景/05_团圆镇大食堂', made: 6_100_000, venue: 4, save: late },
  { name: '01-场景/06_福满县体育馆', made: 24_000_000, venue: 5, save: late },
  { name: '01-场景/07_全城年夜饭广场', made: 71_000_000, venue: 6, save: late },
  { name: '02-玩法/01_开场语音', made: 0, venue: 0, opening: true },
  { name: '02-玩法/02_点按包饺子', made: 126, venue: 0, save: { nianweiValue: 18 }, tap: true },
  { name: '02-玩法/03_搬迁新场地', made: 2_040, venue: 1, save: { nianweiValue: 900, techniqueLevel: 6 }, modal: { kind: 'venue_clear', venueIndex: 0 } },
  { name: '03-系统功能/01_手法与帮手', ...building, drawer: 'helpers' },
  { name: '03-系统功能/02_包饺工具与离线', ...building, drawer: 'tools' },
  { name: '03-系统功能/03_馅料切换', ...building, drawer: 'fillings' },
  { name: '03-系统功能/04_年货收藏册', ...building, drawer: 'goods' },
  { name: '03-系统功能/05_签到委托与设置', ...building, drawer: 'quests' },
];

export function applyShot(app: App, index: number): void {
  const shot = SHOTS[index % SHOTS.length]!;
  const inner = app as unknown as { modalQueue: unknown[]; enqueueModal: () => void };
  inner.enqueueModal = () => {}; // 自动弹窗不入镜
  inner.modalQueue.length = 0;
  const { save } = app.game;
  for (const key of Object.keys(save)) delete (save as unknown as Record<string, unknown>)[key];
  Object.assign(save, newSave(app.now()), {
    dumplingsMade: shot.made,
    seenOpening: !shot.opening,
    labaClaimed: true,
    seenVenueClear: Array.from({ length: shot.venue }, (_, i) => i),
    seenMilestones: [1e4, 1e6, 1e7, 1e8].filter((m) => m <= shot.made),
  }, structuredCopy(shot.save ?? {}));
  app.goodsVenueTab = 0;
  app.activeDrawer = shot.drawer ?? null;
  app.modal = shot.modal ?? null;
}

const structuredCopy = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
