import { NSDR_PROTOCOLS, type NsdrProtocolSpec, type NsdrStage } from '../data/presets';
import type { AudioEngine } from './audio-engine';

export interface NsdrStageUpdate {
  stageIndex: number;
  stage: NsdrStage;
}

export class NsdrPlayer {
  private protocol: NsdrProtocolSpec;
  private lastStageIndex = -1;
  private voiceEnabled = true;
  private audio: AudioEngine;
  private onStageChange?: (update: NsdrStageUpdate) => void;

  constructor(
    protocolId: NsdrProtocolSpec['id'],
    audio: AudioEngine,
    onStageChange?: (update: NsdrStageUpdate) => void
  ) {
    this.protocol =
      NSDR_PROTOCOLS.find((p) => p.id === protocolId) ?? NSDR_PROTOCOLS[1];
    this.audio = audio;
    this.onStageChange = onStageChange;
  }

  public setProtocol(protocolId: NsdrProtocolSpec['id']): NsdrProtocolSpec {
    this.protocol =
      NSDR_PROTOCOLS.find((p) => p.id === protocolId) ?? NSDR_PROTOCOLS[1];
    this.reset();
    return this.protocol;
  }

  public getProtocol(): NsdrProtocolSpec {
    return this.protocol;
  }

  public setVoiceEnabled(enabled: boolean): void {
    this.voiceEnabled = enabled;
    if (!enabled) {
      this.cancelSpeech();
    }
  }

  public isVoiceSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public reset(): void {
    this.lastStageIndex = -1;
    this.cancelSpeech();
    this.audio.setDucked(false);
  }

  public updateProgress(progressRatio: number, playCueAudio: boolean): void {
    const stages = this.protocol.stages;
    let nextIndex = 0;
    for (let i = 0; i < stages.length; i++) {
      if (progressRatio >= stages[i].startRatio) {
        nextIndex = i;
      }
    }

    if (nextIndex !== this.lastStageIndex) {
      this.lastStageIndex = nextIndex;
      const stage = stages[nextIndex];
      this.onStageChange?.({ stageIndex: nextIndex, stage });

      if (playCueAudio) {
        void this.audio.playStageBell();
        if (this.voiceEnabled) {
          this.speakCue(stage.guidance);
        }
      }
    }
  }

  public cancelSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speech cancellation errors
      }
    }
    this.audio.setDucked(false);
  }

  private speakCue(text: string): void {
    if (!this.isVoiceSupported() || this.audio.isMuted()) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 0.94;
      utterance.volume = 0.9;
      utterance.onstart = () => this.audio.setDucked(true);
      utterance.onend = () => this.audio.setDucked(false);
      utterance.onerror = () => this.audio.setDucked(false);
      window.speechSynthesis.speak(utterance);
    } catch {
      this.audio.setDucked(false);
    }
  }
}
