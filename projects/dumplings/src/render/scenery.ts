import { PAL, hash, type Ctx } from './draw.ts';
import { lantern } from './goods.ts';
import { LINE, Pix, drawSpriteMid, shade, sprite } from './pixel.ts';

const beam='#98452A', oak='#CF7535', straw='#FFCB65', snow='#FFF7DA';
const greens=['#20564F','#308060','#78AF41','#B6D645'];

function sky(p:Pix,h:number,night:boolean) {
  const colors=night?['#292349','#383567','#594580','#A85B77']:['#62B9C9','#83D8DB','#FFE39A','#FFBD77'];
  colors.forEach((color,i)=>p.rect(0,i*h/4,p.w,h/4+1,color));
  for(let i=0;i<70;i++) {
    const x=hash(i,11)*p.w,y=hash(i,12)*h;
    if(night) {
      p.set(x,y,snow);
      if(i%9===0) {p.rect(x-1,y,3,1,straw);p.rect(x,y-1,1,3,snow);}
    } else if(i%7===0) {
      p.disc(x,y,10,2,snow);
      p.disc(x+3,y-2,5,2,snow);
    }
  }
  const sunX = p.w < 70 ? 44 : 173;
  const radius = p.w < 70 ? 5 : 10;
  p.disc(sunX,h*0.39,radius,radius,night?'#FFE59E':'#FFF3AC');
  if(night) p.disc(sunX+4,h*0.39-4,radius-1,radius-1,colors[1]!);
  for(let i=0;i<2;i++) for(let x=0;x<p.w;x++) {
    const y=h*(0.61+i*0.18)+Math.sin(x/13+i)*4+Math.cos(x/5)*2;
    p.rect(x,y,1,h-y,night?['#44345F','#292947'][i]!:['#7AB7A2','#478A79'][i]!);
  }
}

function pine(p:Pix,x:number,y:number,h:number,frost=false) {
  p.box(x-2,y-9,5,11,beam);
  for(let i=0;i<3;i++) {
    const b=y-4-i*h*0.21, w=h*(0.31-i*0.055);
    for(let j=0;j<Math.ceil(h*0.46);j++) {
      const d=Math.floor(w*j/(h*0.46));
      const yy=Math.round(b-h*0.46+j);
      p.rect(x-d-1,yy,2*d+3,2,'#203F39');
      p.rect(x-d,yy,d*2+1,1,greens[1]!);
      p.rect(x,yy,d+1,1,greens[0]!);
      p.rect(x-d,yy,d*0.55+1,1,frost?snow:greens[2]!);
      if(j%4===0) p.rect(x-d+1,yy,Math.max(1,d*0.8),1,frost?'#B4DFED':greens[3]!);
    }
  }
}

function crop(p:Pix,x:number,y:number,flower:boolean) {
  const plant=new Pix(15,23);
  plant.rect(7,6,2,15,greens[0]!);
  for(const i of [-1,1]) {
    plant.line(7,18,7+i*5,13,greens[0]!,2);
    plant.line(7,17,7+i*5,12,greens[2]!,2);
    plant.line(7,20,7+i*4,18,greens[1]!,2);
  }
  if(flower) {
    for(let i=0;i<8;i++) plant.disc(7+Math.cos(i*Math.PI/4)*4,7+Math.sin(i*Math.PI/4)*4,1.6,1.6,i%2?PAL.gold:'#FFED47');
    plant.disc(7,7,3,3,beam);
    plant.disc(7,7,2,2,LINE);
    plant.set(6,6,oak);
  } else {
    plant.disc(7,12,5,5,greens[1]!);
    plant.disc(7,10,4,5,greens[3]!);
    plant.line(4,9,7,14,snow);
    plant.rect(7,7,3,2,'#ECFF94');
  }
  plant.outline('#344529');
  p.shadow(x,y,7,2);
  p.stamp(plant,x-7,y-21);
}

function windowPane(p:Pix,x:number,y:number,w:number,h:number) {
  p.box(x,y,w,h,beam);
  p.box(x+2,y+2,w-4,h-4,'#FFAB42');
  p.rect(x+3,y+3,w-6,h*0.35,'#FFF493');
  for(let i=5;i<w-3;i+=5) p.rect(x+i,y+2,1,h-4,beam);
  p.rect(x+2,y+h/2,w-4,1,beam);
  p.box(x-1,y+h-2,w+2,4,oak);
}

