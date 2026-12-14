/** 21 件年货收藏（7 场地 × 3 件，按进度固定出现）+ 1 件小年扫尘隐藏年货。 */
export type GoodsIconKind =
  | 'paper_cut'
  | 'couplet'
  | 'maltose'
  | 'lantern'
  | 'newyear_print'
  | 'red_envelope'
  | 'pastry_box'
  | 'peanut_candy'
  | 'kitchen_god'
  | 'garlic_jar'
  | 'bamboo_mat'
  | 'thermos'
  | 'apron'
  | 'gong'
  | 'tea_tin'
  | 'folding_stool'
  | 'banner'
  | 'cold_box'
  | 'firecracker_dummy'
  | 'calendar'
  | 'family_badge'
  | 'sweep_broom';

export interface GoodsDef {
  id: string;
  name: string;
  venueIndex: number; // 0..6；-1 表示小年特别藏品
  threshold: number;
  icon: GoodsIconKind;
  caption: string;
  special?: 'xiaonian';
}

export const GOODS_COLLECTION: readonly GoodsDef[] = [
  // 0. 奶奶家厨房
  { id: 'garlic_jar', name: '腊八蒜玻璃罐', venueIndex: 0, threshold: 0.25, icon: 'garlic_jar', caption: '翠绿得像翡翠，就饺子吃最绝' },
  { id: 'bamboo_mat', name: '老竹编盖帘', venueIndex: 0, threshold: 0.55, icon: 'bamboo_mat', caption: '奶奶用了二十年，边角都磨光了' },
  { id: 'kitchen_god', name: '小灶王爷年画', venueIndex: 0, threshold: 0.85, icon: 'kitchen_god', caption: '上天言好事，下界保饺子不破皮' },

  // 1. 客厅八仙桌
  { id: 'paper_cut', name: '红纸窗花', venueIndex: 1, threshold: 0.25, icon: 'paper_cut', caption: '奶奶戴老花镜一剪子一剪子铰出来的' },
  { id: 'maltose', name: '灶糖糖瓜', venueIndex: 1, threshold: 0.55, icon: 'maltose', caption: '外脆内粘，咬一口能粘住半句话' },
  { id: 'pastry_box', name: '拜年点心匣子', venueIndex: 1, threshold: 0.85, icon: 'pastry_box', caption: '红绳十字捆着，走亲戚的硬通货' },

  // 2. 整栋楼
  { id: 'couplet', name: '手写春联', venueIndex: 2, threshold: 0.25, icon: 'couplet', caption: '楼道里飘着墨香，张叔写得一笔好字' },
  { id: 'red_envelope', name: '锦鲤红包封', venueIndex: 2, threshold: 0.55, icon: 'red_envelope', caption: '烫金锦鲤图案，只画喜庆红封皮' },
  { id: 'thermos', name: '红牡丹暖水瓶', venueIndex: 2, threshold: 0.85, icon: 'thermos', caption: '邻居借调面水的神器，倒出来滚烫' },

  // 3. 小区活动室
  { id: 'lantern', name: '大红灯笼', venueIndex: 3, threshold: 0.25, icon: 'lantern', caption: '往活动室门框一挂，年味一下子满出来' },
  { id: 'peanut_candy', name: '花生酥糖罐', venueIndex: 3, threshold: 0.55, icon: 'peanut_candy', caption: '歇手抓一把嚼着，越包越精神' },
  { id: 'folding_stool', name: '铁皮折叠凳', venueIndex: 3, threshold: 0.85, icon: 'folding_stool', caption: '从家家户户凑出来的，排成三大排' },

  // 4. 团圆镇大食堂
  { id: 'apron', name: '红底碎花围裙', venueIndex: 4, threshold: 0.25, icon: 'apron', caption: '志愿者统一装备，沾满面粉最光荣' },
  { id: 'tea_tin', name: '桂花铁皮茶罐', venueIndex: 4, threshold: 0.55, icon: 'tea_tin', caption: '大食堂沏好热茶，端着喝一口继续干' },
  { id: 'calendar', name: '手撕老黄历', venueIndex: 4, threshold: 0.85, icon: 'calendar', caption: '红字标着腊月廿九就是今年除夕' },

  // 5. 福满县体育馆
  { id: 'gong', name: '铜锣开席牌', venueIndex: 5, threshold: 0.25, icon: 'gong', caption: '敲一下全馆听见：第两千万个下锅啦' },
  { id: 'banner', name: '邻里守望横幅', venueIndex: 5, threshold: 0.55, icon: 'banner', caption: '体育馆二楼垂下来，红底黄字贼提气' },
  { id: 'newyear_print', name: '年年有余版画', venueIndex: 5, threshold: 0.85, icon: 'newyear_print', caption: '原创胖鲤鱼怀抱大白饺，喜气洋洋' },

  // 6. 全城年夜饭广场
  { id: 'cold_box', name: '冷链保温箱', venueIndex: 6, threshold: 0.25, icon: 'cold_box', caption: '锁鲜送往春运车站和值班岗亭' },
  { id: 'firecracker_dummy', name: '电子响炮挂件', venueIndex: 6, threshold: 0.55, icon: 'firecracker_dummy', caption: '红红火火一串绒布挂饰，安全又吉利' },
  { id: 'family_badge', name: '团圆饺子徽章', venueIndex: 6, threshold: 0.85, icon: 'family_badge', caption: '全城一起包出一亿个的见证' },

  // 小年隐藏年货
  {
    id: 'sweep_broom',
    name: '小年扫尘小福扫',
    venueIndex: -1,
    threshold: 0,
    icon: 'sweep_broom',
    caption: '腊月扫房子清出来的吉祥竹扫，扫走一年累气',
    special: 'xiaonian',
  },
];

export const MAIN_GOODS_COUNT = 21;
