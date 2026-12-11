// 从线上 2D 版原样取出物理引擎与知识库，样片不另写一份物理。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, '../steak-cook/dist/index.html'), 'utf8');

function between(startMark, endMark) {
  const a = html.indexOf(startMark);
  const b = html.indexOf(endMark);
  if (a < 0 || b < a) throw new Error(`2D 版里找不到标记 ${startMark} … ${endMark}，请检查 projects/steak-cook/dist/index.html 是否改过结构`);
  return html.slice(a + startMark.length, b);
}

const kbLine = html.split('\n').find((l) => l.trimStart().startsWith('var EMBEDDED_KB = '));
if (!kbLine) throw new Error('2D 版里找不到 EMBEDDED_KB');
const physics = between('/* __EMBED_PHYSICS_START__ */', '/* __EMBED_PHYSICS_END__ */');

mkdirSync(join(root, 'src/generated'), { recursive: true });
writeFileSync(
  join(root, 'src/generated/physics.js'),
  `// 自动生成，请勿手改：npm run extract\n${kbLine}\n${physics}\nexport const KB = EMBEDDED_KB;\nexport const SI = SteakSIPhysics;\n`,
);
console.log('已从 2D 版取出物理引擎与知识库');
