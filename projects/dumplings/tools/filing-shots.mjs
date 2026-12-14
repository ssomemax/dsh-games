/** 在浏览器里预览备案画面（提交要用微信截图，见 wx-shots.ts）：先 npm run dev，再 node tools/filing-shots.mjs [输出目录]。统一 1125×2436 PNG。 */
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { SHOT_DAY, SHOTS } from './shots.ts';

const out = path.resolve(process.argv[2] ?? 'release/filing-shots');
const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9333;
const SITE = 'http://127.0.0.1:5192';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(path.join(tmpdir(), 'shots-'))}`, '--no-first-run', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
try {
  let page;
  for (let i = 0; i < 40 && !page; i++) {
    await sleep(250);
    page = await fetch(`http://127.0.0.1:${PORT}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => null);
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const wait = new Map();
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)?.(m); wait.delete(m.id); } });
  const send = (method, params = {}) => new Promise((res, rej) => {
    const n = ++id;
    wait.set(n, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const run = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  await send('Page.enable');
  // 每张都从空存档开始，避免上一张的进度串进来
  await send('Page.addScriptToEvaluateOnNewDocument', { source: "if (location.protocol === 'http:') localStorage.clear();" });
  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 3, mobile: true });

  for (const [i, { name, tap }] of SHOTS.entries()) {
    await send('Page.navigate', { url: 'about:blank' });
    await sleep(150);
    await send('Page.navigate', { url: `${SITE}/shots.html?date=${SHOT_DAY}` });
    await sleep(1200);
    await run(`applyShot(${i})`);
    await sleep(700);
    if (tap) {
      for (let n = 0; n < 14; n++) {
        for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: 187, y: 610, button: 'left', clickCount: 1 });
        await sleep(125);
      }
    } else await sleep(2500);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    const file = path.join(out, `${name}.png`);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, Buffer.from(data, 'base64'));
    console.log(name, await run('[Math.floor(dumplings.game.save.dumplingsMade), dumplings.modal && dumplings.modal.kind, dumplings.activeDrawer].join()'));
  }
  ws.close();
} finally {
  edge.kill();
}
