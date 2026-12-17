export const BASE_HZ_NUM = 26163; // 261.63 Hz (C4) expressed as exact rational 26163/100
export const BASE_HZ_DEN = 100;
export const CEILING_HZ = 680;

export class RationalAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = true;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted && !this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.muted;
  }

  computeSub680Hz([p, q]) {
    let num = BASE_HZ_NUM * p;
    let den = BASE_HZ_DEN * q;
    while (num > CEILING_HZ * den) {
      den *= 2;
    }
    return num / den;
  }

  playRatio(ratio) {
    if (this.muted || !this.ctx) return null;
    const freq = this.computeSub680Hz(ratio);
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.7);
    return freq;
  }
}
