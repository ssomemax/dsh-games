import { PX, drawBackdrop, drawSpriteMid, sprite } from './pixel.ts';
import { bamboo, scene } from './scenery.ts';
import { lantern } from './goods.ts';
import {
  HELPERS,
  HELPER_GRADUATION_LEVELS,
  LANTERN_TARGET,
  POWU_TARGET,
  VENUES,
} from '../config/balance.ts';
import { NEW_YEAR_GREETINGS } from '../config/dialogue.ts';
import { getFestivalState } from '../core/calendar.ts';
import {
  currentFillingDef,
  currentVenueIndex,
  isAllMade,
  isHelperUnlocked,
  venueProgress,
} from '../core/economy.ts';
import type { GameState } from '../core/game.ts';
import { drawHelper, drawVisitorSprite } from './characters.ts';
import type { Ctx, Rect } from './draw.ts';
import { PAL, drawDumplingIcon, fillRound, hash, line, poly, strokeRound, text, wrapLines } from './draw.ts';

const CLOTH_COLORS = ['#D64B38', '#4F778D', '#D9A13B'] as const;
const LANTERN_COLORS = ['#D64B38', '#E98632', '#C5559E'] as const;

/** 上半屏场地剖面（7 级镜头拉远 + 破五/元宵小场地 + 盖帘摆满动画 + 春运/串门 + 奶奶气泡）。 */
export function drawVenueScene(
  c: Ctx,
  area: Rect,
  g: GameState,
  now: number,
  clock: number,
): void {
  const { save } = g;
  const fest = getFestivalState(now);
  const vIdx = currentVenueIndex(save.dumplingsMade);
  const venue = VENUES[vIdx] ?? VENUES[VENUES.length - 1]!;

  c.save();
  c.beginPath();
  c.rect(area.x, area.y, area.w, area.h);
  c.clip();

  const decor = save.tableDecor;
  const id = g.mode==='powu'?7:g.mode==='lantern'?8:vIdx;
  const night = id===6 || id===8 || fest.isNye;
  const height = Math.ceil(area.h/PX)+1;
  const horizon = Math.max(75,Math.round(height*0.45));
  const table = Math.max(86, Math.round(height*0.61));
  const key = [area.w,area.h,vIdx,g.mode,night,decor.cloth,decor.cutout,decor.lantern].join('/');
  drawBackdrop(c,key,area.w/PX,height,area.x,area.y,p=>
    scene(p,id,horizon,table,night,CLOTH_COLORS[decor.cloth]??PAL.red));
  const floorY=area.y+horizon*PX;
  const tableY=area.y+table*PX;
  const indoor=[0,1,3,7].includes(id);
  const lamp=LANTERN_COLORS[decor.lantern]??PAL.red;
  if (indoor) {
    poly(c,[667,floorY-117,694,floorY-90,667,floorY-63,640,floorY-90],PAL.red,PAL.gold);
    text(c,'福',667,floorY-89,{size:26,color:PAL.gold,align:'center'});
  }
  if(id===5 && !(fest.isChuyi && save.visitors.length)) text(c,'福满县体育馆',375,area.y+79,{size:24,color:PAL.paper,align:'center'});
  if(id===0||id===7) {
    for(const x of (id===7?[126,483]:[483])) {
      const base=floorY-111+(x===126?57:0);
      for(let i=-1;i<=1;i++) {
        const dx=x+i*21+Math.round(Math.sin(clock*3+i)*4);
        const y=base-(clock*16+i*9+18)%22;
        line(c,[dx,y,dx-4,y-9,dx+3,y-18,dx,y-28],'#FFF3CA',5);
      }
    }
  }
  const helpers=HELPERS.filter(h=>isHelperUnlocked(save,h)&&(h.id==='grandma'||save.helperLevels[h.id]>0));
  const beside=helpers.length<=3;
  // 初一访客头上额外留三行祝福，脚下留出昵称。
  const greeting = fest.isChuyi && save.visitors.length > 0;
  const scale = Math.min(1.14, area.h/510, greeting ? (table*PX-205)/97 : 1.14);
  const helperY=tableY-47*scale;
  const guestY=helperY-50*scale-52;
  if (fest.isChunyun || vIdx >= 2) {
    const count = fest.isChunyun ? 3 : 1;
    for (let i = 0; i < count; i++) {
      // 室内经过窗棂，室外沿桌子左侧走，避开挂件和台词。
      const throughWindow = indoor && id !== 7;
      const distance = throughWindow ? 148 : area.h - table * PX + 15;
      const offset = (clock * 26 + i * distance / count) % distance;
      const x = throughWindow ? 51 + offset : 32;
      const windowY = beside ? floorY - 43 : Math.min(guestY - 54, floorY - 76);
      drawVisitorSprite(c, x, throughWindow ? windowY : tableY - 42 + offset, i % 2 ? '#4882AD' : PAL.red, fest.isChunyun);
    }
  }
  drawWindowCutout(c, indoor ? 189 : 46, indoor ? floorY - 129 : area.y + 90, decor.cutout);
  const compact = greeting && guestY - area.y < 224;
  for (const x of compact ? [96, 302] : [622, 716]) {
    const y = area.y + (compact ? 84 : 94);
    const dx = x + Math.round(Math.sin(clock * 2 + x) * 6);
    line(c, [x, area.y + 52, dx, y - 12], PAL.ink, 3);
    const lampSprite = sprite('lamp' + lamp, 21, 21, p => lantern(p, 10, 8, lamp));
    drawSpriteMid(c, lampSprite, dx, y, compact ? 2.4 : 3);
  }

  save.visitors.slice(0,3).forEach((name,i)=>{
    drawVisitorSprite(c,675-i*112,guestY,i%2?PAL.leaf:PAL.red,false,name,
      fest.isChuyi?NEW_YEAR_GREETINGS[i%NEW_YEAR_GREETINGS.length]:undefined);
  });
  helpers.forEach((h,i)=>{
    const lv=save.helperLevels[h.id];
    drawHelper(c,h.id,127+i*94,helperY,{
      t:clock+i*0.9,scale,graduated:lv>=HELPER_GRADUATION_LEVELS[0]!,
      resting:lv===0||isAllMade(save.dumplingsMade),
    });
  });

  const mats={x:108,y:tableY+11,w:500,h:height*PX-table*PX-68};
  if(g.mode==='lantern') {
    drawTangyuanPot(c,358,tableY+Math.max(58,mats.h/2),Math.min(1,save.lanternTangyuan/LANTERN_TARGET),clock);
  } else {
    const ratio=g.mode==='powu'?Math.min(1,save.powuDumplings/POWU_TARGET):venueProgress(save.dumplingsMade,vIdx).ratio;
    drawMatGrid(c,mats,ratio,g.mode==='powu'?0:vIdx,save);
  }

  const fy=area.y+area.h-113;
  const flash=g.carryTimer>0 && Math.floor(clock*12)%2===0;
  const box={x:632,y:fy,w:113,h:84};
  fillRound(c,box,12,flash?PAL.gold:'#B7EBEB');
  strokeRound(c,box,12,PAL.ink,3);
  fillRound(c,{x:637,y:fy+5,w:103,h:10},4,PAL.white);
  fillRound(c,{x:681,y:fy+7,w:14,h:11},3,'#407A89');
  for(const x of [641,728]) fillRound(c,{x,y:fy+19,w:3,h:55},0,'#78BBC8');
  text(c,'冻库',688,fy+32,{size:21,color:'#265267',align:'center'});
  text(c,`${save.matsCarried}帘`,688,fy+60,{size:19,align:'center',maxWidth:100});

  // 场地名徽章 + 今日节气小签
  const titleTag =
    g.mode === 'powu' ? '破五小灶' : g.mode === 'lantern' ? '元宵搓汤圆' : `${vIdx + 1}/7 ${venue.name}`;
  fillRound(c, { x: area.x + 18, y: area.y + 12, w: 244, h: 38 }, 19, PAL.paper);
  strokeRound(c, { x: area.x + 18, y: area.y + 12, w: 244, h: 38 }, 19, PAL.ink, 2);
  text(c, titleTag, area.x + 140, area.y + 31, { size: 23, color: PAL.redDark, align: 'center', maxWidth: 224 });

  fillRound(c, { x: area.x + 272, y: area.y + 12, w: 184, h: 38 }, 19, fest.isNye ? PAL.red : PAL.paperDeep);
  strokeRound(c, { x: area.x + 272, y: area.y + 12, w: 184, h: 38 }, 19, PAL.ink, 2);
  text(c, fest.lunarLabel, area.x + 364, area.y + 31, {
    size: 20,
    color: fest.isNye ? PAL.gold : PAL.ink,
    align: 'center',
    maxWidth: 168,
  });

  // 奶奶冒泡台词
  if (g.quoteText) {
    const bubble: Rect = {
      x: beside ? 110+helpers.length*94 : 22,
      y: beside ? helperY-33 : guestY-30,
      w: 340, h: 66,
    };
    fillRound(c, bubble, 16, PAL.paper);
    strokeRound(c, bubble, 16, PAL.red, 2);
    if (beside) poly(c,[bubble.x,bubble.y+24,bubble.x-15,bubble.y+35,bubble.x,bubble.y+43],PAL.paper,PAL.red,2);
    else poly(c, [bubble.x + 68, bubble.y + bubble.h, bubble.x + 86, bubble.y + bubble.h, bubble.x + 76, bubble.y + bubble.h + 14], PAL.paper, PAL.red, 2);
    drawWrappedBubble(c, g.quoteText, bubble.x + 14, bubble.y + 21, bubble.w - 28);
  }

  c.restore();
}

