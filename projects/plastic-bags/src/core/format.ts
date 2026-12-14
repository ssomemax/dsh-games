/** 数值、倒计时与时长格式化（只舍不入，避免显示比实际多）。 */

export function formatExact(n: number): string {
  if (!Number.isFinite(n)) return '0';
  const v = Math.max(0, Math.floor(n));
  return v.toLocaleString('en-US');
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '∞';
  const v = Math.max(0, Math.floor(n));
  if (v < 1e4) return String(v);
  if (v < 1e8) return trim(v / 1e4) + '万';
  if (v < 1e12) return trim(v / 1e8) + '亿';
  let exp = Math.floor(Math.log10(v));
  let mantissa = Math.floor((v / 10 ** exp) * 100) / 100;
  if (mantissa >= 10) {
    mantissa /= 10;
    exp += 1;
  }
  return `${mantissa.toFixed(2)}e${exp}`;
}

function trim(x: number): string {
  const digits = x >= 100 ? 0 : x >= 10 ? 1 : 2;
  const p = 10 ** digits;
  return String(Math.floor(x * p + 1e-9) / p);
}

export function formatRate(bagsPerSec: number): string {
  if (bagsPerSec <= 0) return '0 个/秒';
  if (bagsPerSec < 0.2) {
    const perMin = Math.round(bagsPerSec * 60 * 10) / 10;
    return `${perMin} 个/分`;
  }
  if (bagsPerSec < 10) return `${(Math.floor(bagsPerSec * 10) / 10).toFixed(1)} 个/秒`;
  return `${formatNumber(bagsPerSec)} 个/秒`;
}

export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds / 60));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} 分钟`;
  return m === 0 ? `${h} 小时` : `${h} 小时 ${m} 分钟`;
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