function cottage(p:Pix,x:number,y:number) {
  p.shadow(x,y,45,4);
  p.box(x-38,y-31,77,32,oak);
  for(let i=0;i<7;i++) {
    p.rect(x-37,y-28+i*4,75,1,beam);
    p.rect(x-36,y-27+i*4,52,1,'#F19B48');
  }
  for(const dx of [-37,-11,10,35]) p.box(x+dx,y-30,4,31,beam);
  for(const dx of [-31,16]) windowPane(p,x+dx,y-21,17,16);
  p.box(x-8,y-22,18,23,LINE);
  p.box(x-7,y-21,15,22,beam);
  p.poly([x,y-19,x+7,y-13,x,y-6,x-6,y-13],PAL.red);
  p.rect(x-2,y-14,5,3,straw);
  p.box(x-11,y-2,23,4,'#B88260');
  for(const dx of [-13,11]) p.box(x+dx,y-22,4,20,PAL.red);
  p.box(x+19,y-55,10,21,beam);
  for(let j=0;j<4;j++) p.rect(x+20,y-51+j*4,8,1,oak);
  p.box(x+17,y-56,14,5,'#995757');
  for(let j=0;j<4;j++) p.disc(x+23+j*3,y-60-j*4,3+j,3,snow);
  // 四叠筒瓦，每片瓦的迎光面和檐下阴影错开一格。
  for(let row=0;row<4;row++) {
    const left=x-32-row*4, top=y-47+row*6;
    p.box(left-1,top,2*(x-left)+4,9,'#852431');
    for(let i=left;i<x*2-left-2;i+=5) {
      const tile=hash(i,row)>0.45?'#ED4826':'#D33422';
      p.rect(i,top+1,4,6,tile);
      p.rect(i,top+1,1,5,'#FF9451');
      p.rect(i,top+6,4,1,'#FF7336');
      p.rect(i+1,top+7,3,1,'#A62F20');
    }
  }
  p.box(x-36,y-49,73,4,'#E64A23');
  for(const side of [-1,1]) {
    p.line(x+side*33,y-48,x+side*44,y-25,LINE,3);
    p.line(x+side*33,y-48,x+side*44,y-25,straw);
    p.box(x+side*45-2,y-29,5,8,beam);
  }
  const cat=new Pix(29,15);
  cat.rows(1,1,[
    '..o.....o','..oo...oo','..oyoooyo','..ooooooo....oooooo.....o',
    '.yooaoaooy.ooaooaoooo...o','.ooooooooooooyooaoooo..oo',
    '.ybboybboyooooooaooooooo','..yyybbyyyooooooooooo',
    '...ywwwyyyyyyyyyyyyo','..www..www......www',
  ],{o:'#F8841B',y:'#FFBD44',a:'#C5501B',b:LINE,w:snow});
  cat.outline();
  p.stamp(cat,x-23,y-59);
}

