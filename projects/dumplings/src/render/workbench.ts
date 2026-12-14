import { bamboo } from './scenery.ts';
import { drawSpriteMid, LINE, shade, sprite } from './pixel.ts';
import {
  AD_BALANCE,
  FEEL,
  MAT_CAPACITY,
  STEPS_PER_DUMPLING,
  TOOLS,
} from '../config/balance.ts';
import { canUseSoup, soupCooldownSec, soupRemainingSec } from '../core/adPolicy.ts';
import { currentFillingDef, stepsPerTap } from '../core/economy.ts';
import { formatClock } from '../core/format.ts';
import type { GameState } from '../core/game.ts';
import { currentStepStage } from '../core/game.ts';
import type { Ui } from '../ui/ui.ts';
import type { Ctx, Rect } from './draw.ts';
import { PAL, drawDumplingIcon, fillRound, oval, hash, strokeRound, text } from './draw.ts';

export interface WorkbenchLayout {
  boardCenter: { x: number; y: number };
  matCenter: { x: number; y: number };
}

/** 下半屏木案板操作台：三步包饺动画（擀皮/放馅/捏褶）、桌面工具、饺子汤激励位与百饺盖帘。 */
export function drawWorkbench(
  ui: Ui,
  area: Rect,
  g: GameState,
  now: number,
  clock: number,
  showSoupAd: boolean,
  onSoupClick: () => void,
): WorkbenchLayout {
  const c = ui.c;
  const { save } = g;

  // 暖木案板底座
  fillRound(c, area, 24, PAL.woodDark);
  fillRound(c, { x: area.x + 8, y: area.y + 8, w: area.w - 16, h: area.h - 22 }, 18, PAL.wood);
  fillRound(c,{x:area.x+6,y:area.y+6,w:area.w-12,h:47},12,PAL.woodDark);
  strokeRound(c,area,18,LINE,3);

  drawBenchTools(c, area, g, now);

  // 左侧主案板区
  const board: Rect = {
    x: area.x + 20,
    y: area.y + 50,
    w: area.w - 248,
    h: area.h - 74,
  };
  const bw=Math.floor(board.w/3),bh=Math.floor(board.h/3);
  const surface=sprite('board'+bw+'/'+bh,bw,bh,p=>{
    p.box(0,0,bw,bh,'#E8A654');
    for(let i=0;i<bh;i+=15) {
      p.rect(1,i+1,bw-2,1,'#C78142');
      p.rect(1,i+2,bw-2,1,'#FFC571');
      for(let j=0;j<12;j++) {
        const xx=2+hash(i,j)*(bw-32), yy=i+3+hash(j,i)*11;
        p.rect(xx,yy,4+hash(i+5,j)*24,1,j%3?'#F1B360':'#DA9448');
      }
    }
    for(const side of [-1,1]) {
      const x=bw/2+side*60;
      p.disc(x,bh/2-3,7,3,'#D18A42');
      p.disc(x,bh/2-3,5,2,'#F6B966');
      p.rect(x-3,bh/2-3,6,1,'#B96C34');
    }
    // 案板中央的薄面粉与散落的粉粒
    for(let i=0;i<620;i++) {
      const a=hash(i,7)*Math.PI*2,d=hash(i,23);
      const x=bw/2+Math.cos(a)*d*63,y=bh/2+Math.sin(a)*d*(bh-33)*0.48;
      p.rect(x,y,d>0.72?1:3,1,i%3?'#FFE5A5':'#FFF5D9');
    }
  });
  drawSpriteMid(c,surface,board.x+board.w/2,board.y+board.h/2);
  const bx = board.x + board.w / 2;
  const by = board.y + board.h * 0.5 - 3;
  drawActiveDumpling(c,bx,by,g,clock,Math.min(5,(board.h-94)/32));

  // 三步圆点提示：擀皮 · 放馅 · 捏褶
  const doneDots = Math.min(STEPS_PER_DUMPLING, Math.floor(g.stepProgress + 1e-6));
  const labels = ['擀皮', '放馅', '捏褶'];
  const gap = 82;
  const startX = bx - gap;
  const dotY = board.y + board.h - 27;
  fillRound(c,{x:bx-135,y:dotY-17,w:270,h:34},10,PAL.paper);
  for (let i = 0; i < STEPS_PER_DUMPLING; i++) {
    const active = i < doneDots;
    const dx = startX + i * gap;
    oval(c,dx-22,dotY,9,9,LINE);
    oval(c,dx-22,dotY,6,6,active?PAL.red:PAL.paperDeep);
    text(c, labels[i]!, dx + 8, dotY, { size: 19, color: active ? PAL.redDark : PAL.inkSoft, align: 'center' });
  }

  const nextIsCoin = g.mode === 'main' && (save.manualDumplingsTotal + 1) % FEEL.coinInterval === 0;
  const spt = stepsPerTap(save, now);
  const hint = nextIsCoin
    ? '第88个铜钱饺！福字铜钱 ×8'
    : g.nextIsIngot
      ? '满18连击！元宝饺 ×3'
      : save.dumplingsMade < 10
        ? '点按或按住案板 · 擀皮 放馅 捏褶'
        : `每次点按走 ${spt < 10 ? spt.toFixed(1).replace(/\.0$/, '') : Math.floor(spt)} 步 · 长按连包`;
  fillRound(c,{x:board.x+13,y:board.y+7,w:board.w-26,h:35},9,PAL.paper);
  text(c, hint, bx, board.y + 24, {
    size: 20,
    color: nextIsCoin ? PAL.redDark : PAL.inkSoft,
    align: 'center',
    maxWidth: board.w - 36,
  });

  // 右上：奶奶的饺子汤（激励位 #2）
  const rx = board.x + board.w + 16;
  const rw = area.x + area.w - rx - 18;
  const soupR: Rect = { x: rx, y: area.y + 50, w: rw, h: Math.min(116, (area.h - 86) * 0.45) };
  drawSoupCard(ui, soupR, g, now, showSoupAd, onSoupClick);

  // 右下：百饺竹编盖帘
  const matR: Rect = {
    x: rx,
    y: soupR.y + soupR.h + 12,
    w: rw,
    h: area.y + area.h - 22 - (soupR.y + soupR.h + 12),
  };
  drawMatHolder(c, matR, save.matCount, save.matsCarried, g);

  return {
    boardCenter: { x: bx, y: by },
    matCenter: { x: matR.x + matR.w / 2, y: matR.y + matR.h * 0.48 },
  };
}

