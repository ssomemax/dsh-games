import { drawSprite, sprite } from '../render/pixel.ts';
import { countdown } from '../render/digits.ts';
import { drawHelper } from '../render/characters.ts';
import { drawGoodsIcon } from '../render/goods.ts';
import type { App } from '../app.ts';
import { LANTERN_TARGET, POWU_TARGET, TOTAL_DUMPLINGS, VENUES } from '../config/balance.ts';
import { soupRemainingSec } from '../core/adPolicy.ts';
import { getCalendarProductionMultiplier, getFestivalState } from '../core/calendar.ts';
import {
  currentVenueIndex,
  goodsMultiplier,
  isAllMade,
  labaMultiplier,
  venueProgress,
} from '../core/economy.ts';
import { formatCountdownLong, formatExact, formatNumber } from '../core/format.ts';
import { canClaimCheckIn } from '../core/game.ts';
import type { Rect } from '../render/draw.ts';
import { PAL, drawDumplingIcon, woodFrame, fillRound, line, oval, poly, strokeRound, text, textWidth } from '../render/draw.ts';

export type DrawerTab = 'helpers' | 'tools' | 'fillings' | 'goods' | 'quests';

const MAIN_TABS: readonly { id: Exclude<DrawerTab, 'quests'>; label: string }[] = [
  { id: 'helpers', label: '帮手' },
  { id: 'tools', label: '工具' },
  { id: 'fillings', label: '馅料' },
  { id: 'goods', label: '年货' },
];

/** 顶部栏：年味值、声音、委托（含签到）、拜年卡（严格避让右上角微信胶囊）。 */
export function drawTopBar(app: App): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const rowY = (ui.menuTop + ui.top - 10) / 2;

  const height=Math.ceil(ui.top/3)+2;
  drawSprite(c,sprite('header'+height,250,height,p=>{
    p.box(-1,0,252,height,PAL.woodDark);
    for(let i=0;i<height-3;i+=8) {
      p.rect(0,i+1,250,1,'#AA5126');
      for(let j=0;j<8;j++) p.rect((i*7+j*37)%250,i+3+j%3,8+(i+j)%17,1,'#9A4A28');
    }
    p.rect(0,height-3,250,1,PAL.gold);
  }),0,0);

  const valStr = formatNumber(save.nianweiValue);
  const chipW = Math.min(246, Math.max(166, textWidth(c, valStr, 26) + 122));
  fillRound(c, { x: 18, y: rowY - 25, w: chipW, h: 50 }, 25, PAL.paper);
  strokeRound(c, { x: 18, y: rowY - 25, w: chipW, h: 50 }, 25, PAL.ink, 2.5);
  ui.nianweiIcon(45, rowY, 14);
  text(c, '年味值', 68, rowY, { size: 18, color: PAL.inkSoft, weight: 'bold' });
  text(c, valStr, 128, rowY + 1, { size: 26, color: PAL.ink, maxWidth: chipW - 140 });

  // 声音按钮
  const sx = 296;
  oval(c,sx,rowY,24,24,PAL.ink);
  oval(c,sx,rowY,21,21,PAL.paper);
  poly(
    c,
    [sx - 10, rowY - 5, sx - 4, rowY - 5, sx + 3, rowY - 11, sx + 3, rowY + 11, sx - 4, rowY + 5, sx - 10, rowY + 5],
    PAL.ink,
  );
  if (save.soundOn) {
    line(c,[sx+8,rowY-7,sx+12,rowY,sx+8,rowY+7],PAL.ink,3);
  } else {
    line(c, [sx + 6, rowY - 7, sx + 14, rowY + 7], PAL.red, 4);
  }
  ui.hit('sound', { x: sx - 28, y: rowY - 28, w: 56, h: 56 }, () => app.toggleSound());

  // 委托（含 7 天签到与设置）
  const canSign = canClaimCheckIn(save, app.now());
  ui.button(
    'top-quests',
    { x: 332, y: rowY - 23, w: 74, h: 46 },
    '委托',
    canSign ? 'primary' : 'plain',
    () => app.toggleDrawer('quests'),
    { size: 20, radius: 14 },
  );

  // 拜年卡（合规模板：无奖励、无红点）
  ui.button(
    'top-share',
    { x: 414, y: rowY - 23, w: 94, h: 46 },
    '拜年卡',
    'plain',
    () => app.openGreetingCard('hud'),
    { size: 20, radius: 14 },
  );
}

