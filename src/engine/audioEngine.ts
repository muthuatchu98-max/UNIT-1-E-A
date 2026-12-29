// Synthesized soft instrumental ambient bed + Web Speech API narration engine.
// Zero external audio assets needed; also exposes a MediaStream for WebM video export.

export class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private destNode: MediaStreamAudioDestinationNode | null = null;
  private noteTimer: number | null = null;
  private noteIndex = 0;
  private musicEnabled = true;
  private narrationEnabled = true;
  private speechRate = 0.92;
  private lastSpokenKey = '';

  // Gentle C-major pentatonic frequencies for calm educational mood
  private readonly chords = [
    [261.63, 329.63, 392.0], // C
    [220.0, 261.63, 329.63], // Am
    [174.61, 220.0, 261.63], // F
    [196.0, 246.94, 293.66], // G
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.5;
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicEnabled ? 0.22 : 0;
      this.destNode = this.ctx.createMediaStreamDestination();

      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.connect(this.destNode);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getExportAudioTrack(): MediaStreamTrack | null {
    const ctx = this.ensureContext();
    if (!ctx || !this.destNode) return null;
    return this.destNode.stream.getAudioTracks()[0] ?? null;
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(enabled ? 0.22 : 0, this.ctx.currentTime, 0.12);
    }
  }

  public setNarrationEnabled(enabled: boolean): void {
    this.narrationEnabled = enabled;
    if (!enabled) {
      this.stopNarration();
    }
  }

  public setSpeechRate(rate: number): void {
    this.speechRate = Math.max(0.75, Math.min(1.5, rate * 0.92));
  }

  public startMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.noteTimer !== null) return;

    const triggerChord = () => {
      if (!this.ctx || !this.musicGain || !this.musicEnabled) return;
      const now = this.ctx.currentTime;
      const chord = this.chords[this.noteIndex % this.chords.length];
      this.noteIndex += 1;

      chord.forEach((freq, i) => {
        if (!this.ctx || !this.musicGain) return;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        env.gain.setValueAtTime(0.0001, now + i * 0.08);
        env.gain.linearRampToValueAtTime(i === 0 ? 0.18 : 0.07, now + i * 0.08 + 0.6);
        env.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 3.4);
        osc.connect(env);
        env.connect(this.musicGain);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 3.6);
      });
    };

    triggerChord();
    this.noteTimer = window.setInterval(triggerChord, 3200);
  }

  public stopMusic(): void {
    if (this.noteTimer !== null) {
      window.clearInterval(this.noteTimer);
      this.noteTimer = null;
    }
  }

  public playChime(pitch = 523.25): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain || !this.musicEnabled) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.26, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(env);
    env.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 1.2);
  }

  public speakScene(key: string, text: string, force = false): void {
    if (!this.narrationEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (!force && this.lastSpokenKey === key) return;
    this.lastSpokenKey = key;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-IN';
      utter.rate = this.speechRate;
      utter.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith('en-IN')) ||
        voices.find((v) => v.lang.startsWith('en-GB')) ||
        voices.find((v) => v.lang.startsWith('en-US')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) utter.voice = preferred;

      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore synthesis errors in restricted environments
    }
  }

  public stopNarration(): void {
    this.lastSpokenKey = '';
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  public resetSpokenKey(): void {
    this.lastSpokenKey = '';
  }

  public dispose(): void {
    this.stopMusic();
    this.stopNarration();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