function meadow(p:Pix,h:number,night:boolean) {
  sky(p,h,night);
  p.rect(0,h-11,p.w,p.h,'#99C743');
  for(let i=0;i<p.w*p.h/58;i++) {
    const x=hash(i,4)*p.w,y=h-10+hash(i,7)*(p.h-h+10);
    p.rect(x,y,2,1,hash(i,1)>0.5?'#D6DE55':'#6EA249');
    if(i%8===0) p.set(x+1,y-1,snow);
  }
  p.poly([p.w/2-10,h-3,p.w/2+11,h-3,p.w*0.8,p.h,p.w*0.25,p.h],'#E4A954');
  for(let x=0;x<p.w;x+=16) pine(p,x,h-9,31+hash(x,7)*25);
  for(const y of [h-15,h-9]) p.box(-2,y,p.w+4,5,oak);
  for(let x=3;x<p.w;x+=13) p.box(x,h-20,5,19,'#DA8D41');
  cottage(p,Math.round(p.w/2),h);
  for(let j=0;j<2;j++) for(let x=8;x<p.w/2-38;x+=15) for(const xx of [x,p.w-x]) crop(p,xx,h+3+j*11,!j);
  if(p.w===250) {
    const farmer=new Pix(28,36);
    farmer.rows(1,1,[
      '.........ggggggg','........gyyyyyyyg','.......ygyyyyyyygy','.......rrrrrrrrrrr',
      '....ggggggggggggggggg','..yyyyyyyyyyyyyyyyyyyyy','....bbbbbbbbbbbbbbbbb',
      '.....bbsssssssssssbb','.....bbswwssssssssbb','.....bbsbbsssssbbssb',
      '.....sssbbsssssbbsss','.....srssssssssssrss','......sssssbbbsssss',
      '.......sssssssssss','......gggggrrrggggg','.....gggbgggrggbgggg',
      '....ggggbbbbbbbbggggg','....gggbbybbbbbybgggg','....gggbbbbbbbbbbbggg',
      '....ggggbbbbbbbbbgggg','.....gggsbbbbbbbsggg','......ssssbbbbbssss',
      '.......bbbbbbbbbbb','.......bbbbbbbbbbb','.......bbbb...bbbb',
      '.......bbbb...bbbb','......bbbbb...bbbbb',
    ],{g:oak,y:straw,r:PAL.red,b:'#393749',s:'#FFC689',w:snow});
    farmer.disc(13,20,6,3,'#7E401F');
    farmer.disc(13,19,6,2,'#FFE438');
    for(let i=10;i<19;i+=2) farmer.rect(i,18,1,3,'#F59F19');
    farmer.line(17,21,21,16,greens[1]!,2);
    farmer.line(16,21,22,19,greens[2]!);
    farmer.outline();
    p.stamp(farmer,215,h-9);
  }
  if(night) p.darken(0,h+2,p.w,p.h,0.32);
}

export function vignette(c:Ctx,cx:number,cy:number,width:number,height:number,night=false) {
  const w=Math.round(width/2),h=Math.round(height/2);
  const s=sprite('farm'+[w,h,night].join('/'),w,h,p=>{
    meadow(p,h-13,night);
    for(const y of [0,h-1]) p.rect(0,y,w,1,LINE);
    for(const x of [0,w-1]) p.rect(x,0,1,h,LINE);
  });
  drawSpriteMid(c,s,cx,cy,2);
}

function woodFloor(p:Pix,h:number) {
  for(let y=h;y<p.h;y+=10) {
    for(let x=-(y%40);x<p.w;x+=47) {
      const col=hash(x,y)>0.4?'#CD793B':'#DB8943';
      p.box(x,y,48,11,col,beam);
      p.rect(x+4,y+4,12+hash(y,x)*24,1,shade(col,0.16));
      p.rect(x+20,y+7,14,1,shade(col,-0.1));
      p.set(x+2,y+5,beam);
    }
  }
}

function kitchenWindow(p:Pix,h:number,night:boolean) {
  const top=h-53;
  p.box(8,top,69,50,beam);
  const view=new Pix(63,44);
  sky(view,36,night);
  view.rect(0,29,63,16,night?'#8394BE':'#FFF8E3');
  view.box(25,19,19,14,oak);
  view.poly([21,22,33,10,48,22],LINE);
  view.poly([22,21,33,11,47,21],snow);
  windowPane(view,30,23,9,7);
  for(const x of [5,16,54]) pine(view,x,35,23+x%7,true);
  for(let i=0;i<35;i++) view.set(hash(i,8)*63,hash(i,9)*42,snow);
  p.stamp(view,11,top+3);
  p.rect(10,top+15,65,2,beam);
  for(const x of [28,54]) p.rect(x,top+2,2,46,beam);
  p.box(5,h-7,75,6,oak);
}

