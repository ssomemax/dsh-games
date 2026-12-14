import { text, textWidth, type Ctx } from './draw.ts';
import { drawSprite, sprite } from './pixel.ts';

// 五列七行位图，最下一行留给逗号和压边。
export const GLYPHS: Record<string, number[]> = {
  0:[14,27,27,27,27,27,14], 1:[4,12,28,12,12,12,30],
  2:[14,27,3,6,12,24,31], 3:[30,3,3,14,3,3,30],
  4:[6,14,26,26,31,6,6], 5:[31,24,24,30,3,27,14],
  6:[14,24,24,30,27,27,14], 7:[31,27,3,6,12,12,12],
  8:[14,27,27,14,27,27,14], 9:[14,27,27,15,3,3,14],
  ',':[0,0,0,0,0,3,3,2], ':':[0,3,3,0,3,3,0],
};

export function countdown(c: Ctx, title: string, cx: number, y: number, color: string, size = 36): void {
  const runs = title.match(/[0-9,:]|[^0-9,:]+/g) ?? [];
  const widths = runs.map(s => GLYPHS[s] ? (s === ',' || s === ':' ? 3 : 6) * 6 : textWidth(c,s,size));
  let x = cx - widths.reduce((a,b)=>a+b,0)/2;
  runs.forEach((s,i) => {
    const rows = GLYPHS[s];
    if (!rows) text(c,s,x,y,{ size,color });
    else {
      const w = widths[i]! / 6 - 1;
      const glyph = sprite('glyph'+s+color,w,8,p => {
        rows.forEach((bits,j) => {
          for (let k=0;k<w;k++) if (bits & (1 << (w-k-1))) {
            p.set(k,j+1,'#ECAE65');
            p.set(k,j,color);
          }
        });
      });
      drawSprite(c,glyph,x,y-21,6);
    }
    x += widths[i]!;
  });
}