/** 场地右上角活动切换条（破五/元宵小场地或除夕等开席摆桌装饰入口）。 */
export function drawVenueActionPill(app: App, roomTop: number): void {
  const { ui, game } = app;
  const now = app.now();
  const fest = getFestivalState(now);

  if (game.mode !== 'main') {
    ui.button('mode-main', { x: 560, y: roomTop + 10, w: 170, h: 40 }, '回主场地', 'primary', () => {
      app.switchPlayMode('main');
    }, { size: 19, radius: 18 });
    return;
  }

  if (fest.isPowuDay) {
    ui.button('mode-powu', { x: 540, y: roomTop + 10, w: 190, h: 40 }, '破五小灶', 'primary', () => {
      app.switchPlayMode('powu');
    }, { size: 19, radius: 18 });
  } else if (fest.isLanternDay) {
    ui.button('mode-lantern', { x: 540, y: roomTop + 10, w: 190, h: 40 }, '元宵搓汤圆', 'primary', () => {
      app.switchPlayMode('lantern');
    }, { size: 19, radius: 18 });
  } else if (isAllMade(game.save.dumplingsMade) && !fest.isFeastOpen) {
    ui.button('open-wait-feast', { x: 530, y: roomTop + 10, w: 200, h: 40 }, '摆桌等开席', 'primary', () => {
      app.openWaitFeastModal();
    }, { size: 19, radius: 18 });
  } else if (fest.daysToNye > 0 && fest.daysToNye <= 7) {
    ui.button('open-countdown', { x: 540, y: roomTop + 10, w: 190, h: 40 }, '除夕海报', 'plain', () => {
      app.openCountdownCard();
    }, { size: 19, radius: 18 });
  }
}

