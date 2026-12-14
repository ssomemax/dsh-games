/** 备案截图包入口：双指点屏切到下一个画面，单指照常游玩。不读写正式存档。 */
import { App } from '../src/app.ts';
import type { Wx } from '../src/platform/wx-types.ts';
import { createWxPlatform } from '../src/platform/wx.ts';
import { SHOT_DAY, applyShot } from './shots.ts';

declare const wx: Wx;

const bootAt = Date.now();
const fakeStart = Date.parse(`${SHOT_DAY}:00+08:00`);
const app = new App({
  ...createWxPlatform(wx),
  now: () => fakeStart + Date.now() - bootAt,
  readSave: () => null,
  writeSave: () => {},
  report: () => {},
});
app.start();

let index = 0;
applyShot(app, index);
let lastSwitch = 0;
(wx.onTouchStart as unknown as (cb: (e: { touches: unknown[] }) => void) => void)((e) => {
  if (e.touches.length !== 2 || Date.now() - lastSwitch < 500) return;
  lastSwitch = Date.now();
  applyShot(app, ++index);
});
