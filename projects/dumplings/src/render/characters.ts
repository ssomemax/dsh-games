import type { HelperId } from '../config/balance.ts';
import type { Ctx } from './draw.ts';
import { PAL, fillRound, oval, strokeRound, text } from './draw.ts';

export interface CharacterPose {
  t: number;
  scale?: number;
  graduated?: boolean;
  resting?: boolean;
}

import { LINE, drawSpriteMid, shade, sprite, type Pix } from './pixel.ts';

const shirts: Record<HelperId,string> = {
  grandma:'#E54131', dad:'#458DA5', aunt:'#B15B95',
  zhang:'#D7332D', volunteers:'#F04126', chef:'#FFF8E5',
};
const skin = '#FFC084', cream = '#FFDAA1';

function person(p:Pix,id:HelperId,frame:number) {
  const shirt = shirts[id], trim = shade(shirt,-0.34);
  const grey = id === 'grandma', curls = id === 'aunt';
  const hair = grey ? '#CBC2B7' : curls ? '#934628' : '#593023';
  const light = grey ? '#FFF7DB' : curls ? '#CC6733' : '#81462A';
  const wave = [0,1,0,-1,0][frame]!;
  // 布鞋、裤脚、衣襟
  for (const x of [6,13]) {
    p.rect(x,27,5,5,'#424058');
    p.rect(x,31,5,2,LINE);
    p.rect(x,31,3,1,'#9B6552');
  }
  p.disc(12,24,8,5,trim);
  p.rect(5,21,14,8,shirt);
  p.rect(6,27,12,1,trim);
  if (grey) {
    p.rect(7,21,10,9,PAL.paper);
    for (const x of [8,12,15]) {
      p.rect(x,x===12?24:27,2,2,PAL.red);
      p.set(x-1,x===12?24:27,PAL.leaf);
    }
  } else if (id === 'chef') {
    for (const x of [10,14]) for (const y of [24,27]) p.set(x,y,LINE);
  } else {
    p.poly([6,21,18,21,12,26],id==='zhang'?PAL.gold:PAL.paper);
    p.rect(12,25,1,4,trim);
  }

  p.disc(12,13,9,9,shade(hair,-0.32));
  if (grey) {
    p.disc(10,5,5,4,hair);
    p.rect(8,2,5,1,light);
    p.rect(7,5,9,2,PAL.red);
  }
  if (curls) for (const x of [4,20]) for(const y of [11,16,20]) {
    p.disc(x,y,3,3,shade(hair,-0.35));
    p.disc(x-1,y-1,2,2,hair);
  }
  p.disc(12,15,8,7,'#DD805A');
  p.disc(12,15,8,6,skin);
  p.disc(12,16,7,5,cream);
  for (const x of [5,19]) p.rect(x,17,3,2,'#F58466');
  p.disc(12,9,8,4,hair);
  for (const x of [6,9,14,17]) {
    p.disc(x,x===9?10:9,2,3,hair);
    p.rect(x-1,7,2,1,light);
  }
  if (id === 'chef') {
    p.rect(5,4,15,7,'#EDDBCD');
    for(const x of [6,12,18]) p.disc(x,x===12?4:5,4,3,PAL.white);
    p.rect(6,8,13,1,PAL.white);
  }
  if (id === 'volunteers') {
    p.disc(12,8,9,5,shirt);
    p.rect(2,9,20,2,trim);
    p.rect(5,8,14,1,'#FF9954');
    p.rect(11,5,3,2,PAL.gold);
  }
  if (grey || id === 'dad') {
    const wire = grey ? '#9B5A25' : LINE;
    p.rect(11,15,3,1,wire);
    for(const x of [8,16]) {
      p.disc(x,15,3,2,wire);
      p.rect(x-2,14,5,3,'#FFEAC4');
      p.set(x-2,14,PAL.white);
    }
  }
  for (const x of [8,16]) {
    if (frame===4) p.rect(x-1,16,3,1,LINE);
    else {
      p.rect(x,14,2,3,LINE);
      p.set(x+1,14,PAL.white);
    }
  }
  p.rect(11,19,3,1,PAL.redDark);
  if(id==='zhang') p.rect(10,18,5,1,LINE);
  // 袖口与随手移动的工具
  for (const side of [-1,1]) {
    const x=12+side*8, y=24+side*wave*2;
    p.disc(x,24,2,3,grey?'#40638C':trim);
    p.disc(x-side,y,2,2,grey?'#75B3D0':shirt);
    p.disc(x-side*3,y+1,2,2,LINE);
    p.disc(x-side*3,y,2,2,skin);
    p.rect(x-side*3-1,y-1,3,1,cream);
  }
  if (id==='dad') {
    p.line(5,24-wave,18,24+wave,LINE,3);
    p.line(5,25-wave,19,25+wave,'#E99D42',2);
  }
  if (curls) p.box(16,19+wave,6,9,'#7DE1ED');
  p.outline();
}

export function drawHelper(c:Ctx,id:HelperId,x:number,y:number,pose:CharacterPose):void {
  const size=(pose.scale??1)*2.65;
  const frame=pose.resting?4:Math.floor(pose.t*6)%4;
  const bob=pose.resting?Math.round(Math.sin(pose.t*2)):frame%2;
  oval(c,x,y+size*15,size*10,size*2,'rgba(84,35,33,0.32)');
  const s=sprite('helper'+id+frame,25,34,p=>person(p,id,frame));
  drawSpriteMid(c,s,x,y+bob*size,size);
  if(id==='volunteers' && size>=2.4) text(c,'志愿',x,y+size*(10+bob),{size:10,color:PAL.white,align:'center'});
  if(pose.graduated) {
    drawSpriteMid(c,sprite('star',11,11,p=>{
      p.rows(1,1,['....y','...ywy','...ywy','yyywwyyyy','.yyyyyyy','..yyyyy','..yyoyy','.yyo.oyy','.o.....o'],{y:PAL.gold,w:PAL.paper,o:'#DC631C'});
      p.outline();
    }),x+size*9,y-size*12,size);
  }
}

export function drawVisitorSprite(c:Ctx,x:number,y:number,color:string,withLuggage:boolean,label?:string,greeting?:string):void {
  const s=sprite('guest'+color+withLuggage,21,21,p=>{
    p.rect(5,14,3,6,LINE);
    p.rect(10,14,3,6,LINE);
    p.box(3,10,11,8,color);
    p.disc(8,7,6,5,skin);
    p.disc(8,5,6,4,LINE);
    p.rect(6,7,8,3,cream);
    p.rect(8,7,1,2,LINE);
    p.rect(12,7,1,2,LINE);
    p.rect(4,11,9,1,PAL.gold);
    p.rect(6,13,3,2,skin);
    if(withLuggage) {
      p.rect(16,10,1,6,LINE);
      p.box(14,13,6,7,PAL.gold);
    }
    p.outline();
  });
  drawSpriteMid(c,s,x,y,label?2.65:1.75);
  if(label) text(c,label,x,y+39,{size:18,color:PAL.ink,align:'center',outline:PAL.paper,maxWidth:94});
  if(greeting) {
    const chars=Array.from(greeting);
    const split=Math.ceil(chars.length/3);
    const r={x:x-54,y:y-95,w:108,h:63};
    fillRound(c,r,10,PAL.paper);
    strokeRound(c,r,10,LINE,3);
    for(let i=0;i<3;i++) text(c,chars.slice(i*split,(i+1)*split).join(''),x,r.y+14+i*18,{
      size:16,color:PAL.redDark,align:'center',maxWidth:99,
    });
  }
}