function stove(p:Pix,x:number,h:number) {
  p.shadow(x,h+2,32,4);
  p.box(x-26,h-23,53,26,'#D17437');
  for(let j=0;j<4;j++) for(let i=0;i<5;i++) p.box(x-25+i*10,h-20+j*5,11,6,'#CD612C',beam);
  p.box(x-11,h-16,23,17,beam);
  p.rect(x-9,h-14,19,13,LINE);
  for(let i=-6;i<=6;i+=4) {
    p.poly([x+i-4,h-2,x+i,h-8-i%5,x+i+4,h-2], '#FF5A1D');
    p.disc(x+i,h-4,2,2,PAL.gold);
  }
  p.box(x-29,h-25,59,6,'#EBB379');
  p.disc(x,h-29,20,9,LINE);
  p.disc(x,h-30,19,8,'#474154');
  p.rect(x-23,h-33,47,3,LINE);
  p.disc(x,h-34,20,5,'#817383');
  p.disc(x,h-34,18,4,LINE);
  p.disc(x,h-33,15,3,'#FFC66D');
  for(const dx of [-8,2,8]) p.disc(x+dx,h-33,3,1,snow);
}

function harvest(p:Pix,x:number,top:number) {
  for(let i=0;i<3;i++) {
    const cx=x+i*14;
    p.rect(cx,top-3,1,16,LINE);
    for(let j=0;j<6;j++) {
      const xx=cx+(j%2?2:-2), y=top+7+j*4;
      p.disc(xx,y,3,5,LINE);
      const col=[PAL.gold,PAL.red,snow][i]!;
      p.disc(xx,y,2,4,col);
      p.rect(xx-1,y-2,1,5,shade(col,0.5));
      if(!i) p.rect(xx-2,y+1,5,1,'#E17F16');
      p.rect(xx-1,y-4,3,2,greens[1]!);
    }
  }
}

function interior(p:Pix,h:number,id:number,night:boolean) {
  p.rect(0,0,p.w,h,'#F1BC71');
  for(let y=2;y<h;y+=6) for(let x=y%12;x<p.w;x+=17) {
    p.rect(x,y,14,1,'#E6A763');
    p.rect(x+3,y+1,4,1,'#FFD28A');
  }
  for(let x=0;x<p.w;x+=10) p.box(x,h-21,11,21,id===3?'#478B7E':oak);
  for(const x of [0,79,196,244]) p.box(x,0,7,h,beam);
  p.box(0,16,p.w,6,beam);
  if(h>90) {
    p.box(11,27,63,5,beam);
    for(let x=15;x<69;x+=11) {
      p.box(x,21,9,8,hash(x,1)<0.5?PAL.red:greens[1]!);
      p.rect(x+1,22,7,2,straw);
    }
  }
  p.box(0,h-4,p.w,5,beam);
  kitchenWindow(p,h,night);
  p.box(205,h-55,35,56,beam);
  for(let x=208;x<237;x+=6) p.box(x,h-51,7,50,oak);
  p.box(207,h-52,31,9,beam);
  p.disc(232,h-15,2,2,straw);
  if(id===0||id===7) {
    harvest(p,91,23);
    stove(p,161,h);
    p.box(88,h-16,40,16,beam);
    for(let x=94;x<130;x+=11) {
      p.disc(x,h-20,5,6,LINE);
      p.disc(x,h-20,4,5,'#874331');
      p.rect(x-4,h-26,9,3,redCloth);
      p.rect(x-3,h-21,2,3,straw);
    }
    if(id===7) {
      stove(p,42,h+19);
      for(let x=84;x<197;x+=19) lantern(p,x,29,PAL.red);
    }
  } else if(id===1) {
    p.box(105,h-57,49,44,beam);
    p.box(108,h-54,43,38,snow);
    p.disc(138,h-46,5,5,PAL.red);
    for(let j=0;j<3;j++) p.poly([109,h-19,117+j*10,h-49+j*5,149,h-19],greens[2-j]!);
    p.box(93,h-18,76,20,beam);
    for(let i=0;i<4;i++) {
      p.box(95+18*i,h-16,18,15,oak);
      p.disc(104+18*i,h-10,1,1,straw);
    }
    p.box(172,h-51,21,34,beam);
    p.disc(182,h-41,8,8,snow);
    p.line(182,h-41,182,h-48,LINE);
    p.line(182,h-41,187,h-40,LINE);
    p.disc(182,h-23,3,3,straw);
    p.box(12,h+8,226,p.h-h-13,redCloth);
    for(let y=h+15;y<p.h-7;y+=14) for(let x=20;x<237;x+=14) {
      p.disc(x,y,5,3,'#A52736');
      p.disc(x,y,3,2,straw);
      p.set(x,y,redCloth);
    }
  } else {
    p.box(89,h-55,102,38,beam);
    p.box(91,h-53,98,34,'#215650');
    for(let x=100;x<187;x+=20) {
      p.disc(x,h-36,7,6,snow);
      p.disc(x,h-36,6,5,'#215650');
      p.line(x-4,h-32,x+3,h-40,straw);
    }
    for(let x=94;x<190;x+=6) p.box(x,h-15,6,15,'#DBCCAE');
    for(let x=0;x<p.w;x+=13) p.poly([x,20,x+13,20,x+6,32], [PAL.red,straw,'#4EA395'][x%3]!);
    p.rect(0,h,p.w,p.h,'#A2B3A1');
    for(let i=0;i<1300;i++) p.rect(hash(i,5)*p.w,h+hash(i,6)*(p.h-h),2,1,i%2?'#698B82':'#E1D8B7');
  }
  if(night) {
    p.darken(0,0,p.w,22,0.35);
    p.darken(0,h+1,p.w,p.h,0.24);
  }
}

