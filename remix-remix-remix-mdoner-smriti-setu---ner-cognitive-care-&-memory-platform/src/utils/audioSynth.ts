// Web Audio API Gentle Chime & Alarm Synthesizer for Elder Users
// Generates soft, pure harmonic tones suitable for seniors and dementia patients (calming, non-jarring)

class AudioChimeSynth {
  private ctx: AudioContext | null = null;
  private activeAlarmInterval: any = null;

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playChime(freq: number, duration: number = 0.6, type: OscillatorType = 'sine'): void {
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Gentle attack and exponential decay for bell-like quality
      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.28, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio context might be restricted before first gesture; silently ignore
    }
  }

  public playSuccessChord(): void {
    const notes = [261.63, 329.63, 392.00, 523.25];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playChime(freq, 0.8, 'sine');
      }, idx * 140);
    });
  }

  public playCheerChime(): void {
    const notes = [392.00, 523.25, 659.25];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playChime(freq, 0.5, 'sine');
      }, idx * 100);
    });
  }

  public playTempleBell(): void {
    // Reverberant golden temple bell chime (216Hz fundamental with upper harmonics)
    this.playChime(216.0, 2.2, 'sine');
    setTimeout(() => this.playChime(432.0, 1.8, 'sine'), 40);
    setTimeout(() => this.playChime(648.0, 1.2, 'sine'), 80);
  }

  public playFluteTone(): void {
    // Soft soothing flute glissando
    const notes = [329.63, 392.00, 440.00, 523.25];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playChime(freq, 0.9, 'triangle');
      }, idx * 220);
    });
  }

  public playWakeGong(): void {
    this.playChime(174.61, 2.8, 'sine');
    setTimeout(() => this.playChime(261.63, 2.2, 'sine'), 100);
  }

  public playAlarmSound(soundType: 'temple_bell' | 'gentle_chime' | 'flute' | 'wake_gong' | 'soothing_chord' = 'temple_bell'): void {
    switch (soundType) {
      case 'temple_bell':
        this.playTempleBell();
        break;
      case 'flute':
        this.playFluteTone();
        break;
      case 'wake_gong':
        this.playWakeGong();
        break;
      case 'gentle_chime':
      case 'soothing_chord':
      default:
        this.playSuccessChord();
        break;
    }
  }

  public startRingingAlarm(soundType: 'temple_bell' | 'gentle_chime' | 'flute' | 'wake_gong' | 'soothing_chord' = 'temple_bell'): void {
    this.stopRingingAlarm();
    this.playAlarmSound(soundType);
    // Repeat every 3.5 seconds
    this.activeAlarmInterval = setInterval(() => {
      this.playAlarmSound(soundType);
    }, 3500);
  }

  public stopRingingAlarm(): void {
    if (this.activeAlarmInterval) {
      clearInterval(this.activeAlarmInterval);
      this.activeAlarmInterval = null;
    }
  }
}

export const chimeSynth = new AudioChimeSynth();