function drawMatGrid(c: Ctx, rect: Rect, ratio: number, vIdx: number, save: GameState['save']): void {
  const filling = currentFillingDef(save);
  const cols = Math.min(6, 2 + vIdx);
  const rows = Math.max(2, Math.min(5, 2 + Math.floor(vIdx/2), Math.floor(rect.h/27)));
  const mw=rect.w/cols, mh=rect.h/rows;
  const w=Math.floor((mw-5)/PX),h=Math.max(6,Math.floor(mh/PX));
  const tray=sprite('tray'+w+'/'+h,w,h,bamboo);
  for(let i=0;i<cols*rows;i++) {
    const cx=rect.x+(i%cols+0.5)*mw, cy=rect.y+rect.h-(Math.floor(i/cols)+0.5)*mh;
    drawSpriteMid(c,tray,cx,cy);
    const fill=Math.min(1,ratio*rows*cols-i);
    if(fill<=0) continue;
    const count=mh>=46?10:5;
    const r=Math.min(mw/14,mh/(count===10?5:3));
    for(let j=0;j<Math.ceil(fill*count);j++) {
      const dx=cx+(j%5-2)*mw*0.145;
      const dy=cy+(count===5?0:(j<5?-1:1)*mh*0.15);
      drawDumplingIcon(c,dx,dy,r,filling.rimColor,filling.doughTint,hash(i,j)>0.94?'ingot':'normal');
    }
  }
}

