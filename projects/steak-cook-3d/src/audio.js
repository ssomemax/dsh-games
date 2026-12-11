// 滋滋声由物理量驱动：接触面热流越大、表面水越多，声音越密越亮
export class Sizzle {
  constructor() { this.ctx = null; this.muted = false; this.next = 0; }

  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const c = (this.ctx = new C());
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : 0.8;
    const comp = c.createDynamicsCompressor();
    this.master.connect(comp); comp.connect(c.destination);
    const len = c.sampleRate * 3;
    this.noise = c.createBuffer(1, len, c.sampleRate);
    const d = this.noise.getChannelData(0);
    let env = 0.5;
    for (let i = 0; i < len; i++) { if (Math.random() < 0.004) env = 0.25 + Math.random(); env *= 0.9996; d[i] = (Math.random() * 2 - 1) * (0.35 + env * 0.65); }
    const band = (type, f, q) => {
      const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; s.playbackRate.value = 0.8 + Math.random() * 0.4;
      const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q;
      const g = c.createGain(); g.gain.value = 0;
      s.connect(b); b.connect(g); g.connect(this.master); s.start();
      return { b, g };
    };
    this.hiss = band('bandpass', 5200, 0.6);
    this.body = band('bandpass', 1500, 0.8);
    this.foam = band('lowpass', 620, 0.4);
    this.fire = band('lowpass', 210, 0.3);
  }

  set(node, v, t = 0.12) { node.g.gain.setTargetAtTime(v, this.ctx.currentTime, t); }

  burst(dur, f, vol, type = 'bandpass') {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.playbackRate.value = 0.7 + Math.random() * 0.6; b.type = type; b.frequency.value = f; b.Q.value = 0.9;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(b); b.connect(g); g.connect(this.master); s.start(t, Math.random() * 2, dur + 0.05);
  }

  thud(f = 90, vol = 0.5, dur = 0.16) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(f * 1.8, t); o.frequency.exponentialRampToValueAtTime(f, t + dur * 0.6);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }

  land() { this.thud(85, 0.45); this.burst(1.1, 4200, 0.55); this.burst(0.5, 2200, 0.4); }

  update(heat, wet, foam, flame, dt) {
    if (!this.ctx) return;
    this.set(this.hiss, heat * (0.10 + 0.24 * wet));
    this.set(this.body, heat * (0.07 + 0.07 * wet));
    this.set(this.foam, foam * 0.34);
    this.set(this.fire, flame * 0.10);
    this.hiss.b.frequency.setTargetAtTime(3600 + 3000 * heat, this.ctx.currentTime, 0.2);
    this.next -= dt;
    if (heat > 0.08 && this.next <= 0) {
      this.next = (0.03 + Math.random() * 0.16) / (0.3 + heat);
      this.burst(0.02 + Math.random() * 0.04, 2500 + Math.random() * 5500, 0.10 + 0.30 * heat * Math.random());
    }
  }

  toggle() { this.muted = !this.muted; if (this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.8, this.ctx.currentTime, 0.05); return this.muted; }
}
