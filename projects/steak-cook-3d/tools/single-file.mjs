// 把构建结果合成一个可以直接双击打开的网页
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const dist = new URL('../dist/', import.meta.url);
let html = readFileSync(new URL('index.html', dist), 'utf8');
for (const f of readdirSync(new URL('assets/', dist))) {
  const body = readFileSync(new URL(`assets/${f}`, dist), 'utf8');
  if (f.endsWith('.css')) html = html.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${body}</style>`);
  if (f.endsWith('.js')) {
    html = html.replace(/<script type="module"[^>]*><\/script>/, '');
    html = html.replace('</body>', () => `<script type="module">${body.replaceAll('</script', '<\\/script')}</script>\n</body>`);
  }
}
if (/(src|href)="\.\/assets/.test(html)) throw new Error('还有外链资源没有合进单文件');
writeFileSync(new URL('steak-3d.html', dist), html);
console.log(`单文件已生成 dist/steak-3d.html，${Math.round(html.length / 1024)} KB`);