function drawTangyuanPot(c: Ctx, cx: number, cy: number, ratio: number, clock: number): void {
  const pot=sprite('soup-pot',99,40,p=>{
    p.disc(49,31,32,7,'#722937');
    p.box(2,13,95,7,PAL.gold);
    p.disc(49,20,41,16,'#8B2630');
    p.disc(49,17,41,16,PAL.red);
    p.rect(16,24,67,2,PAL.gold);
    for(let i=21;i<=77;i+=8) p.disc(i,28,2,1,PAL.gold);
    p.disc(49,13,42,12,PAL.ink);
    p.disc(49,13,41,11,'#FFC146');
    p.disc(49,13,39,10,'#FFBE88');
    p.disc(49,12,38,8,'#F7DCB8');
    p.outline();
  });
  drawSpriteMid(c,pot,cx,cy);
  for(const x of [-56,0,56]) {
    const y=cy-48-((clock*17+x+60)%16);
    line(c,[cx+x,y,cx+x+6,y-10,cx+x-3,y-21,cx+x,y-30],PAL.paper,5);
  }
  const count = Math.max(3, Math.round(ratio * 14));
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + clock * 0.4;
    const rad = 18 + (i % 3) * 18;
    const tx = cx + Math.cos(a) * rad * 1.55;
    const ty = cy - 20 + Math.sin(a) * rad * 0.31;
    drawDumplingIcon(c, tx, ty, 14, '#EADBC1', '#FFFDF9', 'tangyuan');
  }
}

function drawWindowCutout(c: Ctx, x: number, y: number, kind: number): void {
  const cut=sprite('cut'+kind,17,17,p=>{
    p.poly([8,1,16,8,8,16,1,8],PAL.red);
    for(const i of [4,12]) for(const j of [4,12]) {
      p.disc(i,j,kind===2?3:2,kind===1?1:2,PAL.red);
      p.set(i,j,PAL.gold);
    }
    p.outline();
  });
  drawSpriteMid(c,cut,x,y,2.7);
  const glyph = kind === 1 ? '鱼' : kind === 2 ? '福' : '春';
  text(c, glyph, x, y + 1, { size: 21, color: PAL.paper, align: 'center' });
}

function drawWrappedBubble(c: Ctx, str: string, x: number, topY: number, maxW: number): void {
  c.font = 'bold 20px "PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';
  const lines = wrapLines(str, maxW, (s) => c.measureText(s).width);
  lines.slice(0, 2).forEach((ln, i) => {
    text(c, ln, x, topY + (lines.length===1 ? 12 : i * 24), { size: 20, color: PAL.ink, maxWidth: maxW });
  });
}
