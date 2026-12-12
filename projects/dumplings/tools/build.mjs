/** 构建：dist/wechat 可直接导入微信开发者工具，dist/web 用于浏览器试玩。--serve 启动本地预览。 */
import { cp, mkdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import * as esbuild from 'esbuild';

const root = path.resolve(import.meta.dirname, '..');
const at = (...p) => path.join(root, ...p);
const PACKAGE_LIMIT = 4 * 1024 * 1024;
const common = { bundle: true, format: 'iife', target: 'es2018', charset: 'utf8', logLevel: 'warning' };
const web = { ...common, entryPoints: [at('src/main-web.ts')], outfile: at('dist/web/game.js') };

await mkdir(at('dist/web'), { recursive: true });
await cp(at('web'), at('dist/web'), { recursive: true });

if (process.argv.includes('--serve')) {
  const ctx = await esbuild.context(web);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: at('dist/web'), host: '127.0.0.1', port: 5192 });
  console.log(`试玩：http://127.0.0.1:${port}`);
} else {
  await rm(at('dist/wechat'), { recursive: true, force: true });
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
