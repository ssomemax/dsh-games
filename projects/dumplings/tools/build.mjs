/** 构建：dist/wechat 可直接导入微信开发者工具，dist/web 用于浏览器试玩。--serve 启动本地预览。 */
import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import * as esbuild from 'esbuild';

const root = path.resolve(import.meta.dirname, '..');
const at = (...p) => path.join(root, ...p);
const PACKAGE_LIMIT = 4 * 1024 * 1024;
/** 只清空内容、保留文件夹：开发者工具打开着项目时会占住文件夹，删不掉。 */
const emptyDir = async (dir) => {
  await mkdir(dir, { recursive: true });
  for (const f of await readdir(dir)) await rm(path.join(dir, f), { recursive: true, force: true });
};
const common = { bundle: true, format: 'iife', target: 'es2018', charset: 'utf8', logLevel: 'warning' };
const web = { ...common, entryPoints: [at('src/main-web.ts')], outfile: at('dist/web/game.js') };

if (process.argv.includes('--shots')) {
  // 备案截图包：只在本机预览，不上传、不提审
  const out = at('dist/wechat-shots');
  await emptyDir(out);
  for (const f of ['game.json', 'project.config.json']) await cp(at('wechat', f), path.join(out, f));
  await esbuild.build({ ...common, minify: true, entryPoints: [at('tools/wx-shots.ts')], outfile: path.join(out, 'game.js') });
  await esbuild.build({ ...common, entryPoints: [at('tools/web-shots.ts')], outfile: at('dist/web/shots.js') });
  await writeFile(at('dist/web/shots.html'), (await readFile(at('web/index.html'), 'utf8')).replace('game.js', 'shots.js'));
  console.log(`截图包：${out}`);
  process.exit(0);
}

if (process.argv.includes('--share')) {
  // 给朋友玩的网页版：单个 HTML，放到任意静态网址即可
  const out = at('dist/share');
  await emptyDir(out);
  const { outputFiles } = await esbuild.build({ ...common, minify: true, write: false, entryPoints: [at('src/main-share.ts')] });
  const js = outputFiles[0].text.replaceAll('</script', '<\\/script');
  const html = (await readFile(at('web/index.html'), 'utf8')).replace('<script src="game.js"></script>', () => `<script>${js}</script>`);
  if (!html.includes(js)) throw new Error('网页模板里没找到 game.js，脚本没放进去');
  await writeFile(path.join(out, 'index.html'), html);
  console.log(`朋友试玩版：${path.join(out, 'index.html')}`);
  process.exit(0);
}

await mkdir(at('dist/web'), { recursive: true });
await cp(at('web'), at('dist/web'), { recursive: true });

if (process.argv.includes('--serve')) {
  const ctx = await esbuild.context(web);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: at('dist/web'), host: '127.0.0.1', port: 5192 });
  console.log(`试玩：http://127.0.0.1:${port}`);
} else {
  await emptyDir(at('dist/wechat'));
  await cp(at('wechat'), at('dist/wechat'), {
    recursive: true,
    filter: (src) => {
      const base = path.basename(src);
      return base !== 'project.private.config.json' && base !== 'game.js';
    },
  });
  await Promise.all([
    esbuild.build({ ...web, minify: true }),
    esbuild.build({ ...common, minify: true, entryPoints: [at('src/main-wx.ts')], outfile: at('dist/wechat/game.js') }),
  ]);
  const { size } = await stat(at('dist/wechat/game.js'));
  if (size > PACKAGE_LIMIT) throw new Error(`微信首包 ${size} 字节，超过 4MB`);
  console.log(`微信包 game.js ${(size / 1024).toFixed(1)} KB`);
}