function drawBenchTools(c: Ctx, area: Rect, g: GameState, now: number): void {
  const { save } = g;
  const active = TOOLS.filter(
    (t) => save.toolsOwned.includes(t.id) || (save.activeTrialTool === t.id && save.activeTrialUntil > now),
  );
  if (active.length === 0) {
    text(c, '奶奶的揉面案板', area.x + 28, area.y + 26, { size: 21, color: PAL.paper });
    return;
  }
  let x = area.x + 24;
  for (const t of active) {
    const isTrial = !save.toolsOwned.includes(t.id);
    const w = 108;
    if (x + w > area.x + area.w - 20) break;
    fillRound(c, { x, y: area.y + 10, w, h: 30 }, 15, isTrial ? PAL.plum : PAL.paper);
    text(c, t.name, x + w / 2, area.y + 25, {
      size: 16,
      color: isTrial ? PAL.white : PAL.ink,
      align: 'center',
      maxWidth: w - 12,
    });
    x += w + 6;
  }
}

function drawActiveDumpling(c:Ctx,x:number,y:number,g:GameState,clock:number,size:number):void {
  const stage=currentStepStage(g);
  const f=currentFillingDef(g.save);
  const round=g.mode==='lantern';
  const coin=g.mode==='main' && (g.save.manualDumplingsTotal+1)%FEEL.coinInterval===0;
  const wave=Math.round(Math.sin(clock*7)*4);
  const sizePx=Math.max(2,size);
  oval(c,x,y+sizePx*7,23*sizePx,6*sizePx,'rgba(119,56,31,0.25)');
  if(stage===2) {
    const kind=round?'tangyuan':coin?'coin':g.nextIsIngot?'ingot':'normal';
    drawDumplingIcon(c,x,y,14*sizePx,f.rimColor,f.doughTint,kind);
    for(const side of [-1,1]) {
      const hand=sprite('pinch'+side,23,20,p=>{
        p.rows(1,1,[
          '............ssssss','..........sswwwwwws','........sswwwssssss',
          '.......swwsssdddd....','......swwssssswwwsss','.....swwssssswwwwwws',
          '....swwssssssssssssd','...swwssssssssddddd','..swwsssssssssssss',
          '.bssssssssssssssssd','bbbbbssssssssssddd','bcccbbbssssssssss',
          'bcccccbbssssssssd','bcccccbbbssssddd','bcccccbbdddd',
          'bcccccbb','bbbbbbb',
        ],{s:'#FFB57D',w:'#FFDEA6',d:'#C66946',b:'#245572',c:'#528FAB'});
        p.outline();
        if(side===1) for(let j=0;j<p.h;j++) p.data.subarray(j*p.w,(j+1)*p.w).reverse();
      });
      drawSpriteMid(c,hand,x+side*(19+wave)*sizePx,y+(round?side*wave:3)*sizePx,sizePx);
    }
    return;
  }

  const dough=sprite('dough'+[round,stage,f.id].join('/'),44,27,p=>{
    const r=round?14:20;
    p.disc(22,13,r,12,'#BD7C4E');
    p.disc(22,12,r,11,f.rimColor);
    p.disc(22,11,r-1,10,f.doughTint);
    p.disc(21,10,r-4,8,'#FFF1CE');
    p.rect(13,5,8,1,PAL.white);
    if(stage===1) {
      p.disc(22,12,10,7,round?LINE:shade(f.fillingColor,-0.38));
      for(let i=0;i<58;i++) {
        const a=hash(i,8)*6.28,d=hash(i,9);
        const col=round?(i%4?LINE:'#8E6050'):(i%3?f.fillingColor:f.speckColor);
        p.rect(21+Math.cos(a)*d*9,10+Math.sin(a)*d*6,3,2,col);
      }
    }
    p.outline();
  });
  drawSpriteMid(c,dough,x,y+sizePx,sizePx);
  if(stage===0) {
    const pin=sprite('pin',61,16,p=>{
      for(let i=1;i<=59;i++) {
        const j=6-Math.floor(i/9);
        const handle=i<9||i>51;
        p.rect(i,j+(handle?3:1),1,handle?4:9,handle?'#894023':'#B35023');
        p.rect(i,j+(handle?3:1),1,handle?2:6,handle?'#D27132':'#EF9537');
        if(!handle) p.rect(i,j+2,1,2,'#FFCF6A');
        if(i===9||i===50) p.rect(i,j+1,1,9,LINE);
      }
      p.outline();
    });
    drawSpriteMid(c,pin,x,y+wave*sizePx,sizePx);
  } else {
    const spoon=sprite('spoon',32,21,p=>{
      p.line(8,14,27,1,'#485263',4);
      p.line(8,14,27,1,'#CFE1DF',2);
      p.disc(9,14,8,5,'#647182');
      p.disc(9,13,8,5,'#FFFAE2');
      p.disc(9,13,6,4,'#94AEB6');
      p.rect(6,14,5,1,'#CEE9E2');
      p.outline();
    });
    drawSpriteMid(c,spoon,x+(15+wave)*sizePx,y+(-6+wave/2)*sizePx,sizePx);
    if(coin) {
      oval(c,x,y,17,17,PAL.gold);
      text(c,'福',x,y,{size:22,color:PAL.redDark,align:'center'});
    }
  }
}

