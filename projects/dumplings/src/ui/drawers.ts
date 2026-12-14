import { drawHelper } from '../render/characters.ts';
import type { App } from '../app.ts';
import type { HelperDef, ToolDef } from '../config/balance.ts';
import {
  AD_BALANCE,
  CHECKIN_REWARDS,
  DAILY_QUEST_TEMPLATES,
  FILLINGS,
  GOODS_BONUS_PER_ITEM,
  HELPERS,
  HELPER_GRADUATION_LEVELS,
  OFFLINE_CAPS,
  TECHNIQUE,
  TOOLS,
  VENUES,
} from '../config/balance.ts';
import { GOODS_COLLECTION, MAIN_GOODS_COUNT } from '../config/goods.ts';
import { canCallRelatives, canTrialTool } from '../core/adPolicy.ts';
import { getFestivalState } from '../core/calendar.ts';
import {
  currentVenueIndex,
  fillingMultiplier,
  helperRate,
  helperUpgradeCost,
  isAllMade,
  isFillingUnlocked,
  isHelperUnlocked,
  isTechniqueMaxed,
  isToolUnlocked,
  nextOfflineCap,
  relativesBurstNianwei,
  stepsPerTap,
  techniqueCost,
  toolMultiplier,
  unlockedFillingsCount,
} from '../core/economy.ts';
import { formatNumber, formatRate } from '../core/format.ts';
import { canClaimCheckIn } from '../core/game.ts';
import type { Rect } from '../render/draw.ts';
import { PAL, drawDumplingIcon, fillRound, strokeRound, text } from '../render/draw.ts';
import { drawGoodsIcon } from '../render/goods.ts';

/** 底部抽屉面板（帮手 / 工具 / 馅料 / 年货 / 委托）。 */
export function drawActiveDrawer(app: App, tabBarY: number): void {
  const tab = app.activeDrawer;
  if (!tab) return;
  const { ui } = app;
  const h = Math.min(680, tabBarY - ui.top - 108);
  const r: Rect = { x: 18, y: tabBarY - h - 10, w: 714, h };

  const titles: Record<typeof tab, string> = {
    helpers: '手法与帮手',
    tools: '包饺工具与离线',
    fillings: '馅料加成与切换',
    goods: '年货收藏册',
    quests: '每日委托与设置',
  };
  const colors: Record<typeof tab, string> = {
    helpers: PAL.red,
    tools: PAL.leaf,
    fillings: PAL.goldDark,
    goods: PAL.redDark,
    quests: PAL.plum,
  };

  ui.card(r, titles[tab], colors[tab]);
  ui.hit('drawer-bg', r, () => {});
  ui.close(r, () => app.toggleDrawer(null));

  const body: Rect = { x: r.x + 18, y: r.y + 88, w: r.w - 36, h: r.h - 102 };
  switch (tab) {
    case 'helpers':
      drawHelpersDrawer(app, body);
      break;
    case 'tools':
      drawToolsDrawer(app, body);
      break;
    case 'fillings':
      drawFillingsDrawer(app, body);
      break;
    case 'goods':
      drawGoodsDrawer(app, body);
      break;
    case 'quests':
      drawQuestsDrawer(app, body);
      break;
  }
}

function drawHelpersDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const now = app.now();

  const showAd = app.ads.canReward('call_relatives') && canCallRelatives(save, now);
  const adH = showAd ? 62 : 0;
  const totalRows = 1 + HELPERS.length;
  const gap = 7;
  const rowH = Math.floor((body.h - adH - (showAd ? 8 : 0) - gap * (totalRows - 1)) / totalRows);

  // 1. 手法升级
  const techRect: Rect = { x: body.x, y: body.y, w: body.w, h: rowH };
  fillRound(c, techRect, 14, PAL.paperDeep);
  const spt = stepsPerTap(save, now);
  const maxed = isTechniqueMaxed(save);
  text(c, `${TECHNIQUE.name} Lv.${save.techniqueLevel}`, techRect.x + 14, techRect.y + rowH * 0.34, {
    size: 22,
    color: PAL.ink,
  });
  text(
    c,
    `每点走 ${spt < 10 ? spt.toFixed(1).replace(/\.0$/, '') : Math.floor(spt)} 步`,
    techRect.x + 14,
    techRect.y + rowH * 0.72,
    { size: 18, color: PAL.inkSoft, weight: 'bold' },
  );

  const techBtn: Rect = { x: techRect.x + techRect.w - 172, y: techRect.y + (rowH - 50) / 2, w: 158, h: 50 };
  if (maxed) {
    fillRound(c, techBtn, 12, PAL.mute);
    text(c, '已满级', techBtn.x + techBtn.w / 2, techBtn.y + 25, { size: 20, color: PAL.inkSoft, align: 'center' });
  } else {
    const cost = techniqueCost(save.techniqueLevel);
    ui.button(
      'buy-tech',
      techBtn,
      formatNumber(cost),
      save.nianweiValue >= cost ? 'primary' : 'off',
      () => app.buyTechnique(),
      { size: 22, radius: 12 },
    );
  }

  // 2. 6 位帮手
  const tm = toolMultiplier(save, now);
  const fm = fillingMultiplier(save.dumplingsMade);
  HELPERS.forEach((h, idx) => {
    const y = body.y + (idx + 1) * (rowH + gap);
    drawHelperRow(app, h, { x: body.x, y, w: body.w, h: rowH }, tm, fm);
  });

  // 3. 喊亲戚来帮忙（激励位 #3）
  if (showAd) {
    const hy = body.y + body.h - adH;
    const burst = relativesBurstNianwei(save, now);
    const left = AD_BALANCE.relativesDailyLimit - save.relativesUsedToday;
    ui.button(
      'ad-relatives',
      { x: body.x, y: hy, w: body.w, h: adH },
      `喊亲戚帮忙：立得 ${formatNumber(burst)} 年味值`,
      'ad',
      () => void app.watchRelatives(),
      { size: 21, sub: `30分钟帮手产出 · 今日剩 ${left} 次`, radius: 14 },
    );
  }
}

function drawHelperRow(
  app: App,
  h: HelperDef,
  r: Rect,
  toolMult: number,
  fillingMult: number,
): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const unlocked = isHelperUnlocked(save, h);
  const lv = save.helperLevels[h.id];
  const gradTier = HELPER_GRADUATION_LEVELS.filter((k) => lv >= k).length;

  fillRound(c, r, 14, unlocked ? PAL.paperDeep : '#EFDBB8');
  drawHelper(c,h.id,r.x+33,r.y+r.h/2,{t:app.clock,scale:0.61,resting:!lv,graduated:gradTier>0});

  const title = unlocked ? `${h.name} Lv.${lv}` : h.name;
  text(c, title, r.x + 70, r.y + r.h * 0.34, { size: 22, color: unlocked ? PAL.ink : PAL.inkSoft });
  if (gradTier > 0) {
    const bx = r.x + 310;
    fillRound(c, { x: bx, y: r.y + r.h * 0.34 - 12, w: 72, h: 24 }, 12, PAL.gold);
    text(c, gradTier > 1 ? `出师×${gradTier}` : '已出师', bx + 36, r.y + r.h * 0.34, {
      size: 14,
      color: PAL.ink,
      align: 'center',
    });
  }

  const sub = unlocked
    ? lv > 0
      ? `自动 ${formatRate(helperRate(h, lv, toolMult, fillingMult))}`
      : h.note
    : `包满${VENUES[h.unlockVenue - 1]?.name ?? '上一场地'}解锁`;
  text(c, sub, r.x + 70, r.y + r.h * 0.72, {
    size: 19,
    color: PAL.inkSoft,
    weight: 'bold',
    maxWidth: r.w - 258,
  });

  const btn: Rect = { x: r.x + r.w - 172, y: r.y + (r.h - 50) / 2, w: 158, h: 50 };
  if (!unlocked) {
    fillRound(c, btn, 12, '#DCD0BA');
    text(c, '待解锁', btn.x + btn.w / 2, btn.y + 25, { size: 20, color: PAL.inkSoft, align: 'center' });
    return;
  }
  if (lv >= h.maxLevel) {
    fillRound(c, btn, 12, PAL.mute);
    text(c, '已满级', btn.x + btn.w / 2, btn.y + 25, { size: 20, color: PAL.inkSoft, align: 'center' });
    return;
  }
  const cost = helperUpgradeCost(h, lv);
  ui.button(
    `buy-${h.id}`,
    btn,
    formatNumber(cost),
    save.nianweiValue >= cost ? 'primary' : 'off',
    () => app.buyHelper(h.id),
    { size: 22, radius: 12 },
  );
}

function drawToolsDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const now = app.now();

  const offH = 86;
  const gap = 7;
  const rowH = Math.floor((body.h - offH - gap * TOOLS.length) / TOOLS.length);

  TOOLS.forEach((t, idx) => {
    const y = body.y + idx * (rowH + gap);
    drawToolRow(app, t, { x: body.x, y, w: body.w, h: rowH }, now);
  });

  // 离线上限升级卡（2h -> 4h -> 8h -> 12h）
  const oy = body.y + body.h - offH;
  const or: Rect = { x: body.x, y: oy, w: body.w, h: offH };
  fillRound(c, or, 14, '#EADEC8');
  strokeRound(c, or, 14, PAL.woodDark, 2);

  const curHours = OFFLINE_CAPS[save.offlineCapIndex]?.hours ?? 2;
  const next = nextOfflineCap(save);
  text(c, `离线包饺上限：${curHours} 小时`, or.x + 16, or.y + 28, { size: 22, color: PAL.ink });
  text(
    c,
    next ? `升到 ${next.hours} 小时，守岁睡觉照样攒` : '已升到最高 12 小时上限',
    or.x + 16,
    or.y + 60,
    { size: 18, color: PAL.inkSoft, weight: 'bold', maxWidth: or.w - 204 },
  );

  const btn: Rect = { x: or.x + or.w - 172, y: or.y + 17, w: 158, h: 52 };
  if (!next) {
    fillRound(c, btn, 12, PAL.mute);
    text(c, '已满级', btn.x + btn.w / 2, btn.y + 26, { size: 20, color: PAL.inkSoft, align: 'center' });
  } else {
    ui.button(
      'buy-offline-cap',
      btn,
      formatNumber(next.cost),
      save.nianweiValue >= next.cost ? 'leaf' : 'off',
      () => app.buyOfflineCap(),
      { size: 22, radius: 12 },
    );
  }
}

function drawToolRow(app: App, t: ToolDef, r: Rect, now: number): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const owned = save.toolsOwned.includes(t.id);
  const unlocked = isToolUnlocked(save, t.id);
  const inTrial = save.activeTrialTool === t.id && save.activeTrialUntil > now;

  fillRound(c, r, 14, owned || unlocked ? PAL.paperDeep : '#EFDBB8');
  text(c, t.name, r.x + 16, r.y + r.h * 0.34, { size: 22, color: PAL.ink });
  text(c, t.desc, r.x + 16, r.y + r.h * 0.72, {
    size: 19,
    color: PAL.inkSoft,
    weight: 'bold',
    maxWidth: r.w - 214,
  });

  const btn: Rect = { x: r.x + r.w - 178, y: r.y + (r.h - 50) / 2, w: 164, h: 50 };
  if (owned) {
    fillRound(c, btn, 12, PAL.leaf);
    text(c, '已购入', btn.x + btn.w / 2, btn.y + 25, { size: 20, color: PAL.white, align: 'center' });
    return;
  }

  if (unlocked) {
    ui.button(
      `buy-tool-${t.id}`,
      btn,
      formatNumber(t.cost),
      save.nianweiValue >= t.cost ? 'primary' : 'off',
      () => app.buyTool(t.id),
      { size: 22, radius: 12 },
    );
    return;
  }

  if (inTrial) {
    fillRound(c, btn, 12, PAL.plum);
    text(c, '试用中', btn.x + btn.w / 2, btn.y + 25, { size: 20, color: PAL.white, align: 'center' });
    return;
  }

  if (app.ads.canReward('tool_trial') && canTrialTool(save, t.id, now)) {
    ui.button(
      `trial-${t.id}`,
      btn,
      '试用10分',
      'ad',
      () => void app.watchToolTrial(t.id),
      { size: 20, radius: 12 },
    );
  } else {
    fillRound(c, btn, 12, '#DCD0BA');
    text(c, '待解锁', btn.x + btn.w / 2, btn.y + 25, { size: 20, color: PAL.inkSoft, align: 'center' });
  }
}

function drawFillingsDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;

  const unlockedCnt = unlockedFillingsCount(save.dumplingsMade);
  const mult = fillingMultiplier(save.dumplingsMade);
  text(
    c,
    `已解锁 ${unlockedCnt}/${FILLINGS.length} 种馅料 · 产出永久 ×${mult.toFixed(2)}（切换只换外观与台词）`,
    body.x + body.w / 2,
    body.y + 14,
    { size: 19, color: PAL.redDark, align: 'center', maxWidth: body.w - 16 },
  );

  const listTop = body.y + 38;
  const gap = 8;
  const rowH = Math.floor((body.y + body.h - listTop - gap * (FILLINGS.length - 1)) / FILLINGS.length);

  FILLINGS.forEach((f, idx) => {
    const y = listTop + idx * (rowH + gap);
    const r: Rect = { x: body.x, y, w: body.w, h: rowH };
    const unlocked = isFillingUnlocked(save.dumplingsMade, f);
    const active = save.selectedFilling === f.id;

    fillRound(c, r, 14, active ? '#FCE8CA' : unlocked ? PAL.paperDeep : '#EFDBB8');
    if (active) strokeRound(c, r, 14, PAL.red, 2.5);

    drawDumplingIcon(c, r.x + 36, r.y + rowH / 2, 18, f.rimColor, f.doughTint);
    text(c, f.name, r.x + 68, r.y + rowH * 0.34, { size: 22, color: unlocked ? PAL.ink : PAL.inkSoft });
    const sub = unlocked ? f.note : `包满${VENUES[f.unlockVenue - 1]?.name ?? '上一场地'}解锁（永久+10%）`;
    text(c, sub, r.x + 68, r.y + rowH * 0.72, {
      size: 19,
      color: PAL.inkSoft,
      weight: 'bold',
      maxWidth: r.w - 240,
    });

    const btn: Rect = { x: r.x + r.w - 154, y: r.y + (rowH - 46) / 2, w: 140, h: 46 };
    if (!unlocked) {
      fillRound(c, btn, 12, '#DCD0BA');
      text(c, '待解锁', btn.x + 70, btn.y + 23, { size: 19, color: PAL.inkSoft, align: 'center' });
    } else if (active) {
      fillRound(c, btn, 12, PAL.red);
      text(c, '包着呢', btn.x + 70, btn.y + 23, { size: 19, color: PAL.white, align: 'center' });
    } else {
      ui.button(`fill-${f.id}`, btn, '换这馅', 'plain', () => app.selectFilling(f.id), { size: 19, radius: 12 });
    }
  });
}

function drawGoodsDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;

  const mainFound = GOODS_COLLECTION.filter((g) => g.venueIndex >= 0 && save.discoveredGoods.includes(g.id)).length;
  const totalFound = save.discoveredGoods.length;
  const bonusPct = Math.round(totalFound * GOODS_BONUS_PER_ITEM * 100);
  text(
    c,
    `已集齐 ${mainFound}/${MAIN_GOODS_COUNT} 件年货 · 年味值永久 +${bonusPct}%`,
    body.x + body.w / 2,
    body.y + 14,
    { size: 20, color: PAL.redDark, align: 'center' },
  );

  // 7 个场地筛选条
  const tabY = body.y + 36;
  const tw = (body.w - 30) / 7;
  const unlockedVenue = currentVenueIndex(save.dumplingsMade);
  const shortVenues = ['厨房', '八仙桌', '整栋楼', '活动室', '大食堂', '体育馆', '广场'];
  VENUES.forEach((_, i) => {
    const x = body.x + i * (tw + 5);
    const active = app.goodsVenueTab === i;
    const tone = active ? 'primary' : i <= unlockedVenue ? 'plain' : 'off';
    ui.button(`goods-v-${i}`, { x, y: tabY, w: tw, h: 42 }, shortVenues[i]!, tone, () => {
      app.goodsVenueTab = i;
    }, { size: 16, radius: 10 });
  });

  const items = GOODS_COLLECTION.filter((g) => g.venueIndex === app.goodsVenueTab);
  const hasSpecial = save.discoveredGoods.includes('sweep_broom');
  const footerH = hasSpecial ? 68 : 0;
  const listTop = tabY + 54;
  const gap = 10;
  const rowH = Math.floor((body.y + body.h - footerH - (hasSpecial ? 10 : 0) - listTop - gap * (items.length - 1)) / items.length);

  items.forEach((item, idx) => {
    const y = listTop + idx * (rowH + gap);
    const r: Rect = { x: body.x, y, w: body.w, h: rowH };
    const found = save.discoveredGoods.includes(item.id);
    fillRound(c, r, 16, found ? PAL.paperDeep : '#EFDBB8');
    fillRound(c, { x: r.x + 12, y: r.y + (rowH - 58) / 2, w: 58, h: 58 }, 12, PAL.paper);

    if (found) {
      drawGoodsIcon(c, item.icon, r.x + 41, r.y + rowH / 2, 1.0);
      text(c, item.name, r.x + 84, r.y + rowH * 0.34, { size: 22, color: PAL.ink });
      text(c, item.caption, r.x + 84, r.y + rowH * 0.72, {
        size: 18,
        color: PAL.inkSoft,
        weight: 'bold',
        maxWidth: r.w - 175,
      });
      fillRound(c, { x: r.x + r.w - 86, y: r.y + (rowH - 34) / 2, w: 72, h: 34 }, 17, PAL.leaf);
      text(c, '+2%', r.x + r.w - 50, r.y + rowH / 2, { size: 19, color: PAL.white, align: 'center' });
    } else {
      text(c, '?', r.x + 41, r.y + rowH / 2, { size: 28, color: PAL.muteDark, align: 'center' });
      text(c, '待发现的年货', r.x + 84, r.y + rowH * 0.36, { size: 22, color: PAL.inkSoft });
      text(c, `本场地包到 ${Math.round(item.threshold * 100)}% 自动露出`, r.x + 84, r.y + rowH * 0.72, {
        size: 18,
        color: PAL.muteDark,
        weight: 'bold',
        maxWidth: r.w - 104,
      });
    }
  });

  if (hasSpecial) {
    const sr: Rect = { x: body.x, y: body.y + body.h - footerH, w: body.w, h: footerH };
    fillRound(c, sr, 14, '#FCE8CA');
    strokeRound(c, sr, 14, PAL.red, 2);
    drawGoodsIcon(c, 'sweep_broom', sr.x + 36, sr.y + 34, 0.85);
    text(c, '小年特别藏品：扫尘小福扫（年味值永久 +2%）', sr.x + 70, sr.y + 34, {
      size: 18,
      color: PAL.redDark,
      maxWidth: sr.w - 84,
    });
  }
}

function drawQuestsDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const now = app.now();
  const fest = getFestivalState(now);

  // 1. 7 天签到
  const signBox: Rect = { x: body.x, y: body.y, w: body.w, h: 142 };
  fillRound(c, signBox, 16, PAL.paperDeep);
  text(c, '7天签到（第7天送奶奶老花镜 · 点按+10%）', signBox.x + 14, signBox.y + 22, {
    size: 19,
    color: PAL.ink,
    maxWidth: signBox.w - 28,
  });

  const canSign = canClaimCheckIn(save, now);
  const cw = (signBox.w - 28 - 36) / 7;
  CHECKIN_REWARDS.forEach((d, idx) => {
    const cx = signBox.x + 14 + idx * (cw + 6);
    const cy = signBox.y + 42;
    const done = idx < save.checkInDays;
    const current = idx === save.checkInDays && canSign;
    fillRound(c, { x: cx, y: cy, w: cw, h: 84 }, 12, done ? PAL.leaf : current ? PAL.gold : PAL.paper);
    if (current) strokeRound(c, { x: cx, y: cy, w: cw, h: 84 }, 12, PAL.red, 2.5);
    text(c, d.label, cx + cw / 2, cy + 20, { size: 16, color: done ? PAL.white : PAL.ink, align: 'center' });
    text(c, d.glasses ? '老花镜' : formatNumber(d.nianwei), cx + cw / 2, cy + 50, {
      size: 19,
      color: done ? PAL.white : PAL.redDark,
      align: 'center',
      maxWidth: cw - 8,
    });
    if (current) {
      ui.hit('checkin-claim', { x: cx, y: cy, w: cw, h: 84 }, () => app.claimCheckIn());
    }
  });

  // 2. 每日小委托
  const showDecorBtn = isAllMade(save.dumplingsMade) && !fest.isFeastOpen;
  const decorH = showDecorBtn ? 64 : 0;
  const qTop = signBox.y + signBox.h + 10;
  const setH = 68;
  const gap = 8;
  const qH = Math.floor((body.y + body.h - setH - decorH - (showDecorBtn ? 10 : 0) - 10 - qTop - gap * 2) / 3);

  save.quests.forEach((q, idx) => {
    const y = qTop + idx * (qH + gap);
    const r: Rect = { x: body.x, y, w: body.w, h: qH };
    const tpl = DAILY_QUEST_TEMPLATES[idx];
    fillRound(c, r, 14, PAL.paperDeep);
    text(c, tpl?.title ?? '每日小委托', r.x + 16, r.y + qH * 0.34, { size: 21, color: PAL.ink });
    text(c, `进度 ${q.progress}/${q.target} · 奖 ${formatNumber(q.reward)}`, r.x + 16, r.y + qH * 0.72, {
      size: 18,
      color: PAL.inkSoft,
      weight: 'bold',
    });

    const btn: Rect = { x: r.x + r.w - 150, y: r.y + (qH - 48) / 2, w: 136, h: 48 };
    if (q.claimed) {
      fillRound(c, btn, 12, PAL.mute);
      text(c, '已完成', btn.x + 68, btn.y + 24, { size: 19, color: PAL.inkSoft, align: 'center' });
    } else if (q.progress >= q.target) {
      ui.button(`quest-${idx}`, btn, '可领取', 'leaf', () => app.claimQuest(idx), { size: 20, radius: 12 });
    } else {
      fillRound(c, btn, 12, '#DCD0BA');
      text(c, '进行中', btn.x + 68, btn.y + 24, { size: 19, color: PAL.inkSoft, align: 'center' });
    }
  });

  if (showDecorBtn) {
    ui.button(
      'open-decor',
      { x: body.x, y: body.y + body.h - setH - decorH - 8, w: body.w, h: decorH - 6 },
      '开席前摆桌装饰（换桌布 · 贴窗花 · 挂灯笼）',
      'primary',
      () => app.openWaitFeastModal(),
      { size: 20, radius: 14 },
    );
  }

  // 3. 设置行
  const sy = body.y + body.h - setH;
  const halfW = (body.w - 12) / 2;
  ui.button(
    'set-sound',
    { x: body.x, y: sy, w: halfW, h: setH },
    `音效：${save.soundOn ? '开' : '关'}`,
    save.soundOn ? 'plain' : 'off',
    () => app.toggleSound(),
    { size: 22, radius: 14 },
  );
  ui.button(
    'set-vib',
    { x: body.x + halfW + 12, y: sy, w: halfW, h: setH },
    `震动：${save.vibrateOn ? '开' : '关'}`,
    save.vibrateOn ? 'plain' : 'off',
    () => app.toggleVibrate(),
    { size: 22, radius: 14 },
  );
}
