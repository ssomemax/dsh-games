// 产出网页版与微信版。用法：
//   node scripts/build.mjs          写入 game.js 内嵌段、dist/index.html、wx-minigame/js/core-game.js
//   node scripts/build.mjs --check  只核对产物是否与源码一致，不写文件
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const defaultRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// play/ 里的模块按依赖顺序内嵌为全局变量
export const PLAY_MODULES = [
  { name: 'SteakPace', file: 'play/pace.js' },
  { name: 'SteakFirstOrder', file: 'play/first_order.js' },
  { name: 'SteakLossReason', file: 'play/loss_reason.js' },
  { name: 'SteakModel', file: 'play/steak_model.js' }
];

const lf = (s) => s.replace(/\r\n/g, '\n');

function replaceSection(src, tag, payload) {
  const start = `/* __EMBED_${tag}_START__ */`;
  const end = `/* __EMBED_${tag}_END__ */`;
  const s = src.indexOf(start);
  const e = src.indexOf(end);
  if (s === -1 || e < s) throw new Error(`game.js 缺少内嵌标记 ${start} .. ${end}`);
  return src.slice(0, s + start.length) + '\n' + payload + '\n  ' + src.slice(e);
}

const asModule = (name, src) =>
  `  var ${name} = (function () {\n    var module = { exports: {} };\n${src.trim()}\n    return module.exports;\n  })();`;

export function buildAll(root = defaultRoot) {
  const read = (p) => lf(fs.readFileSync(path.join(root, p), 'utf8'));
  const kb = JSON.stringify(JSON.parse(read('data/steak_culinary_knowledge_base.json')));
  const bgm = fs.readFileSync(path.join(root, 'assets/bgm_bistro_loop.mp3')).toString('base64');

  let game = read('game.js');
  game = replaceSection(game, 'KB', `  var EMBEDDED_KB = ${kb};`);
  game = replaceSection(game, 'PHYSICS', asModule('SteakSIPhysics', read('physics/si_engine.js')));
  game = replaceSection(game, 'PLAY', PLAY_MODULES.map((m) => asModule(m.name, read(m.file))).join('\n'));
  // 音乐只进网页版：微信版直接播放包内 mp3，再内嵌一份会白占约 704 KB
  game = replaceSection(game, 'BGM', "  var EMBEDDED_BGM_DATA_URL = '';");
  const webGame = replaceSection(game, 'BGM', `  var EMBEDDED_BGM_DATA_URL = 'data:audio/mpeg;base64,${bgm}';`);

  return {
    'game.js': game,
    'dist/index.html': read('scripts/web_shell.html').replace('/*__GAME_JS__*/', () => webGame.trim()),
    'wx-minigame/js/core-game.js': read('scripts/wx_bridge.js') + game.trim() + '\n'
  };
}

export function staleOutputs(root = defaultRoot) {
  const out = buildAll(root);
  return Object.keys(out).filter((p) => lf(fs.readFileSync(path.join(root, p), 'utf8')) !== out[p]);
}

function main(argv) {
  if (argv.includes('--check')) {
    const stale = staleOutputs();
    if (stale.length) {
      console.error(`产物与源码不一致：${stale.join('、')}。请运行 node scripts/build.mjs`);
      process.exit(1);
    }
    console.log('产物与源码一致');
    return;
  }
  const crlf = fs.readFileSync(path.join(defaultRoot, 'game.js'), 'utf8').includes('\r\n');
  for (const [p, text] of Object.entries(buildAll())) {
    fs.writeFileSync(path.join(defaultRoot, p), crlf ? text.replace(/\n/g, '\r\n') : text);
    console.log(`${p}  ${(Buffer.byteLength(text) / 1024).toFixed(0)} KB`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
