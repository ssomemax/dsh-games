import type { GoodsIconKind } from '../config/goods.ts';
import { PAL, text, type Ctx } from './draw.ts';
import { drawSpriteMid, LINE, shade, sprite, type Pix } from './pixel.ts';

const red='#E83726', gold='#FFBC2F', sun='#FFF591', milk='#FFF5DA', blue='#56A7BB';

export function lantern(p:Pix,x:number,y:number,color:string):void {
  p.rect(x-1,y+6,3,5,gold);
  p.rect(x,y+7,1,4,red);
  p.box(x-4,y-7,9,4,gold);
  p.disc(x,y,8,6,LINE);
  p.disc(x,y,7,5,shade(color,-0.35));
  p.disc(x-1,y-1,6,4,color);
  p.disc(x,y,4,5,shade(color,-0.2));
  p.disc(x,y-1,3,4,shade(color,0.25));
  p.rect(x-5,y-3,2,3,sun);
  p.box(x-4,y+5,9,3,gold);
}

function paint(p:Pix,kind:GoodsIconKind) {
  switch(kind) {
    case 'lantern': lantern(p,10,8,red); break;
    case 'bamboo_mat':
    case 'gong':
      p.disc(10,10,9,8,'#AF5423');
      p.disc(10,9,9,8,gold);
      p.disc(10,9,7,6,'#D88729');
      if(kind==='gong') {
        p.disc(10,9,4,4,gold);
        p.disc(9,8,2,2,sun);
        p.line(12,12,18,18,LINE,2);
        p.disc(12,12,2,2,red);
      } else for(let i=4;i<16;i+=2) {
        const d=Math.abs(i-10)>>1;
        p.rect(4+d,i,13-2*d,1,sun);
        p.set(i,9,LINE);
      }
      break;
    case 'garlic_jar':
    case 'peanut_candy':
    case 'tea_tin': {
      const tea=kind==='tea_tin';
      p.box(3,4,15,15,tea?PAL.leaf:'#A9DBD3');
      p.box(4,1,13,5,tea?gold:red);
      if(tea) p.box(6,7,9,9,gold);
      else for(let j=0;j<3;j++) for(let i=0;i<3;i++) {
        const x=6+4*i+j%2,y=8+j*4;
        p.disc(x,y,2,2,kind==='garlic_jar'?'#69AC42':'#D68027');
        p.rect(x-1,y-1,2,1,sun);
      }
      p.rect(4,7,1,8,milk);
      break;
    }
    case 'thermos':
      p.box(11,6,8,10,blue);
      p.box(6,1,7,5,gold);
      p.box(3,5,13,15,red);
      p.rect(5,7,2,10,'#FF9872');
      p.disc(10,12,3,3,milk);
      p.disc(10,12,1,1,red);
      break;
    case 'apron':
      p.box(6,1,9,9,milk);
      p.poly([6,5,15,5,19,19,2,19],red);
      p.rect(1,10,19,2,gold);
      for(const x of [6,10,14]) p.disc(x,14+x%3,1,1,milk);
      break;
    case 'folding_stool':
      for(const x of [2,5]) {
        p.line(x,7,x+11,17,blue,2);
        p.line(x+11,7,x,17,LINE,2);
      }
      p.box(1,4,19,6,red);
      break;
    case 'maltose':
      for(const x of [5,9,13,16]) {
        p.disc(x,11,3,6,'#DC8536');
        p.disc(x-1,10,2,6,'#FFDC84');
        p.rect(x-2,7,1,5,milk);
      }
      p.rect(9,2,3,4,gold);
      break;
    case 'banner':
    case 'couplet':
      for(const x of [2,14]) p.box(x,2,5,17,kind==='banner'?gold:red);
      p.box(1,3,19,kind==='banner'?10:5,red);
      if(kind==='couplet') for(const x of [4,16]) for(let y=9;y<18;y+=3) p.rect(x-1,y,2,2,sun);
      break;
    case 'red_envelope':
      p.box(4,1,13,19,red);
      p.poly([4,3,17,3,10,9],gold);
      p.disc(10,11,4,4,sun);
      break;
    case 'cold_box':
    case 'pastry_box':
      p.box(2,6,17,12,kind==='cold_box'?blue:gold);
      p.box(1,4,19,6,kind==='cold_box'?milk:red);
      if(kind==='cold_box') p.rect(8,9,5,3,LINE);
      else {
        p.rect(9,5,3,13,red);
        for(const x of [7,13]) p.disc(x,4,3,2,red);
      }
      break;
    case 'firecracker_dummy':
      p.rect(10,1,1,18,gold);
      for(let i=0;i<5;i++) {
        const x=i%2?11:4;
        p.box(x,1+i*3,6,7,red);
        p.rect(x+1,5+i*3,4,1,gold);
      }
      break;
    case 'sweep_broom':
      p.line(7,13,16,1,'#BA682B',3);
      p.poly([1,13,7,9,12,13,9,20,1,17],gold);
      p.line(5,9,11,13,red,2);
      p.line(3,15,6,12,sun);
      break;
    case 'family_badge':
      p.poly([5,9,16,9,18,20,10,16,3,20],red);
      p.disc(10,8,8,7,gold);
      p.disc(10,8,6,5,red);
      p.disc(10,8,5,3,milk);
      p.rect(8,5,4,1,gold);
      break;
    case 'calendar':
      p.box(3,2,15,17,milk);
      p.rect(4,3,13,4,red);
      for(const x of [6,13]) p.rect(x,1,2,4,LINE);
      break;
    case 'paper_cut':
      p.poly([10,1,20,10,10,20,1,10],red);
      for(const x of [6,14]) for(const y of [6,14]) p.disc(x,y,1,1,milk);
      break;
    case 'newyear_print':
      p.box(2,1,17,19,milk);
      p.disc(9,10,5,4,red);
      p.poly([12,10,17,6,17,15],gold);
      p.set(6,9,LINE);
      p.rect(5,16,10,1,blue);
      break;
    case 'kitchen_god':
      p.box(2,1,17,19,red);
      p.disc(10,10,6,5,'#FFCB80');
      p.rect(4,5,13,3,LINE);
      p.rect(9,4,3,3,gold);
      for(const x of [8,12]) p.set(x,10,LINE);
      p.poly([6,12,15,12,10,18],LINE);
      break;
  }
  p.outline();
}

const seals: Partial<Record<GoodsIconKind,string>> = {
  banner:'守望', calendar:'廿九', tea_tin:'茶', red_envelope:'福', paper_cut:'春',
};
export function drawGoodsIcon(c:Ctx,kind:GoodsIconKind,x:number,y:number,scale=1):void {
  drawSpriteMid(c,sprite('goods'+kind,21,21,p=>paint(p,kind)),x,y,2.7*scale);
  const seal=seals[kind];
  if(seal) text(c,seal,x,y+(kind==='banner'?-6:3)*scale,{
    size:15*scale,align:'center',color:kind==='banner'||kind==='paper_cut'?sun:PAL.redDark,
  });
}