/** 中部大数字“还差 XX 个” + 双进度条 + 2-4 字状态标签。 */
export function drawCountdownBand(app: App, area: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const now = app.now();
  const fest = getFestivalState(now);

  woodFrame(c, area);

  if (game.mode === 'powu' || game.mode === 'lantern') {
    const isPowu = game.mode === 'powu';
    const done = Math.floor(isPowu ? save.powuDumplings : save.lanternTangyuan);
    const target = isPowu ? POWU_TARGET : LANTERN_TARGET;
    const rem = Math.max(0, target - done);
    const title = rem > 0 ? `还差 ${formatExact(rem)} 个` : isPowu ? '破五小灶圆满！' : '元宵汤圆搓完啦！';
    countdown(c,title,375,area.y+43,rem > 0 ? PAL.redDark : PAL.leafDark);
    const barR: Rect = { x: area.x + 22, y: area.y + 78, w: area.w - 44, h: 26 };
    ui.bar(barR, done / target, PAL.red);
    text(c, `${isPowu ? '破五加餐' : '搓汤圆'} ${Math.floor((done / target) * 100)}%`, area.x + area.w / 2, barR.y + 13, {
      size: 19, outline: PAL.paper,
      color: PAL.ink,
      align: 'center',
    });
    return;
  }

  const remain = Math.max(0, TOTAL_DUMPLINGS - Math.floor(save.dumplingsMade));
  const title =
    remain > 0
      ? `还差 ${formatExact(remain)} 个`
      : fest.isFeastOpen
        ? '一亿个饺子全数开席！'
        : `已包完！开席倒计时 ${formatCountdownLong(fest.msToFeast)}`;

  countdown(c,title,375,area.y+43,remain > 0 ? PAL.redDark : PAL.leafDark,remain > 0 ? 36 : 28);

  const vIdx = currentVenueIndex(save.dumplingsMade);
  const venue = VENUES[vIdx] ?? VENUES[VENUES.length - 1]!;
  const vp = venueProgress(save.dumplingsMade, vIdx);
  const totalRatio = Math.min(1, save.dumplingsMade / TOTAL_DUMPLINGS);

  const barW = (area.w - 56) / 2;
  const leftBar: Rect = { x: area.x + 20, y: area.y + 78, w: barW, h: 26 };
  const rightBar: Rect = { x: area.x + 36 + barW, y: area.y + 78, w: barW, h: 26 };

  ui.bar(leftBar, vp.ratio, venue.accentColor);
  text(c, `${venue.name} ${Math.floor(vp.ratio * 100)}%`, leftBar.x + barW / 2, leftBar.y + 13, {
    size: 19, outline: PAL.paper,
    color: PAL.ink,
    align: 'center',
    maxWidth: barW - 14,
  });

  ui.bar(rightBar, totalRatio, PAL.leaf);
  text(c, `一亿进度 ${(totalRatio * 100).toFixed(2)}%`, rightBar.x + barW / 2, rightBar.y + 13, {
    size: 19, outline: PAL.paper,
    color: PAL.ink,
    align: 'center',
    maxWidth: barW - 14,
  });

  // 状态短签（严格 2-4 字）
  const pills: { label: string; bg: string; fg: string }[] = [];
  if (game.comboCount >= 10) {
    pills.push({ label: '连击×1.2', bg: PAL.gold, fg: PAL.ink });
  } else if (game.comboCount >= 3) {
    pills.push({ label: `${game.comboCount}连击`, bg: PAL.paperDeep, fg: PAL.inkSoft });
  }
  if (soupRemainingSec(save, now) > 0) {
    pills.push({ label: '饺子汤×2', bg: PAL.red, fg: PAL.white });
  }
  if (labaMultiplier(save, now) > 1) {
    pills.push({ label: '腊八粥×2', bg: PAL.gold, fg: PAL.ink });
  }
  if (getCalendarProductionMultiplier(now) > 1) {
    pills.push({ label: '除夕×2', bg: PAL.redDark, fg: PAL.gold });
  }
  if (save.activeTrialTool && save.activeTrialUntil > now) {
    pills.push({ label: '试用中', bg: PAL.plum, fg: PAL.white });
  }
  if (save.discoveredGoods.length > 0) {
    const pct = Math.round((goodsMultiplier(save) - 1) * 100);
    pills.push({ label: `年货+${pct}%`, bg: PAL.leaf, fg: PAL.white });
  }

  let px = area.x + area.w - 18;
  for (let i = pills.length - 1; i >= 0; i--) {
    const p = pills[i]!;
    const pw = Math.max(76, textWidth(c, p.label, 16) + 20);
    px -= pw;
    if (px < area.x + 16) break;
    fillRound(c, { x: px, y: area.y - 14, w: pw, h: 28 }, 14, p.bg);
    strokeRound(c, { x: px, y: area.y - 14, w: pw, h: 28 }, 14, PAL.ink, 2);
    text(c, p.label, px + pw / 2, area.y, { size: 17, color: p.fg, align: 'center' });
    px -= 8;
  }
}

/** 底栏 4 个主按钮：帮手、工具、馅料、年货。 */
export function drawTabBar(app: App, y: number): void {
  const { ui } = app;
  const w = (750 - 36 - 24) / 4;
  MAIN_TABS.forEach((tab, idx) => {
    const x = 18 + idx * (w + 8);
    const active = app.activeDrawer === tab.id;
    ui.button(
      `tab-${tab.id}`,
      { x, y, w, h: 88 },
      '',
      active ? 'primary' : 'plain',
      () => app.toggleDrawer(tab.id),
      { size: 28, radius: 18 },
    );
    const cy = y + 41 + (ui.isDown('tab-'+tab.id) ? 6 : 0);
    const cx = x+42;
    if (idx === 0) drawHelper(ui.c,'grandma',cx,cy,{t:app.clock,scale:0.68});
    if (idx === 1) {
      const pin=sprite('tool-tab',21,21,p=>{
        p.line(1,17,17,1,PAL.woodDark,3);
        p.line(4,13,13,4,PAL.wood,5);
        p.line(4,13,13,4,PAL.gold,2);
        p.line(8,17,17,8,PAL.woodDark);
        p.outline();
      });
      drawSprite(ui.c,pin,cx-30,cy-30);
    }
    if (idx === 2) drawDumplingIcon(ui.c,cx,cy,28,'#7FB749',PAL.white);
    if (idx === 3) drawGoodsIcon(ui.c,'lantern',cx,cy);
    text(ui.c,tab.label,x+112,cy,{size:29,align:'center'});
  });
}
