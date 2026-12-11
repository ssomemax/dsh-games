/** 音效全部实时合成，没有音频文件。 */
import type { Platform } from '../platform/types.ts';

export type SoundName =
  | 'dig' | 'found' | 'bank' | 'tap' | 'buy' | 'deny' | 'tremor' | 'alarm' | 'collapse' | 'cashout' | 'move'
  | 'crack' | 'frenzy';

const MIN_GAP: Partial<Record<SoundName, number>> = { dig: 0.07, found: 0.08, bank: 0.12 };

export class Sound {
  enabled = true;
  private platform: Platform;
  private audio: AudioContext | null = null;
  private noise: AudioBuffer | null = null;
  private last = new Map<SoundName, number>();
  constructor(platform: Platform) { this.platform = platform; }

  /** 首次触摸时调用：浏览器和 iOS 都要求用户操作后才能出声 */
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

  play(name: SoundName, pitch = 0): void {
    const a = this.audio;
    if (!this.enabled || !a || a.state !== 'running') return;
    const t = a.currentTime;
    if (t - (this.last.get(name) ?? -1) < (MIN_GAP[name] ?? 0)) return;
    this.last.set(name, t);
    switch (name) {
      case 'dig': this.hiss(t, 0.06, 900, 0.12); this.tone(t, 150, 90, 0.05, 0.08, 'triangle'); break;
      case 'found': this.tone(t, 520 * 2 ** (pitch / 8), 780 * 2 ** (pitch / 8), 0.12, 0.09, 'triangle'); break;
      case 'bank': this.tone(t, 880, 880, 0.06, 0.07, 'square'); this.tone(t + 0.06, 1320, 1320, 0.14, 0.06, 'square'); break;
      case 'tap': this.tone(t, 420, 300, 0.06, 0.1, 'triangle'); break;
      case 'buy': [523, 659, 784].forEach((f, i) => this.tone(t + i * 0.06, f, f, 0.12, 0.09, 'triangle')); break;
      case 'deny': this.tone(t, 200, 140, 0.14, 0.1, 'triangle'); break;
      case 'tremor': this.hiss(t, 0.6, 160, 0.5); this.tone(t, 60, 38, 0.5, 0.3, 'sine'); break;
      case 'alarm': [0, 0.25, 0.5].forEach((d) => this.tone(t + d, 1500, 2100, 0.18, 0.09, 'sine')); break;
      case 'collapse': this.hiss(t, 1.4, 260, 0.8); this.tone(t, 90, 28, 1.2, 0.4, 'sine'); break;
      case 'cashout': [523, 659, 784, 1047].forEach((f, i) => this.tone(t + i * 0.1, f, f, 0.22, 0.1, 'triangle')); break;
      // 连击越高音越高，听得出快满了
      case 'crack': {
        const f = 440 * 2 ** ([0, 2, 4, 7, 9][Math.min(4, pitch)]! / 12);
        this.hiss(t, 0.12, 1400, 0.3);
        this.tone(t, 120, 45, 0.14, 0.3, 'sine');
        this.tone(t, f, f, 0.18, 0.12, 'triangle');
        this.tone(t + 0.05, f * 2, f * 2, 0.16, 0.06, 'triangle');
        break;
      }
      case 'frenzy': [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(t + i * 0.05, f, f * 1.02, 0.25, 0.1, 'square')); this.hiss(t, 0.5, 700, 0.35); break;
      case 'move': [392, 494, 587, 784, 988].forEach((f, i) => this.tone(t + i * 0.12, f, f, 0.35, 0.09, 'sine')); break;
    }
  }

  private envelope(t: number, length: number, volume: number): GainNode {
    const gain = this.audio!.createGain();
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + length);
    gain.connect(this.audio!.destination);
    return gain;
  }

  private tone(t: number, from: number, to: number, length: number, volume: number, type: OscillatorType): void {
    const osc = this.audio!.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + length);
    osc.connect(this.envelope(t, length, volume));
    osc.start(t);
    osc.stop(t + length);
  }

  private hiss(t: number, length: number, cutoff: number, volume: number): void {
    const src = this.audio!.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = this.audio!.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, t);
    src.connect(filter);
    filter.connect(this.envelope(t, length, volume));
    src.start(t);
    src.stop(t + length);
  }
}
