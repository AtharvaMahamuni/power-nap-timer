import type { SoundChannelId, WakeToneId } from '../data/presets';

const CHANNEL_IDS: SoundChannelId[] = [
  'brown-noise',
  'pink-noise',
  'rain',
  'ocean',
  'wind',
  'drone',
];

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientBus: GainNode | null = null;
  private channelGains: Map<SoundChannelId, GainNode> = new Map();
  private volumes: Record<SoundChannelId, number> = {
    'brown-noise': 0,
    'pink-noise': 0,
    rain: 0,
    ocean: 0,
    wind: 0,
    drone: 0,
  };
  private muted = false;
  private ducked = false;
  private initialized = false;
  private wakeIntervalId: number | null = null;
  private activeAlarmNodes: AudioNode[] = [];

  public isSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return Boolean(
      window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    );
  }

  public async ensureReady(): Promise<boolean> {
    if (!this.isSupported()) return false;
    if (!this.initialized) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctor();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(1, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.ambientBus = this.ctx.createGain();
      this.ambientBus.gain.setValueAtTime(1, this.ctx.currentTime);
      this.ambientBus.connect(this.masterGain);

      for (const id of CHANNEL_IDS) {
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0, this.ctx.currentTime);
        g.connect(this.ambientBus);
        this.channelGains.set(id, g);
      }

      this.buildProceduralChannels();
      this.initialized = true;
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    return true;
  }

  public async startAmbient(volumes: Record<SoundChannelId, number>): Promise<void> {
    this.volumes = { ...volumes };
    const ready = await this.ensureReady();
    if (!ready || !this.ctx) return;

    this.applyBusGain(0.8);
    for (const id of CHANNEL_IDS) {
      this.applyChannelGain(id, this.volumes[id] ?? 0, 0.6);
    }
  }

  public pauseAmbient(): void {
    if (!this.ctx || !this.ambientBus) return;
    this.ambientBus.gain.cancelScheduledValues(this.ctx.currentTime);
    this.ambientBus.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
  }

  public resumeAmbient(): void {
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.applyBusGain(0.4);
  }

  public setVolumes(volumes: Record<SoundChannelId, number>): void {
    this.volumes = { ...volumes };
    if (!this.ctx || !this.initialized) return;
    for (const id of CHANNEL_IDS) {
      this.applyChannelGain(id, this.volumes[id] ?? 0, 0.08);
    }
  }

  public setChannelVolume(id: SoundChannelId, volume: number): void {
    const clamped = Math.max(0, Math.min(1, volume));
    this.volumes[id] = clamped;
    if (!this.ctx || !this.initialized) return;
    this.applyChannelGain(id, clamped, 0.08);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.applyBusGain(0.12);
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setDucked(ducked: boolean): void {
    this.ducked = ducked;
    this.applyBusGain(0.35);
  }

  public fadeOutAmbient(seconds = 8): void {
    if (!this.ctx || !this.ambientBus) return;
    const now = this.ctx.currentTime;
    this.ambientBus.gain.cancelScheduledValues(now);
    this.ambientBus.gain.setValueAtTime(this.ambientBus.gain.value, now);
    this.ambientBus.gain.linearRampToValueAtTime(0.0001, now + Math.max(0.5, seconds));
  }

  public async playStageBell(): Promise<void> {
    const ready = await this.ensureReady();
    if (!ready || !this.ctx || !this.masterGain || this.muted) return;
    this.triggerBowlHit(0.18, 432);
  }

  public async previewWakeTone(tone: WakeToneId, volume = 0.65): Promise<void> {
    const ready = await this.ensureReady();
    if (!ready || !this.ctx || !this.masterGain) return;
    this.stopWakeAlarm();
    this.playWakeMotif(tone, Math.max(0.15, Math.min(1, volume)) * 0.75);
  }

  public async startWakeRamp(
    tone: WakeToneId,
    targetVolume = 0.65,
    rampSeconds = 30
  ): Promise<void> {
    const ready = await this.ensureReady();
    if (!ready || !this.ctx || !this.masterGain) return;

    this.stopWakeAlarm();
    this.fadeOutAmbient(Math.min(12, rampSeconds * 0.4));

    const safeTarget = Math.max(0.2, Math.min(1, targetVolume));
    const startedAt = Date.now();
    const durationMs = Math.max(5000, rampSeconds * 1000);

    const tickMotif = () => {
      const progress = Math.min(1, (Date.now() - startedAt) / durationMs);
      // Exponential curve feels much gentler on waking ears than linear gain
      const level = safeTarget * (0.12 + 0.88 * Math.pow(progress, 1.8));
      this.playWakeMotif(tone, level);
    };

    tickMotif();
    this.wakeIntervalId = window.setInterval(tickMotif, 4200);
  }

  public stopWakeAlarm(): void {
    if (this.wakeIntervalId !== null) {
      window.clearInterval(this.wakeIntervalId);
      this.wakeIntervalId = null;
    }
    for (const node of this.activeAlarmNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped oscillator
      }
    }
    this.activeAlarmNodes = [];
  }

  public destroy(): void {
    this.stopWakeAlarm();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.initialized = false;
  }

  private applyBusGain(timeConstant: number): void {
    if (!this.ctx || !this.ambientBus) return;
    const target = this.muted ? 0 : this.ducked ? 0.36 : 1;
    this.ambientBus.gain.cancelScheduledValues(this.ctx.currentTime);
    this.ambientBus.gain.setTargetAtTime(target, this.ctx.currentTime, timeConstant);
  }

  private applyChannelGain(id: SoundChannelId, volume: number, timeConstant: number): void {
    if (!this.ctx) return;
    const gain = this.channelGains.get(id);
    if (!gain) return;
    const clamped = Math.max(0, Math.min(1, volume));
    gain.gain.cancelScheduledValues(this.ctx.currentTime);
    gain.gain.setTargetAtTime(clamped * 0.55, this.ctx.currentTime, timeConstant);
  }

  private createNoiseBuffer(type: 'brown' | 'pink' | 'white', seconds = 4): AudioBuffer {
    if (!this.ctx) throw new Error('AudioContext not initialized');
    const length = this.ctx.sampleRate * seconds;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === 'white') {
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }

    if (type === 'brown') {
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 3.4;
      }
      this.crossfadeBufferEdges(data, Math.floor(this.ctx.sampleRate * 0.1));
      return buffer;
    }

    // Pink noise (Voss-McCartney approximation)
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
    this.crossfadeBufferEdges(data, Math.floor(this.ctx.sampleRate * 0.1));
    return buffer;
  }

  private crossfadeBufferEdges(data: Float32Array, overlapSamples: number): void {
    const n = data.length;
    if (overlapSamples <= 0 || overlapSamples * 2 >= n) return;
    for (let i = 0; i < overlapSamples; i++) {
      const t = i / overlapSamples;
      const head = data[i];
      const tail = data[n - overlapSamples + i];
      data[i] = head * t + tail * (1 - t);
    }
  }

  private buildProceduralChannels(): void {
    if (!this.ctx) return;

    // 1. Brown Noise
    const brownSrc = this.ctx.createBufferSource();
    brownSrc.buffer = this.createNoiseBuffer('brown', 5);
    brownSrc.loop = true;
    const brownFilter = this.ctx.createBiquadFilter();
    brownFilter.type = 'lowpass';
    brownFilter.frequency.value = 420;
    brownSrc.connect(brownFilter);
    brownFilter.connect(this.channelGains.get('brown-noise')!);
    brownSrc.start();

    // 2. Pink Noise
    const pinkSrc = this.ctx.createBufferSource();
    pinkSrc.buffer = this.createNoiseBuffer('pink', 5);
    pinkSrc.loop = true;
    const pinkFilter = this.ctx.createBiquadFilter();
    pinkFilter.type = 'lowpass';
    pinkFilter.frequency.value = 3200;
    pinkSrc.connect(pinkFilter);
    pinkFilter.connect(this.channelGains.get('pink-noise')!);
    pinkSrc.start();

    // 3. Warm Rain (band-shaped pink noise + subtle high droplet shimmer)
    const rainBed = this.ctx.createBufferSource();
    rainBed.buffer = this.createNoiseBuffer('pink', 4);
    rainBed.loop = true;
    const rainLow = this.ctx.createBiquadFilter();
    rainLow.type = 'bandpass';
    rainLow.frequency.value = 1150;
    rainLow.Q.value = 0.55;
    rainBed.connect(rainLow);
    rainLow.connect(this.channelGains.get('rain')!);
    rainBed.start();

    const rainShimmer = this.ctx.createBufferSource();
    rainShimmer.buffer = this.createNoiseBuffer('white', 3);
    rainShimmer.loop = true;
    const rainHigh = this.ctx.createBiquadFilter();
    rainHigh.type = 'highpass';
    rainHigh.frequency.value = 2800;
    const shimmerGain = this.ctx.createGain();
    shimmerGain.gain.value = 0.14;
    rainShimmer.connect(rainHigh);
    rainHigh.connect(shimmerGain);
    shimmerGain.connect(this.channelGains.get('rain')!);
    rainShimmer.start();

    // 4. Ocean Surf (LFO modulated lowpass pink/brown noise)
    const oceanSrc = this.ctx.createBufferSource();
    oceanSrc.buffer = this.createNoiseBuffer('pink', 5);
    oceanSrc.loop = true;
    const oceanFilter = this.ctx.createBiquadFilter();
    oceanFilter.type = 'lowpass';
    oceanFilter.frequency.value = 520;
    const oceanSwellGain = this.ctx.createGain();
    oceanSwellGain.gain.value = 0.55;

    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11; // ~9-second slow tide cycle
    const lfoDepth = this.ctx.createGain();
    lfoDepth.gain.value = 0.35;
    lfo.connect(lfoDepth);
    lfoDepth.connect(oceanSwellGain.gain);

    const lfoFilterDepth = this.ctx.createGain();
    lfoFilterDepth.gain.value = 340;
    lfo.connect(lfoFilterDepth);
    lfoFilterDepth.connect(oceanFilter.frequency);

    oceanSrc.connect(oceanFilter);
    oceanFilter.connect(oceanSwellGain);
    oceanSwellGain.connect(this.channelGains.get('ocean')!);
    oceanSrc.start();
    lfo.start();

    // 5. Forest Air / Wind (slowly drifting bandpass canopy breeze)
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.createNoiseBuffer('pink', 5);
    windSrc.loop = true;
    const windFilter = this.ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 480;
    windFilter.Q.value = 1.6;
    const windLfo = this.ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.value = 0.08;
    const windDepth = this.ctx.createGain();
    windDepth.gain.value = 210;
    windLfo.connect(windDepth);
    windDepth.connect(windFilter.frequency);
    windSrc.connect(windFilter);
    windFilter.connect(this.channelGains.get('wind')!);
    windSrc.start();
    windLfo.start();

    // 6. Harmonic Pad Drone (110 Hz + 165 Hz + 220 Hz warm sine/triangle blend)
    const droneDest = this.channelGains.get('drone')!;
    const droneFilter = this.ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 440;
    droneFilter.connect(droneDest);

    const partials: [number, OscillatorType, number][] = [
      [110, 'sine', 0.35],
      [165, 'sine', 0.2],
      [220, 'triangle', 0.1],
    ];
    for (const [freq, type, amp] of partials) {
      const osc = this.ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      const g = this.ctx.createGain();
      g.gain.value = amp;
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
    }
  }

  private playWakeMotif(tone: WakeToneId, level: number): void {
    if (!this.ctx || !this.masterGain) return;
    switch (tone) {
      case 'singing-bowl':
        this.triggerBowlHit(level, 261.63);
        break;
      case 'dawn-bells':
        this.triggerBellNote(level, 523.25, 0);
        this.triggerBellNote(level * 0.9, 659.25, 0.38);
        this.triggerBellNote(level * 0.85, 783.99, 0.76);
        break;
      case 'birdsong':
        this.triggerBirdChirp(level, 0);
        this.triggerBirdChirp(level * 0.85, 0.45);
        this.triggerBirdChirp(level * 0.9, 1.3);
        break;
      case 'soft-pulse':
        this.triggerBellNote(level, 440, 0);
        this.triggerBellNote(level, 440, 0.7);
        break;
    }
  }

  private triggerBowlHit(level: number, fundamental: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const ratios = [1, 2.0, 2.756, 3.85];
    ratios.forEach((ratio, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(fundamental * ratio, now);

      const amp = level / (idx * 1.4 + 1.4);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, amp), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 3.9);
      this.activeAlarmNodes.push(osc);
    });
  }

  private triggerBellNote(level: number, freq: number, delaySec: number): void {
    if (!this.ctx || !this.masterGain) return;
    const start = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, start);

    const hGain = this.ctx.createGain();
    hGain.gain.setValueAtTime(0.25, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, level * 0.45), start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.2);

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(start);
    harmonic.start(start);
    osc.stop(start + 2.3);
    harmonic.stop(start + 2.3);
    this.activeAlarmNodes.push(osc, harmonic);
  }

  private triggerBirdChirp(level: number, delaySec: number): void {
    if (!this.ctx || !this.masterGain) return;
    const start = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1850, start);
    osc.frequency.exponentialRampToValueAtTime(2650, start + 0.09);
    osc.frequency.exponentialRampToValueAtTime(2150, start + 0.22);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, level * 0.22), start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(start);
    osc.stop(start + 0.28);
    this.activeAlarmNodes.push(osc);
  }
}
