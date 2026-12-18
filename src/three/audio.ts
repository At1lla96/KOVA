export type SwitchSoundProfile = "linear" | "tactile" | "silent";

/**
 * Pure Web Audio API mechanical switch & brass encoder synthesizer.
 * Zero audio files: awaits AudioContext.resume() before scheduling nodes
 * so even the very first click is crisp and unmistakable.
 */
class MechanicalAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  public muted = false;

  private async getReadyContext(): Promise<AudioContext | null> {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return null;
      this.ctx = new AudioCtor();
    }
    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {
        return null;
      }
    }
    if (!this.noiseBuffer && this.ctx) {
      const length = Math.floor(this.ctx.sampleRate * 0.14);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.18));
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  public unlock() {
    void this.getReadyContext();
  }

  public playKeystroke(profile: SwitchSoundProfile = "linear") {
    if (this.muted) return;
    void this.playKeystrokeInternal(profile);
  }

  private async playKeystrokeInternal(profile: SwitchSoundProfile) {
    const ctx = await this.getReadyContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime + 0.004;
    const jitter = 0.93 + Math.random() * 0.14;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.85, now);
    master.connect(ctx.destination);

    // 1. Deep CNC aluminum chassis thock (resonant body fundamental)
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = "triangle";

    const startHz =
      profile === "tactile" ? 290 : profile === "silent" ? 155 : 225;
    const endHz = profile === "silent" ? 55 : 68;
    const bodyPeak =
      profile === "tactile" ? 0.65 : profile === "silent" ? 0.24 : 0.56;
    const bodyDecay = profile === "silent" ? 0.04 : 0.075;

    bodyOsc.frequency.setValueAtTime(startHz * jitter, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(endHz, now + bodyDecay);

    bodyGain.gain.setValueAtTime(0.001, now);
    bodyGain.gain.linearRampToValueAtTime(bodyPeak, now + 0.003);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + bodyDecay);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(master);
    bodyOsc.start(now);
    bodyOsc.stop(now + bodyDecay + 0.01);

    // 2. Crisp PBT keycap bottom-out transient (filtered noise burst)
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(
      (profile === "tactile" ? 2600 : profile === "silent" ? 900 : 1550) *
        jitter,
      now
    );
    filter.Q.setValueAtTime(profile === "tactile" ? 2.1 : 1.15, now);

    const noiseGain = ctx.createGain();
    const noisePeak =
      profile === "tactile" ? 0.72 : profile === "silent" ? 0.16 : 0.48;
    noiseGain.gain.setValueAtTime(noisePeak, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start(now);
    noise.stop(now + 0.065);

    // 3. Subtle upstroke clack 62 ms later (gives authentic mechanical feel)
    const upTime = now + 0.062;
    const upNoise = ctx.createBufferSource();
    upNoise.buffer = this.noiseBuffer;

    const upFilter = ctx.createBiquadFilter();
    upFilter.type = "highpass";
    upFilter.frequency.setValueAtTime(profile === "silent" ? 1100 : 1900, upTime);

    const upGain = ctx.createGain();
    upGain.gain.setValueAtTime(
      profile === "silent" ? 0.06 : 0.22,
      upTime
    );
    upGain.gain.exponentialRampToValueAtTime(0.001, upTime + 0.032);

    upNoise.connect(upFilter);
    upFilter.connect(upGain);
    upGain.connect(master);
    upNoise.start(upTime);
    upNoise.stop(upTime + 0.04);
  }

  public playEncoderTick() {
    if (this.muted) return;
    void this.playEncoderTickInternal();
  }

  private async playEncoderTickInternal() {
    const ctx = await this.getReadyContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.003;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1900 + Math.random() * 180, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.022);

    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  }
}

export const mechAudio = new MechanicalAudioEngine();
