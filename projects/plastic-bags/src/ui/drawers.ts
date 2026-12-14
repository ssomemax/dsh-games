import type { App } from '../app.ts';
import type { FamilyDef, ToolDef } from '../config/balance.ts';
import {
  AD_BALANCE,
  CHECKIN_REWARDS,
  COLLECTION_BONUS_PER_ITEM,
  FAMILY,
  FAMILY_GRADUATION_LEVEL,
  OFFLINE_CAPS,
  ROOMS,
  TECHNIQUE,
  TOOLS,
} from '../config/balance.ts';
import { COLLECTION } from '../config/collection.ts';
import { canTrialTool, canUseHelper } from '../core/adPolicy.ts';
import {
  currentRoomIndex,
  familyMemberRate,
  familyUpgradeCost,
  foldsPerTap,
  helperBurstTidy,
  isFamilyUnlocked,
  isTechniqueMaxed,
  isToolUnlocked,
  nextOfflineCap,
  techniqueCost,
  toolMultiplier,
} from '../core/economy.ts';
import { formatNumber, formatRate } from '../core/format.ts';
import { canClaimCheckIn } from '../core/game.ts';
import type { Rect } from '../render/draw.ts';
import { PAL, fillRound, strokeRound, text } from '../render/draw.ts';
import { drawHeirloomIcon } from '../render/heirlooms.ts';

/** 底部抽屉面板（家人 / 工具 / 收藏 / 委托）。 */
export function drawActiveDrawer(app: App, tabBarY: number): void {
  const tab = app.activeDrawer;
  if (!tab) return;
  const { ui } = app;
  const h = Math.min(640, tabBarY - ui.top - 140);
  const r: Rect = { x: 18, y: tabBarY - h - 10, w: 714, h };

  const titles: Record<typeof tab, string> = {
    family: '手法与家人',
    tools: '折袋工具与离线',
    collection: '老物件收藏册',
    quests: '每日委托与设置',
  };
  const colors: Record<typeof tab, string> = {
    family: PAL.terracotta,
    tools: PAL.leaf,
    collection: PAL.goldDark,
    quests: PAL.plum,
  };

  ui.card(r, titles[tab], colors[tab]);
  // 点击抽屉背景先注册以吞掉空白点按；关闭与内部按钮后注册以优先命中
  ui.hit('drawer-bg', r, () => {});
  ui.close(r, () => app.toggleDrawer(null));

  const body: Rect = { x: r.x + 18, y: r.y + 90, w: r.w - 36, h: r.h - 104 };
  switch (tab) {
    case 'family':
      drawFamilyDrawer(app, body);
      break;
    case 'tools':
      drawToolsDrawer(app, body);
      break;
    case 'collection':
      drawCollectionDrawer(app, body);
      break;
    case 'quests':
      drawQuestsDrawer(app, body);
      break;
  }
}

function drawFamilyDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const now = app.now();

  // 手法行 + 5 位家人行 + 可选请外援条
  const showHelper = app.ads.canReward('call_helper') && canUseHelper(save, now);
  const helperH = showHelper ? 66 : 0;
  const totalRows = 1 + FAMILY.length;
  const gap = 8;
  const rowH = Math.floor((body.h - helperH - (showHelper ? 10 : 0) - gap * (totalRows - 1)) / totalRows);

  // 1. 手法升级
  const techRect: Rect = { x: body.x, y: body.y, w: body.w, h: rowH };
  fillRound(c, techRect, 16, PAL.paperDeep);
  const perTap = foldsPerTap(save, now);
  const maxed = isTechniqueMaxed(save);
  text(c, `${TECHNIQUE.name} Lv.${save.techniqueLevel}`, techRect.x + 16, techRect.y + rowH * 0.34, {
    size: 24,
    color: PAL.ink,
  });
  text(
    c,
    `每点折 ${perTap < 10 ? perTap.toFixed(1).replace(/\.0$/, '') : Math.floor(perTap)} 下`,
    techRect.x + 16,
    techRect.y + rowH * 0.72,
    { size: 20, color: PAL.inkSoft, weight: 'normal' },
  );

  const techBtn: Rect = { x: techRect.x + techRect.w - 178, y: techRect.y + (rowH - 56) / 2, w: 164, h: 56 };
  if (maxed) {
    fillRound(c, techBtn, 14, PAL.mute);
    text(c, '已满级', techBtn.x + techBtn.w / 2, techBtn.y + 28, { size: 22, color: PAL.inkSoft, align: 'center' });
  } else {
    const cost = techniqueCost(save.techniqueLevel);
    ui.button(
      'buy-tech',
      techBtn,
      formatNumber(cost),
      save.tidyValue >= cost ? 'primary' : 'off',
      () => app.buyTechnique(),
      { size: 24, radius: 14 },
    );
  }

  // 2. 5 位家人
  const tm = toolMultiplier(save, now);
  FAMILY.forEach((f, idx) => {
    const y = body.y + (idx + 1) * (rowH + gap);
    drawFamilyRow(app, f, { x: body.x, y, w: body.w, h: rowH }, tm);
  });

  // 3. 请外援（激励位 #3）
  if (showHelper) {
    const hy = body.y + body.h - helperH;
    const burst = helperBurstTidy(save, now);
    const left = AD_BALANCE.helperDailyLimit - save.helperUsedToday;
    ui.button(
      'ad-helper',
      { x: body.x, y: hy, w: body.w, h: helperH },
      `请外援：立得 ${formatNumber(burst)} 整理值`,
      'ad',
      () => void app.watchHelper(),
      { size: 23, sub: `相当于 30 分钟家人产出 · 今日剩 ${left} 次`, radius: 16 },
    );
  }
}

function drawFamilyRow(app: App, f: FamilyDef, r: Rect, toolMult: number): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const unlocked = isFamilyUnlocked(save, f);
  const lv = save.familyLevels[f.id];
  const grad = lv >= FAMILY_GRADUATION_LEVEL;

  fillRound(c, r, 16, unlocked ? PAL.paperDeep : '#E6DCC8');
  fillRound(c, { x: r.x + 10, y: r.y + 12, w: 10, h: r.h - 24 }, 5, unlocked ? f.color : PAL.mute);

  const title = unlocked ? `${f.name} Lv.${lv}` : `${f.name}`;
  text(c, title, r.x + 30, r.y + r.h * 0.34, { size: 24, color: unlocked ? PAL.ink : PAL.inkSoft });
  if (grad) {
    const bx = r.x + 178;
    fillRound(c, { x: bx, y: r.y + r.h * 0.34 - 13, w: 76, h: 26 }, 13, PAL.gold);
    text(c, '已出师', bx + 38, r.y + r.h * 0.34, { size: 16, color: PAL.ink, align: 'center' });
  }

  const sub = unlocked
    ? lv > 0
      ? `自动 ${formatRate(familyMemberRate(f, lv, toolMult))}`
      : f.note
    : `清空${ROOMS[f.unlockRoom - 1]?.name ?? '上一间'}解锁`;
  text(c, sub, r.x + 30, r.y + r.h * 0.72, {
    size: 19,
    color: PAL.inkSoft,
    weight: 'normal',
    maxWidth: r.w - 220,
  });

  const btn: Rect = { x: r.x + r.w - 178, y: r.y + (r.h - 56) / 2, w: 164, h: 56 };
  if (!unlocked) {
    fillRound(c, btn, 14, '#D9CEB8');
    text(c, '待解锁', btn.x + btn.w / 2, btn.y + 28, { size: 22, color: PAL.inkSoft, align: 'center' });
    return;
  }
  if (lv >= f.maxLevel) {
    fillRound(c, btn, 14, PAL.mute);
    text(c, '已满级', btn.x + btn.w / 2, btn.y + 28, { size: 22, color: PAL.inkSoft, align: 'center' });
    return;
  }
  const cost = familyUpgradeCost(f, lv);
  ui.button(
    `buy-${f.id}`,
    btn,
    formatNumber(cost),
    save.tidyValue >= cost ? 'primary' : 'off',
    () => app.buyFamily(f.id),
    { size: 24, radius: 14 },
  );
}

function drawToolsDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const now = app.now();

  const offH = 92;
  const gap = 8;
  const rowH = Math.floor((body.h - offH - gap * TOOLS.length) / TOOLS.length);

  TOOLS.forEach((t, idx) => {
    const y = body.y + idx * (rowH + gap);
    drawToolRow(app, t, { x: body.x, y, w: body.w, h: rowH }, now);
  });

  // 离线上限升级卡
  const oy = body.y + body.h - offH;
  const or: Rect = { x: body.x, y: oy, w: body.w, h: offH };
  fillRound(c, or, 16, '#E8DFCC');
  strokeRound(c, or, 16, PAL.woodDark, 2);

  const curHours = OFFLINE_CAPS[save.offlineCapIndex]?.hours ?? 2;
  const next = nextOfflineCap(save);
  text(c, `离线叠袋上限：${curHours} 小时`, or.x + 18, or.y + 30, { size: 24, color: PAL.ink });
  text(
    c,
    next ? `升到 ${next.hours} 小时，睡一觉回来收获更多` : '已升到最高 8 小时上限',
    or.x + 18,
    or.y + 64,
    { size: 19, color: PAL.inkSoft, weight: 'normal', maxWidth: or.w - 210 },
  );

  const btn: Rect = { x: or.x + or.w - 178, y: or.y + 18, w: 164, h: 56 };
  if (!next) {
    fillRound(c, btn, 14, PAL.mute);
    text(c, '已满级', btn.x + btn.w / 2, btn.y + 28, { size: 22, color: PAL.inkSoft, align: 'center' });
  } else {
    ui.button(
      'buy-offline-cap',
      btn,
      formatNumber(next.cost),
      save.tidyValue >= next.cost ? 'leaf' : 'off',
      () => app.buyOfflineCap(),
      { size: 24, radius: 14 },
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

  fillRound(c, r, 16, owned || unlocked ? PAL.paperDeep : '#E6DCC8');
  text(c, t.name, r.x + 18, r.y + r.h * 0.34, { size: 24, color: PAL.ink });
  text(c, t.desc, r.x + 18, r.y + r.h * 0.72, {
    size: 19,
    color: PAL.inkSoft,
    weight: 'normal',
    maxWidth: r.w - 230,
  });

  const btn: Rect = { x: r.x + r.w - 186, y: r.y + (r.h - 56) / 2, w: 172, h: 56 };
  if (owned) {
    fillRound(c, btn, 14, PAL.leaf);
    text(c, '已购入', btn.x + btn.w / 2, btn.y + 28, { size: 22, color: PAL.white, align: 'center' });
    return;
  }

  if (unlocked) {
    ui.button(
      `buy-tool-${t.id}`,
      btn,
      formatNumber(t.cost),
      save.tidyValue >= t.cost ? 'primary' : 'off',
      () => app.buyTool(t.id),
      { size: 24, radius: 14 },
    );
    return;
  }

  if (inTrial) {
    fillRound(c, btn, 14, PAL.plum);
    text(c, '试用中', btn.x + btn.w / 2, btn.y + 28, { size: 22, color: PAL.white, align: 'center' });
    return;
  }

  // 未解锁前允许看视频提前试用 10 分钟（每件 1 次）
  if (app.ads.canReward('tool_trial') && canTrialTool(save, t.id, now)) {
    ui.button(
      `trial-${t.id}`,
      btn,
      '试用10分',
      'ad',
      () => void app.watchToolTrial(t.id),
      { size: 22, radius: 14 },
    );
  } else {
    fillRound(c, btn, 14, '#D9CEB8');
    text(c, '待解锁', btn.x + btn.w / 2, btn.y + 28, { size: 22, color: PAL.inkSoft, align: 'center' });
  }
}

function drawCollectionDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;

  const foundCount = save.discoveredHeirlooms.length;
  const bonusPct = Math.round(foundCount * COLLECTION_BONUS_PER_ITEM * 100);
  text(c, `已找到 ${foundCount}/30 件老物件 · 整理值永久 +${bonusPct}%`, body.x + body.w / 2, body.y + 14, {
    size: 21,
    color: PAL.terracottaDark,
    align: 'center',
  });

  // 6 个房间筛选条（2-3字自然简称，避免截断）
  const tabY = body.y + 36;
  const tw = (body.w - 25) / 6;
  const unlockedRoom = currentRoomIndex(save.bagsFolded);
  const shortRooms = ['抽屉', '储物间', '衣柜', '阁楼', '车库', '地下室'];
  ROOMS.forEach((_, i) => {
    const x = body.x + i * (tw + 5);
    const active = app.collectionRoomTab === i;
    const tone = active ? 'primary' : i <= unlockedRoom ? 'plain' : 'off';
    ui.button(`col-rm-${i}`, { x, y: tabY, w: tw, h: 44 }, shortRooms[i]!, tone, () => {
      app.collectionRoomTab = i;
    }, { size: 18, radius: 12 });
  });

  const items = COLLECTION.filter((item) => item.roomIndex === app.collectionRoomTab);
  const listTop = tabY + 56;
  const gap = 8;
  const rowH = Math.floor((body.y + body.h - listTop - gap * (items.length - 1)) / items.length);

  items.forEach((item, idx) => {
    const y = listTop + idx * (rowH + gap);
    const r: Rect = { x: body.x, y, w: body.w, h: rowH };
    const found = save.discoveredHeirlooms.includes(item.id);
    fillRound(c, r, 16, found ? PAL.paperDeep : '#E6DCC8');
    fillRound(c, { x: r.x + 12, y: r.y + (rowH - 54) / 2, w: 54, h: 54 }, 12, PAL.paper);

    if (found) {
      drawHeirloomIcon(c, item.icon, r.x + 39, r.y + rowH / 2, 0.9);
      text(c, `${item.name}（${item.year}）`, r.x + 80, r.y + rowH * 0.34, { size: 22, color: PAL.ink });
      text(c, item.caption, r.x + 80, r.y + rowH * 0.72, {
        size: 18,
        color: PAL.inkSoft,
        weight: 'normal',
        maxWidth: r.w - 175,
      });
      fillRound(c, { x: r.x + r.w - 86, y: r.y + (rowH - 34) / 2, w: 72, h: 34 }, 17, PAL.leaf);
      text(c, '+2%', r.x + r.w - 50, r.y + rowH / 2, { size: 19, color: PAL.white, align: 'center' });
    } else {
      text(c, '?', r.x + 39, r.y + rowH / 2, { size: 28, color: PAL.muteDark, align: 'center' });
      text(c, '未发现的老物件', r.x + 80, r.y + rowH * 0.36, { size: 22, color: PAL.inkSoft });
      text(c, `清理到本间 ${Math.round(item.threshold * 100)}% 时从袋堆里露出`, r.x + 80, r.y + rowH * 0.72, {
        size: 18,
        color: PAL.muteDark,
        weight: 'normal',
        maxWidth: r.w - 100,
      });
    }
  });
}