function drawSoupCard(
  ui: Ui,
  r: Rect,
  g: GameState,
  now: number,
  showSoupAd: boolean,
  onSoupClick: () => void,
): void {
  const c = ui.c;
  const bowl=sprite('soup',25,16,p=>{
    p.disc(12,8,11,6,'#33657C');
    p.disc(12,7,11,6,PAL.paper);
    p.disc(12,6,11,5,'#66A2B2');
    p.disc(12,6,10,4,PAL.paper);
    p.disc(12,7,9,3,'#FBB638');
    for(const x of [6,11,16]) {
      p.disc(x,6+x%2,2,1,PAL.white);
      p.set(x+2,8,PAL.leaf);
    }
    p.outline();
  });
  const activeLeft = soupRemainingSec(g.save, now);
  const coolLeft = soupCooldownSec(g.save, now);
  const ready = canUseSoup(g.save, now);

  if (activeLeft > 0) {
    fillRound(c, r, 18, PAL.gold);
    strokeRound(c, r, 18, PAL.goldDark, 3);
    text(c, '饺子汤 ×2', r.x + r.w / 2, r.y + r.h * 0.36, { size: 21, color: PAL.ink, align: 'center', maxWidth: r.w - 16 });
    text(c, formatClock(activeLeft), r.x + r.w / 2, r.y + r.h * 0.72, { size: 28, color: PAL.redDark, align: 'center' });
    return;
  }

  if (!showSoupAd) {
    fillRound(c, r, 18, '#F2E3CB');
    drawSpriteMid(c,bowl,r.x+r.w/2,r.y+r.h*0.4,Math.min(3,r.h/28));
    text(c, '热饺子汤', r.x + r.w / 2, r.y + r.h * 0.82, { size: 18, color: PAL.inkSoft, align: 'center' });
    return;
  }

  if (ready) {
    ui.button('soup', r, '喝饺子汤', 'ad', onSoupClick, {
      size: 21, contentOffset: r.h*0.13,
      sub: `3分×2 (${AD_BALANCE.soupDailyLimit - g.save.soupUsedToday}次)`,
    });
    drawSpriteMid(c,bowl,r.x+r.w/2,r.y+r.h*0.21+(ui.isDown('soup')?6:0),Math.min(2,Math.max(0.8,(r.h-54)/19)));
  } else {
    const sub = coolLeft > 0 ? `冷却 ${formatClock(coolLeft)}` : '明日再来';
    fillRound(c, r, 18, PAL.paperDeep);
    strokeRound(c, r, 18, PAL.muteDark, 2);
    text(c, '汤锅熬着呢', r.x + r.w / 2, r.y + r.h * 0.36, { size: 20, color: PAL.inkSoft, align: 'center' });
    text(c, sub, r.x + r.w / 2, r.y + r.h * 0.7, { size: 19, color: PAL.muteDark, align: 'center' });
  }
}

