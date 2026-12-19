import { assetPath } from "@/lib/assets";

export type SwitchSoundProfile = "linear" | "tactile" | "silent";

const SAMPLE_URLS: Record<SwitchSoundProfile, readonly string[]> = {
  linear: ["/audio/linear-1.mp3", "/audio/linear-2.mp3", "/audio/linear-3.mp3"],
  tactile: [
    "/audio/tactile-1.mp3",
    "/audio/tactile-2.mp3",
    "/audio/tactile-3.mp3",
  ],
  silent: ["/audio/silent-1.mp3", "/audio/silent-2.mp3", "/audio/silent-3.mp3"],
};

const PROFILE_GAIN: Record<SwitchSoundProfile, number> = {
  linear: 0.85,
  tactile: 0.9,
  silent: 0.6,
};

/**
 * Web Audio API mechanical switch & brass encoder engine.
 * Plays real recorded keystroke samples (3 variations per profile) with
 * subtle pitch variation, falling back to synthesis while samples decode.
 */
class MechanicalAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private sampleBuffers: Partial<Record<SwitchSoundProfile, AudioBuffer[]>> =
    {};
  private loadingPromise: Promise<void> | null = null;
  private lastSampleIndex: Partial<Record<SwitchSoundProfile, number>> = {};
  private activeSource: AudioBufferSourceNode | null = null;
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
    if (this.ctx && !this.loadingPromise) {
      this.loadingPromise = this.preloadSamples(this.ctx);
    }
    return this.ctx;
  }

  private async preloadSamples(ctx: AudioContext): Promise<void> {
    const entries = Object.entries(SAMPLE_URLS) as [
      SwitchSoundProfile,
      readonly string[],
    ][];
    await Promise.all(
      entries.map(async ([profile, urls]) => {
        const decoded: AudioBuffer[] = [];
        for (const url of urls) {
          try {
            const res = await fetch(assetPath(url));
            if (!res.ok) continue;
            const arr = await res.arrayBuffer();
            const buf = await ctx.decodeAudioData(arr);
            decoded.push(buf);
          } catch {
            // Keep partial/fallback silently if a clip fails to decode
          }
        }
        if (decoded.length > 0) {
          this.sampleBuffers[profile] = decoded;
        }
      })
    );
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
    if (!ctx) return;

    const buffers = this.sampleBuffers[profile];
    if (buffers && buffers.length > 0) {
      let idx = Math.floor(Math.random() * buffers.length);
      if (buffers.length > 1 && idx === this.lastSampleIndex[profile]) {
        idx = (idx + 1) % buffers.length;
      }
      this.lastSampleIndex[profile] = idx;

      if (this.activeSource) {
        try {
          this.activeSource.stop();
        } catch {
          // Already stopped
        }
        this.activeSource = null;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffers[idx];
      source.playbackRate.value = 0.98 + Math.random() * 0.04;

      const gain = ctx.createGain();
      gain.gain.value = PROFILE_GAIN[profile];

      source.connect(gain);
      gain.connect(ctx.destination);
      source.onended = () => {
        if (this.activeSource === source) {
          this.activeSource = null;
        }
      };
      this.activeSource = source;
      source.start(ctx.currentTime + 0.002);
      return;
    }

    if (!this.noiseBuffer) return;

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
