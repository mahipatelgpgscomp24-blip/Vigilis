/**
 * VIGILIS Cyber Sound Synthesizer Service
 * Uses the Web Audio API to generate high-tech synthesized sounds in real-time.
 * Safe from loading failures, fully responsive, and highly custom.
 */

class SoundService {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.5;

  constructor() {
    // Load preferences from localStorage if available
    if (typeof window !== "undefined") {
      const savedMute = localStorage.getItem("vigilis_sound_muted");
      if (savedMute !== null) {
        this.isMuted = savedMute === "true";
      }
      const savedVolume = localStorage.getItem("vigilis_sound_volume");
      if (savedVolume !== null) {
        this.volume = parseFloat(savedVolume);
      }
    }
  }

  private initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    localStorage.setItem("vigilis_sound_muted", String(muted));
  }

  public getMute(): boolean {
    return this.isMuted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    localStorage.setItem("vigilis_sound_volume", String(this.volume));
  }

  public getVolume(): number {
    return this.volume;
  }

  private createOscillator(
    type: OscillatorType,
    freq: number,
    duration: number,
    gainStart: number
  ): { osc: OscillatorNode; gain: GainNode } | null {
    if (this.isMuted) return null;
    const ctx = this.initContext();
    if (!ctx) return null;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(gainStart * this.volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    return { osc, gain };
  }

  /** Soft, subtle click sound for buttons */
  public playClick() {
    const sound = this.createOscillator("sine", 1200, 0.08, 0.15);
    if (!sound) return;
    sound.osc.start();
    sound.osc.stop(this.initContext().currentTime + 0.08);
  }

  /** Soft tech hover tick */
  public playHover() {
    const sound = this.createOscillator("sine", 1800, 0.03, 0.05);
    if (!sound) return;
    sound.osc.start();
    sound.osc.stop(this.initContext().currentTime + 0.03);
  }

  /** Gentle slide for page transitions */
  public playTransition() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(300, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.2);

    gain.gain.setValueAtTime(0.1 * this.volume, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  }

  /** Success chime (ascending major arpeggio) */
  public playSuccess() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        const sound = this.createOscillator("sine", freq, 0.3, 0.15);
        if (!sound) return;
        sound.osc.start();
        sound.osc.stop(ctx.currentTime + 0.3);
      }, idx * 60);
    });
  }

  /** Danger/Alert alarm */
  public playAlert() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    // Two rapid low pulse-widths
    [0, 150].forEach((delay) => {
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(160, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.15);

        gain.gain.setValueAtTime(0.2 * this.volume, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      }, delay);
    });
  }

  /** Sci-Fi cyber investigation sound effect */
  public playInvestigation() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const duration = 0.8;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(200, ctx.currentTime);
    // Modulate frequency rapidly for scanning feel
    for (let t = 0; t < duration; t += 0.05) {
      osc.frequency.setValueAtTime(300 + Math.sin(t * 50) * 120, ctx.currentTime + t);
    }

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1000, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.2 * this.volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  /** Positive chime for correct answers */
  public playCorrect() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const notes = [659.25, 880.00]; // E5, A5
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        const sound = this.createOscillator("sine", freq, 0.25, 0.12);
        if (!sound) return;
        sound.osc.start();
        sound.osc.stop(ctx.currentTime + 0.25);
      }, idx * 80);
    });
  }

  /** Soft buzz for incorrect answers */
  public playIncorrect() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(140, ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.2 * this.volume, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  }

  /** Cyber upward transition for level-up / completion */
  public playLevelUp() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const startFreq = 261.63; // C4
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const freq = startFreq * Math.pow(1.5, i / 2);
        const sound = this.createOscillator("sine", freq, 0.15, 0.12);
        if (sound) {
          sound.osc.start();
          sound.osc.stop(ctx.currentTime + 0.15);
        }
      }, i * 50);
    }
  }

  /** Grand victory arpeggio + fanfare chord */
  public playVictory() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98]; // C5 to G6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        const sound = this.createOscillator("sine", freq, 0.6, 0.1);
        if (sound) {
          sound.osc.start();
          sound.osc.stop(ctx.currentTime + 0.6);
        }
      }, idx * 60);
    });

    // Sub-bass layer for impact
    setTimeout(() => {
      const sound = this.createOscillator("triangle", 130.81, 1.2, 0.25); // C3
      if (sound) {
        sound.osc.start();
        sound.osc.stop(ctx.currentTime + 1.2);
      }
    }, 150);
  }

  /** Reward / Coin sound for badges */
  public playBadgeUnlock() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const sound1 = this.createOscillator("sine", 987.77, 0.1, 0.12); // B5
    if (sound1) {
      sound1.osc.start();
      sound1.osc.stop(ctx.currentTime + 0.1);
    }

    setTimeout(() => {
      const sound2 = this.createOscillator("sine", 1318.51, 0.4, 0.15); // E6
      if (sound2) {
        sound2.osc.start();
        sound2.osc.stop(ctx.currentTime + 0.4);
      }
    }, 80);
  }

  /** Premium chime for Certificate Unlock */
  public playCertificateUnlock() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    // Harmonized sweep
    [440, 554.37, 659.25, 880].forEach((freq, idx) => {
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        
        gain.gain.setValueAtTime(0.08 * this.volume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.0);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 1.0);
      }, idx * 100);
    });
  }

  /** Soft electronic sweep for theme switching */
  public playThemeSwitch() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.12 * this.volume, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  }

  /** Double high-frequency tick for password generation */
  public playPasswordGenerated() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    [0, 60].forEach((delay) => {
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1500, ctx.currentTime);

        gain.gain.setValueAtTime(0.1 * this.volume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }, delay);
    });
  }

  /** Modulated static sweep for email phishing analysis */
  public playEmailAnalysis() {
    const ctx = this.initContext();
    if (this.isMuted || !ctx) return;

    const duration = 0.5;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(100, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + duration);

    filter.type = "peaking";
    filter.frequency.setValueAtTime(600, ctx.currentTime);
    filter.Q.setValueAtTime(10, ctx.currentTime);

    gain.gain.setValueAtTime(0.08 * this.volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }
}

export const sound = new SoundService();