function drawMatHolder(c: Ctx, r: Rect, matCount: number, matsCarried: number, g: GameState): void {
  fillRound(c, r, 18, '#FAF0DC');
  strokeRound(c, r, 18, PAL.woodDark, 2.5);

  const cx = r.x + r.w / 2;
  const cy = r.y + r.h * 0.5;
  const rad=Math.max(18, Math.min(r.w*0.44,(r.h-54)*0.7));
  const filling=currentFillingDef(g.save);
  drawSpriteMid(c,sprite('bamboo',53,35,bamboo),cx,cy,rad/26);

  // 按进度铺小饺子圆点
  const dots = Math.min(18, Math.ceil((matCount / MAT_CAPACITY) * 18));
  for (let i = 0; i < dots; i++) {
    const a = i * Math.PI / 9;
    const dist = rad * 0.77;
    drawDumplingIcon(c,cx+Math.cos(a)*dist,cy+Math.sin(a)*dist*0.63,Math.min(8,rad/9),filling.rimColor,filling.doughTint);
  }

  fillRound(c, { x: cx - 44, y: cy - 16, w: 88, h: 32 }, 6, PAL.paper);
  text(c, `${matCount}/${MAT_CAPACITY}`, cx, cy, { size: 20, color: PAL.ink, align: 'center' });

  text(c, '百饺盖帘', cx, r.y + 18, { size: 19, color: PAL.ink, align: 'center' });
  text(c, `已入库 ${matsCarried} 帘`, cx, r.y + r.h - 18, {
    size: 18,
    color: PAL.inkSoft,
    align: 'center',
    maxWidth: r.w - 14,
  });
}