const redCloth='#D83B23';

function courtyard(p:Pix,h:number,night:boolean) {
  p.rect(0,0,p.w,h,night?'#564359':'#E7A064');
  for(let y=h;y>0;y-=35) {
    for(let x=2;x<p.w;x+=41) {
      windowPane(p,x+5,y-31,26,22);
      if((x+y)%2) {
        p.line(x,y-24,x+37,y-21,LINE);
        for(let i=0;i<3;i++) {
          const left=x+4+i*11,top=y-24+i;
          p.box(left,top,9,10,[redCloth,snow,'#5086AD'][i]!);
          p.rect(left+2,top,4,2,LINE);
        }
      } else {
        for(const dx of [12,26]) crop(p,x+dx,y-4,false);
      }
      for(let j=0;j<8;j++) p.rect(x+j*5,y-11,1,10,LINE);
      p.box(x-1,y-12,40,4,'#498684');
    }
    p.box(0,y-5,p.w,5,'#8D5951');
  }
  p.box(100,h-36,49,37,beam);
  for(const x of [103,125]) p.box(x,h-33,21,32,oak);
  p.box(96,h-39,57,7,'#A72D29');
  for(const x of [13,232]) pine(p,x,h+16,51,true);
}

function stadium(p:Pix,h:number,night:boolean) {
  p.rect(0,0,p.w,h,night?'#292445':'#3D6075');
  for(let y=h-44-13*Math.max(0,Math.floor((h-63)/13));y<h;y+=13) {
    p.box(0,y-2,p.w,12,'#346772');
    for(let x=4;x<p.w;x+=9) {
      const shirt=[redCloth,straw,'#73C3BF',snow,'#9C6288'][Math.floor(hash(x,y)*5)]!;
      p.disc(x,y+3,4,5,LINE);
      p.disc(x,y+5,3,3,shirt);
      p.rect(x-2,y,5,4,'#FFBE81');
      p.set(x-1,y+1,LINE);
      p.set(x+1,y+1,LINE);
      if(hash(y,x)>0.5) p.rect(x+3,y-1,1,6,shirt);
    }
    p.box(0,y+7,p.w,5,'#7D5771');
  }
  p.box(74,19,102,15,redCloth);
  for(const x of [12,205]) {
    p.box(x,19,32,7,'#467891');
    for(let i=0;i<5;i++) p.rect(x+2+6*i,21,4,3,snow);
  }
  p.rect(0,h,p.w,3,snow);
  for(const x of [12,236]) p.rect(x,h,2,p.h,snow);
  p.rect(0,h+18,p.w,2,snow);
  p.rect(124,h,2,p.h,snow);
  for(let i=0;i<360;i++) p.rect(124+Math.sin(i)*40,h+18+Math.cos(i)*18,2,2,snow);
}

