/** 实时合成塑料袋揉搓/折叠/落箱 ASMR 音效与暖系交互声。 */
import type { Platform } from '../platform/types.ts';

export type SoundName =
  | 'fold1'
  | 'fold2'
  | 'fold3'
  | 'perfect'
  | 'big_bag'
  | 'box_full'
  | 'tap'
  | 'buy'
  | 'deny'
  | 'heirloom'
  | 'room_clear'
  | 'ending';

const MIN_GAP: Partial<Record<SoundName, number>> = {
  fold1: 0.05,
  fold2: 0.05,
  fold3: 0.06,
  big_bag: 0.06,
};

export class Sound {
  enabled = true;
  private platform: Platform;
  private audio: AudioContext | null = null;
  private noise: AudioBuffer | null = null;
  private last = new Map<SoundName, number>();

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
    switch (name) {
      case 'fold1':
        // “哗”一声摊平塑料袋
        this.crinkle(t, 0.085, 2200 * semitone, 1.1, 0.16);
        break;
      case 'fold2':
        // 第二折对齐压实
        this.crinkle(t, 0.065, 2800 * semitone, 1.8, 0.14);
        break;
      case 'fold3':
        // 第三折塞角成三角 + 清脆落箱“啪”
        this.crinkle(t, 0.05, 3400 * semitone, 2.2, 0.12);
        this.tone(t + 0.015, 520 * semitone, 780 * semitone, 0.08, 0.09, 'triangle');
        break;
      case 'perfect':
        [587, 740, 880, 1175].forEach((f, i) =>
          this.tone(t + i * 0.045, f, f, 0.18, 0.08, 'triangle'),
        );
        break;
      case 'big_bag':
        this.crinkle(t, 0.1, 1400, 1.0, 0.2);
        this.tone(t, 190, 130, 0.07, 0.08, 'triangle');
        break;
      case 'box_full':
        this.tone(t, 160, 95, 0.11, 0.15, 'sine');
        this.tone(t + 0.1, 440, 660, 0.18, 0.11, 'triangle');
        break;
      case 'tap':
        this.tone(t, 460, 340, 0.055, 0.08, 'triangle');
        break;
      case 'buy':
        [523, 659, 784].forEach((f, i) => this.tone(t + i * 0.055, f, f, 0.12, 0.08, 'triangle'));
        break;
      case 'deny':
        this.tone(t, 210, 150, 0.12, 0.09, 'triangle');
        break;
      case 'heirloom':
        [523, 659, 784, 1047].forEach((f, i) =>
          this.tone(t + i * 0.08, f, f, 0.24, 0.09, 'sine'),
        );
        break;
      case 'room_clear':
        [392, 494, 587, 784, 988].forEach((f, i) =>
          this.tone(t + i * 0.1, f, f, 0.34, 0.09, 'triangle'),
        );
        break;
      case 'ending':
        [392, 523, 659, 784, 1047].forEach((f, i) =>
          this.tone(t + i * 0.14, f, f, 0.45, 0.08, 'sine'),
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

  private crinkle(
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
