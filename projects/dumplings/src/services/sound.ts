/** 实时合成包饺子三步音效（擀皮/放馅/捏褶各多变体）、开锅咕嘟声与年味五声音阶反馈。 */
import type { Platform } from '../platform/types.ts';

export type SoundName =
  | 'roll'
  | 'fill'
  | 'pinch'
  | 'coin'
  | 'ingot'
  | 'mat_full'
  | 'tap'
  | 'buy'
  | 'deny'
  | 'goods'
  | 'venue_clear'
  | 'ending';

const MIN_GAP: Partial<Record<SoundName, number>> = {
  roll: 0.05,
  fill: 0.05,
  pinch: 0.06,
};

const ROLL_VARIANTS = [520, 590, 650, 710, 780];
const FILL_VARIANTS = [260, 295, 330, 365];
const PINCH_VARIANTS = [490, 550, 615, 680, 740];

export class Sound {
  enabled = true;
  private platform: Platform;
  private audio: AudioContext | null = null;
  private noise: AudioBuffer | null = null;
  private last = new Map<SoundName, number>();
  private variantIdx = 0;

  constructor(platform: Platform) {
    this.platform = platform;
  }

  unlock(): void {
    if (!this.audio) {
      this.audio = this.platform.createAudio();
      if (!this.audio) return;
      const { sampleRate } = this.audio;
      this.noise = this.audio.createBuffer(1, sampleRate, sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.audio.state !== 'running') void this.audio.resume();
  }

  play(name: SoundName, combo = 0): void {
    const a = this.audio;
    if (!this.enabled || !a || a.state !== 'running') return;
    const t = a.currentTime;
    if (t - (this.last.get(name) ?? -1) < (MIN_GAP[name] ?? 0)) return;
    this.last.set(name, t);

    const semitone = 2 ** (Math.min(12, combo) / 24);
    const v = this.variantIdx++;

    switch (name) {
      case 'roll': {
        // 擀面杖咕噜一滚：木质中低频摩擦 + 轻滑
        const f = ROLL_VARIANTS[v % ROLL_VARIANTS.length]!;
        this.rustle(t, 0.075, f * semitone, 1.4, 0.14);
        this.tone(t, 165 * semitone, 210 * semitone, 0.06, 0.07, 'sine');
        break;
      }
      case 'fill': {
        // 勺子“嗒”放一勺馅
        const f = FILL_VARIANTS[v % FILL_VARIANTS.length]!;
        this.tone(t, f * semitone, f * 0.68 * semitone, 0.055, 0.1, 'triangle');
        break;
      }
      case 'pinch': {
        // 两手“啪”地一合捏褶 + 轻落盖帘“噗”
        const f = PINCH_VARIANTS[v % PINCH_VARIANTS.length]!;
        this.rustle(t, 0.045, 2200 * semitone, 2.0, 0.1);
        this.tone(t + 0.012, f * semitone, f * 1.38 * semitone, 0.075, 0.09, 'triangle');
        break;
      }
      case 'coin':
        // 福字铜钱饺：清脆双铜铃
        [880, 1175, 1318, 1760].forEach((f, i) =>
          this.tone(t + i * 0.04, f, f, 0.22, 0.09, 'sine'),
        );
        break;
      case 'ingot':
        // 元宝饺：五声升调和弦
        [523, 659, 784, 1047].forEach((f, i) =>
          this.tone(t + i * 0.045, f, f, 0.18, 0.08, 'triangle'),
        );
        break;
      case 'mat_full':
        // 端进冻库/开锅咕嘟声
        this.tone(t, 180, 120, 0.1, 0.14, 'sine');
        this.tone(t + 0.08, 320, 520, 0.12, 0.1, 'sine');
        this.tone(t + 0.16, 440, 660, 0.14, 0.08, 'triangle');
        break;
      case 'tap':
        this.tone(t, 480, 360, 0.05, 0.08, 'triangle');
        break;
      case 'buy':
        [523, 659, 784].forEach((f, i) => this.tone(t + i * 0.05, f, f, 0.12, 0.08, 'triangle'));
        break;
      case 'deny':
        this.tone(t, 210, 150, 0.12, 0.09, 'triangle');
        break;
      case 'goods':
        [523, 659, 784, 1047].forEach((f, i) =>
          this.tone(t + i * 0.075, f, f, 0.22, 0.09, 'sine'),
        );
        break;
      case 'venue_clear':
        [392, 523, 587, 784, 1047].forEach((f, i) =>
          this.tone(t + i * 0.09, f, f, 0.32, 0.09, 'triangle'),
        );
        break;
      case 'ending':
        // 民乐五声音阶温暖尾奏（宫商角徵羽）
        [392, 440, 523, 587, 659, 784, 1047].forEach((f, i) =>
          this.tone(t + i * 0.13, f, f, 0.48, 0.085, 'sine'),
        );
        break;
    }
  }

  private envelope(t: number, length: number, volume: number): GainNode {
    const gain = this.audio!.createGain();
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + length);
    gain.connect(this.audio!.destination);
    return gain;
  }

  private tone(
    t: number,
    from: number,
    to: number,
    length: number,
    volume: number,
    type: OscillatorType,
  ): void {
    const osc = this.audio!.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + length);
    osc.connect(this.envelope(t, length, volume));
    osc.start(t);
    osc.stop(t + length);
  }

  private rustle(
    t: number,
    length: number,
    centerFreq: number,
    q: number,
    volume: number,
  ): void {
    if (!this.noise) return;
    const src = this.audio!.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = this.audio!.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq, t);
    filter.Q.setValueAtTime(q, t);
    src.connect(filter);
    filter.connect(this.envelope(t, length, volume));
    src.start(t);
    src.stop(t + length);
  }
}
