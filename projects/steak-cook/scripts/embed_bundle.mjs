import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const kbPath = path.join(root, 'data', 'steak_culinary_knowledge_base.json');
const siPath = path.join(root, 'physics', 'si_engine.js');
const bgmPath = path.join(root, 'assets', 'bgm_bistro_loop.mp3');
const gamePath = path.join(root, 'game.js');

const kbRaw = JSON.parse(fs.readFileSync(kbPath, 'utf8'));
const kbMin = JSON.stringify(kbRaw);
const siSrc = fs.readFileSync(siPath, 'utf8').trim();
const bgmBuf = fs.existsSync(bgmPath) ? fs.readFileSync(bgmPath) : null;
let gameSrc = fs.readFileSync(gamePath, 'utf8');

function replaceSection(src, startTag, endTag, payload) {
  const sIdx = src.indexOf(startTag);
  const eIdx = src.indexOf(endTag);
  if (sIdx === -1 || eIdx === -1 || eIdx < sIdx) {
    throw new Error(`Missing embed markers ${startTag} .. ${endTag}`);
  }
  return src.slice(0, sIdx + startTag.length) + '\n' + payload + '\n  ' + src.slice(eIdx);
}

gameSrc = replaceSection(
  gameSrc,
  '/* __EMBED_KB_START__ */',
  '/* __EMBED_KB_END__ */',
  '  var EMBEDDED_KB = ' + kbMin + ';'
);

gameSrc = replaceSection(
  gameSrc,
  '/* __EMBED_PHYSICS_START__ */',
  '/* __EMBED_PHYSICS_END__ */',
  '  var SteakSIPhysics = (function () {\n    var module = { exports: {} };\n' +
    siSrc +
    '\n    return module.exports;\n  })();'
);

if (bgmBuf && gameSrc.indexOf('/* __EMBED_BGM_START__ */') !== -1) {
  const b64 = bgmBuf.toString('base64');
  gameSrc = replaceSection(
    gameSrc,
    '/* __EMBED_BGM_START__ */',
    '/* __EMBED_BGM_END__ */',
    "  var EMBEDDED_BGM_DATA_URL = 'data:audio/mpeg;base64," + b64 + "';"
  );
}

fs.writeFileSync(gamePath, gameSrc, 'utf8');
console.log(`Embedded KB (${kbMin.length} bytes) + SI physics (${siSrc.length} bytes)${bgmBuf ? ` + BGM (${bgmBuf.length} bytes MP3)` : ''} into game.js (${gameSrc.length} bytes)`);
