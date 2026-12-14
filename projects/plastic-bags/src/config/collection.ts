/** 30 件袋子山里翻出的老物件：固定房间进度解锁，不随机不收费。严禁真实证件、钱币和票证图样。 */

export type HeirloomIcon =
  | 'cup'
  | 'spoon'
  | 'jar'
  | 'apron'
  | 'scale'
  | 'tape'
  | 'candy'
  | 'candle'
  | 'thermos'
  | 'tin'
  | 'marble'
  | 'needle'
  | 'button'
  | 'fan'
  | 'scarf'
  | 'calendar'
  | 'alarm'
  | 'award'
  | 'radio'
  | 'album'
  | 'wrench'
  | 'bell'
  | 'flashlight'
  | 'pump'
  | 'plate'
  | 'lantern'
  | 'abacus'
  | 'chess'
  | 'teapot'
  | 'portrait';

export interface HeirloomDef {
  id: string;
  roomIndex: number;
  threshold: number;
  name: string;
  year: string;
  caption: string;
  icon: HeirloomIcon;
}

const TH = [0.15, 0.35, 0.55, 0.75, 0.95] as const;

export const COLLECTION: readonly HeirloomDef[] = [
  // Room 0: 厨房抽屉
  { id: 'cup', roomIndex: 0, threshold: TH[0], name: '大红花搪瓷杯', year: '1988年', caption: '杯沿磕掉一块漆，外婆泡茶最顺手。', icon: 'cup' },
  { id: 'spoon', roomIndex: 0, threshold: TH[1], name: '铝制汤勺', year: '1991年', caption: '勺把有点弯，盛蛋花汤正好一勺满。', icon: 'spoon' },
  { id: 'jar', roomIndex: 0, threshold: TH[2], name: '玻璃咸菜坛', year: '1993年', caption: '空坛子里也塞了二十几个买菜袋。', icon: 'jar' },
  { id: 'apron', roomIndex: 0, threshold: TH[3], name: '碎花旧围裙', year: '1995年', caption: '口袋永远鼓鼓的，装着绳头和袋子。', icon: 'apron' },
  { id: 'scale', roomIndex: 0, threshold: TH[4], name: '小木杆秤', year: '1990年', caption: '买完西瓜回来总要复称一下够不够秤。', icon: 'scale' },

  // Room 1: 储物间
  { id: 'tape', roomIndex: 1, threshold: TH[0], name: '双卡老磁带', year: '1994年', caption: '贴着“戏曲精选”手写标签，还绕着胶带。', icon: 'tape' },
  { id: 'candy', roomIndex: 1, threshold: TH[1], name: '玻璃纸喜糖壳', year: '1996年', caption: '糖早就化了，亮晶晶的糖纸一直夹在盒底。', icon: 'candy' },
  { id: 'candle', roomIndex: 1, threshold: TH[2], name: '停电备用蜡烛', year: '1992年', caption: '用旧挂历纸卷得整整齐齐，一包十根。', icon: 'candle' },
  { id: 'thermos', roomIndex: 1, threshold: TH[3], name: '红壳铁皮暖瓶', year: '1989年', caption: '木塞换过三次，保温还是顶呱呱。', icon: 'thermos' },
  { id: 'tin', roomIndex: 1, threshold: TH[4], name: '铁皮饼干盒', year: '1997年', caption: '打开以为有蛋卷，结果全是针线和钮扣。', icon: 'tin' },

  // Room 2: 衣柜和床底
  { id: 'marble', roomIndex: 2, threshold: TH[0], name: '彩色玻璃弹珠', year: '1998年', caption: '滚进床底二十年，一擦照样亮得晃眼。', icon: 'marble' },
  { id: 'needle', roomIndex: 2, threshold: TH[1], name: '竹制毛线针', year: '1991年', caption: '毛衣袖子织到一半，毛线球也被袋子包着。', icon: 'needle' },
  { id: 'button', roomIndex: 2, threshold: TH[2], name: '木盒杂色纽扣', year: '1987年', caption: '每件旧衣剪下来的扣子，整整齐齐排一盒。', icon: 'button' },
  { id: 'fan', roomIndex: 2, threshold: TH[3], name: '包边大蒲扇', year: '1993年', caption: '扇边缝了一圈碎布条，摇起来风最凉快。', icon: 'fan' },
  { id: 'scarf', roomIndex: 2, threshold: TH[4], name: '红毛线围巾', year: '1999年', caption: '套了三层防尘袋，樟脑丸味儿还淡淡的。', icon: 'scarf' },

  // Room 3: 阁楼
  { id: 'calendar', roomIndex: 3, threshold: TH[0], name: '1996 年旧挂历', year: '1996年', caption: '背面的空白处写满了菜价和亲戚生日。', icon: 'calendar' },
  { id: 'alarm', roomIndex: 3, threshold: TH[1], name: '双铃老闹钟', year: '1990年', caption: '拧紧发条，滴答声比收音机还响亮。', icon: 'alarm' },
  { id: 'award', roomIndex: 3, threshold: TH[2], name: '“小小勤劳星”奖状', year: '2001年', caption: '写着小名“豆豆”，红纸边缘依然很平整。', icon: 'award' },
  { id: 'radio', roomIndex: 3, threshold: TH[3], name: '袖珍半导体收音机', year: '1992年', caption: '外公当年一边修车库一边听评书的宝贝。', icon: 'radio' },
  { id: 'album', roomIndex: 3, threshold: TH[4], name: '布面插页相册', year: '1995年', caption: '翻开有一张褪色的春游照，包了透明塑料膜。', icon: 'album' },

  // Room 4: 车库
  { id: 'wrench', roomIndex: 4, threshold: TH[0], name: '老式双头扳手', year: '1986年', caption: '擦过防锈油，还拿小黑袋仔仔细细包了柄。', icon: 'wrench' },
  { id: 'bell', roomIndex: 4, threshold: TH[1], name: '二八大杠铜车铃', year: '1988年', caption: '拨一下“叮铃铃”，后座绑过无数袋米面。', icon: 'bell' },
  { id: 'flashlight', roomIndex: 4, threshold: TH[2], name: '镀铬手电筒', year: '1991年', caption: '装两节一号电池，夏夜抓知了就靠它照路。', icon: 'flashlight' },
  { id: 'pump', roomIndex: 4, threshold: TH[3], name: '铁皮打气筒', year: '1994年', caption: '气嘴上系了根红塑料绳，怕弄丢。', icon: 'pump' },
  { id: 'plate', roomIndex: 4, threshold: TH[4], name: '搪瓷车库门牌', year: '1990年', caption: '写着“安全出行”，挂在堆满袋子的梁上。', icon: 'plate' },

  // Room 5: 地下室
  { id: 'lantern', roomIndex: 5, threshold: TH[0], name: '手扎红纸灯笼', year: '1997年', caption: '折叠得像把小扇子，外层套着大红超市袋。', icon: 'lantern' },
  { id: 'abacus', roomIndex: 5, threshold: TH[1], name: '红木七珠算盘', year: '1985年', caption: '算盘珠滑溜得很，外婆拿它记了一辈子账。', icon: 'abacus' },
  { id: 'chess', roomIndex: 5, threshold: TH[2], name: '帆布袋中国象棋', year: '1993年', caption: '缺了半个“兵”，用瓶盖画了个字顶上。', icon: 'chess' },
  { id: 'teapot', roomIndex: 5, threshold: TH[3], name: '紫砂老茶壶', year: '1989年', caption: '用旧报纸裹三层再塞进袋中袋，完好无损。', icon: 'teapot' },
  { id: 'portrait', roomIndex: 5, threshold: TH[4], name: '全家福轮廓画', year: '2003年', caption: '只是铅笔勾的一家人背影，纸角画了朵小花。', icon: 'portrait' },
];
