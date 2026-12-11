/** 大数显示：一万以内原样，之后用万 / 亿，再往上用科学计数。 */
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '∞';
  const v = Math.floor(n);
  if (v < 1e4) return String(v);
  if (v < 1e8) return trim(v / 1e4) + '万';
  if (v < 1e12) return trim(v / 1e8) + '亿';
  let exp = Math.floor(Math.log10(v));
  let mantissa = Math.floor((v / 10 ** exp) * 100) / 100;
  if (mantissa >= 10) { mantissa /= 10; exp += 1; }
  return `${mantissa.toFixed(2)}e${exp}`;
}

/** 保留三位有效数字，只舍不入，避免显示的钱比实际多。 */
function trim(x: number): string {
  const digits = x >= 100 ? 0 : x >= 10 ? 1 : 2;
  const p = 10 ** digits;
  return String(Math.floor(x * p + 1e-9) / p);
}

export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds / 60));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} 分钟`;
  return m === 0 ? `${h} 小时` : `${h} 小时 ${m} 分钟`;
}