function festival(p:Pix,h:number,lanternFair:boolean) {
  sky(p,h,true);
  for(let j=1;j>=0;j--) for(let x=-4;x<p.w;x+=27) {
    const y=h-15-j*19+hash(x,j)*5;
    p.box(x,y,27,h-y,j?'#A3413D':'#573553');
    p.poly([x-3,y,x+13,y-13,x+30,y],LINE);
    p.poly([x-2,y-2,x+13,y-12,x+28,y-2],j?'#A73132':'#49335D');
    p.rect(x,y,27,2,straw);
    for(let k=0;k<3;k++) windowPane(p,x+2+k*8,y+3,7,9);
  }
  for(let x=0;x<p.w;x++) {
    const y=21+Math.sin(x/40)*5+7;
    p.set(x,y,LINE);
    if(x%18===9) {
      p.rect(x,y,1,5,straw);
      p.disc(x,y+6,4,5,LINE);
      p.disc(x,y+6,3,4,redCloth);
      p.rect(x-1,y+3,2,6,straw);
    }
  }
  if(lanternFair) {
    for(const x of [25,221]) {
      p.box(x-2,h-45,5,55,beam);
      for(let i=0;i<3;i++) lantern(p,x,h-44+i*19,i===1?'#EC8098':redCloth);
    }
    p.box(43,h-21,164,22,beam);
    for(let x=48;x<206;x+=17) lantern(p,x,h-23,'#F46B27');
  }
}

export function scene(p:Pix,id:number,h:number,top:number,night:boolean,cloth:string) {
  woodFloor(p,h);
  if(id===2||id===6||id===8) {
    for(let y=h;y<p.h;y+=12) for(let x=-y%24;x<p.w;x+=25) {
      p.box(x,y,26,13,night?'#876376':'#BF9271',night?'#563D56':beam);
      p.rect(x+2,y+3,6,1,night?'#A77E88':'#EFB981');
    }
  }
  switch(id) {
    case 2: courtyard(p,h,night); break;
    case 4: meadow(p,h,night); break;
    case 5: stadium(p,h,night); break;
    case 6: case 8: festival(p,h,id===8); break;
    default: interior(p,h,id,night);
  }
  if (id === 4) {
    p.poly([8, top-7, 18, top-7, 18, p.h, 0, p.h], night ? '#955953' : '#DEA458');
    for (let y=top; y<p.h; y+=8) p.rect(7, y, 4, 1, oak);
  }
  // 桌腿、桌沿和织锦桌布
  const end=p.h-17;
  p.shadow(121,end+7,101,8);
  for(const x of [33,196]) p.box(x,end,11,14,beam);
  p.box(21,end-1,199,10,beam);
  p.poly([31,top,207,top,222,end+2,19,end+2],LINE);
  p.poly([32,top+1,206,top+1,220,end,21,end],oak);
  p.poly([35,top+2,203,top+2,216,end,24,end],cloth);
  const thread = cloth === '#4F778D' ? snow : straw;
  for (let y = top+5; y < end; y+=6) {
    const left = 37 - Math.round((y-top)*10/(end-top));
    for (const x of [left,239-left]) {
      p.rect(x-1, y, 3, 1, thread);
      p.rect(x, y-1, 1, 3, thread);
    }
  }
  p.rect(24,end,192,6,shade(cloth,-0.2));
  for(let x=26;x<=213;x+=6) {
    p.set(x,end+1,straw);
    p.rect(x+1,end+2,3,1,straw);
    p.rect(x+2,end+3,1,cloth === '#D9A13B' ? 5 : 2,thread);
  }
  p.rect(24,end+5,192,1,straw);
  p.rect(0,0,p.w,1,LINE);
  p.rect(0,p.h-1,p.w,1,LINE);
}

/** 竹篾交错编织，边缘另加一圈包边。 */
export function bamboo(p:Pix) {
  const cx=(p.w-1)/2,cy=(p.h-1)/2;
  p.disc(cx,cy,cx,cy,LINE);
  p.disc(cx,cy,cx-1,cy-1,'#B5662B');
  p.disc(cx,cy-0.5,cx-2,cy-1.5,'#FFDB79');
  for(let y=2;y<p.h-2;y++) for(let x=2;x<p.w-2;x++) {
    if(((x-cx)/(cx-3))**2+((y-cy)/(cy-2))**2<=1) {
      const over=(Math.floor(x/4)+Math.floor(y/2))%2;
      p.set(x,y,x%4===0?'#C07A34':over?'#FFCF6A':'#ECA549');
    }
  }
}