function drawQuestsDrawer(app: App, body: Rect): void {
  const { ui, game } = app;
  const { save } = game;
  const c = ui.c;
  const now = app.now();

  // 1. 7天签到
  const signBox: Rect = { x: body.x, y: body.y, w: body.w, h: 146 };
  fillRound(c, signBox, 16, PAL.paperDeep);
  text(c, '7 天陪伴签到（第7天送外婆老花镜 · 点按+10%）', signBox.x + 16, signBox.y + 24, {
    size: 20,
    color: PAL.ink,
    maxWidth: signBox.w - 32,
  });

  const canSign = canClaimCheckIn(save, now);
  const cw = (signBox.w - 28 - 36) / 7;
  CHECKIN_REWARDS.forEach((d, idx) => {
    const cx = signBox.x + 14 + idx * (cw + 6);
    const cy = signBox.y + 44;
    const done = idx < save.checkInDays;
    const current = idx === save.checkInDays && canSign;
    fillRound(c, { x: cx, y: cy, w: cw, h: 86 }, 12, done ? PAL.leaf : current ? PAL.gold : PAL.paper);
    if (current) strokeRound(c, { x: cx, y: cy, w: cw, h: 86 }, 12, PAL.terracotta, 2.5);
    text(c, d.label, cx + cw / 2, cy + 20, { size: 17, color: done ? PAL.white : PAL.ink, align: 'center' });
    text(c, d.glasses ? '老花镜' : formatNumber(d.tidy), cx + cw / 2, cy + 52, {
      size: 18,
      color: done ? PAL.white : PAL.terracottaDark,
      align: 'center',
      maxWidth: cw - 8,
    });
    if (current) {
      ui.hit('checkin-claim', { x: cx, y: cy, w: cw, h: 86 }, () => app.claimCheckIn());
    }
  });

  // 2. 每日小委托
  const qTop = signBox.y + signBox.h + 12;
  const setH = 74;
  const gap = 8;
  const qH = Math.floor((body.y + body.h - setH - 12 - qTop - gap * 2) / 3);
  const titles = ['亲手叠 30 个袋子', '升级手法或家人 2 次', '装满 1 个百袋收纳箱'];

  save.quests.forEach((q, idx) => {
    const y = qTop + idx * (qH + gap);
    const r: Rect = { x: body.x, y, w: body.w, h: qH };
    fillRound(c, r, 16, PAL.paperDeep);
    text(c, titles[idx] ?? '每日委托', r.x + 18, r.y + qH * 0.34, { size: 23, color: PAL.ink });
    text(c, `进度 ${q.progress}/${q.target} · 奖 ${formatNumber(q.reward)}`, r.x + 18, r.y + qH * 0.72, {
      size: 19,
      color: PAL.inkSoft,
      weight: 'normal',
    });

    const btn: Rect = { x: r.x + r.w - 154, y: r.y + (qH - 52) / 2, w: 140, h: 52 };
    if (q.claimed) {
      fillRound(c, btn, 14, PAL.mute);
      text(c, '已完成', btn.x + 70, btn.y + 26, { size: 21, color: PAL.inkSoft, align: 'center' });
    } else if (q.progress >= q.target) {
      ui.button(`quest-${idx}`, btn, '可领取', 'leaf', () => app.claimQuest(idx), { size: 22, radius: 14 });
    } else {
      fillRound(c, btn, 14, '#D9CEB8');
      text(c, '进行中', btn.x + 70, btn.y + 26, { size: 21, color: PAL.inkSoft, align: 'center' });
    }
  });

  // 3. 设置行
  const sy = body.y + body.h - setH;
  const halfW = (body.w - 12) / 2;
  ui.button(
    'set-sound',
    { x: body.x, y: sy, w: halfW, h: setH },
    `音效：${save.soundOn ? '开' : '关'}`,
    save.soundOn ? 'plain' : 'off',
    () => app.toggleSound(),
    { size: 24, radius: 16 },
  );
  ui.button(
    'set-vib',
    { x: body.x + halfW + 12, y: sy, w: halfW, h: setH },
    `震动：${save.vibrateOn ? '开' : '关'}`,
    save.vibrateOn ? 'plain' : 'off',
    () => app.toggleVibrate(),
    { size: 24, radius: 16 },
  );
}
