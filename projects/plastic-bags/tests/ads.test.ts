import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Wx } from '../src/platform/wx-types.ts';
import { createWxPlatform } from '../src/platform/wx.ts';

function setup(showResults: boolean[], loadOk: boolean) {
  let close: (r?: { isEnded?: boolean }) => void = () => {};
  let created = 0;
  let closeHandlers = 0;
  let loads = 0;
  const wx = {
    createCanvas: () => ({ width: 0, height: 0, getContext: () => ({}) }),
    getSystemInfoSync: () => ({ windowWidth: 375, windowHeight: 667, pixelRatio: 2 }),
    createRewardedVideoAd: () => {
      created++;
      return {
        show: () => (showResults.shift() ? Promise.resolve() : Promise.reject(new Error('未加载'))),
        load: () => {
          loads++;
          return loadOk ? Promise.resolve() : Promise.reject(new Error('无填充'));
        },
        onClose: (f: typeof close) => {
          closeHandlers++;
          close = f;
        },
        onError: () => {},
      };
    },
  } as unknown as Wx;
  const platform = createWxPlatform(wx);
  let shown = 0;
  return {
    play: () =>
      platform.showRewarded('adunit-test', () => {
        shown++;
      }),
    close: (r?: { isEnded?: boolean }) => close(r),
    stats: () => ({ created, closeHandlers, loads, shown }),
  };
}

const tick = (): Promise<void> => new Promise((r) => setTimeout(r, 5));

test('激励视频：看完给奖励，中途关闭不给，重复播放不重复注册回调', async () => {
  const ad = setup([true, true, true], true);
  for (const [res, want] of [
    [{ isEnded: true }, 'done'],
    [{ isEnded: false }, 'skipped'],
    [undefined, 'done'],
  ] as const) {
    const p = ad.play();
    await tick();
    ad.close(res);
    assert.equal(await p, want);
  }
  assert.deepEqual(ad.stats(), { created: 1, closeHandlers: 1, loads: 0, shown: 3 });
});

test('激励视频：首次展示失败会重新拉取一次', async () => {
  const ad = setup([false, true], true);
  const p = ad.play();
  await tick();
  ad.close({ isEnded: true });
  assert.equal(await p, 'done');
  assert.equal(ad.stats().loads, 1);
});

test('激励视频：拉取失败返回 failed，不算展示', async () => {
  const ad = setup([false], false);
  assert.equal(await ad.play(), 'failed');
  assert.equal(ad.stats().shown, 0);
});
