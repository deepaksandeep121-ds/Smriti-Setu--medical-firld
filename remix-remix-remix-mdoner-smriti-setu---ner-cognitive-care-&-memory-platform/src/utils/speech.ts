import { SupportedLanguage } from '../types';

const LANGUAGE_SPEECH_MAP: Record<SupportedLanguage, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  as: 'as-IN',
  bn: 'bn-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  mr: 'mr-IN',
  gu: 'gu-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  pa: 'pa-IN',
  or: 'or-IN',
  ur: 'ur-IN',
  mni: 'mni-IN',
  ne: 'ne-NP',
  brx: 'hi-IN',
  mai: 'hi-IN',
  kok: 'mr-IN',
  ks: 'ks-IN',
  doi: 'hi-IN',
  sa: 'sa-IN',
  sat: 'sat-IN',
  sd: 'sd-IN',
  kha: 'en-IN',
  grt: 'en-IN',
  lus: 'en-IN',
  kok_borok: 'bn-IN',
  nag: 'en-IN',
};

class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private isSpeaking: boolean = false;
  private cancelTimeoutId: number | null = null;
  private defaultLang: SupportedLanguage = 'en';

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public setDefaultLanguage(lang: string): void {
    this.defaultLang = (lang as SupportedLanguage) || 'en';
  }

  public speak(text: string, langOrOnEnd?: string | (() => void), maybeOnEnd?: () => void): void {
    let targetLang: SupportedLanguage = this.defaultLang;
    let onEnd: (() => void) | undefined = maybeOnEnd;

    if (typeof langOrOnEnd === 'function') {
      onEnd = langOrOnEnd;
    } else if (typeof langOrOnEnd === 'string' && langOrOnEnd.trim()) {
      targetLang = (langOrOnEnd as SupportedLanguage);
    }

    if (!text || !text.trim()) {
      if (onEnd) onEnd();
      return;
    }

    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    // Clear any pending speak timeout
    if (this.cancelTimeoutId !== null) {
      clearTimeout(this.cancelTimeoutId);
      this.cancelTimeoutId = null;
    }

    // Safely resume synth if stuck in paused state in Chromium
    try {
      if (this.synth.paused) {
        this.synth.resume();
      }
      this.synth.cancel();
    } catch {
      // Ignore synth control errors in restricted iframe
    }

    // Small delay after cancel ensures Chromium clears the previous utterance without immediately canceling the new one
    this.cancelTimeoutId = window.setTimeout(() => {
      if (!this.synth) {
        if (onEnd) onEnd();
        return;
      }

      try {
        const bcp47 = LANGUAGE_SPEECH_MAP[targetLang] || 'en-IN';
        const langPrefix = targetLang.substring(0, 2);

        const utterance = new SpeechSynthesisUtterance(text.trim());
        utterance.lang = bcp47;
        utterance.rate = 0.88; // Slower, comfortable speech rate for elderly
        utterance.pitch = 1.0;

        // Try to match best available voice for this Indian language
        try {
          const voices = this.synth.getVoices();
          if (voices && voices.length > 0) {
            const matchingVoice = voices.find(v => 
              v.lang === bcp47 || 
              v.lang.startsWith(langPrefix) || 
              (bcp47.startsWith('en') && v.lang.startsWith('en'))
            );
            if (matchingVoice) {
              utterance.voice = matchingVoice;
            }
          }
        } catch {
          // Fallback to default browser voice selection
        }

        utterance.onstart = () => {
          this.isSpeaking = true;
        };

        utterance.onend = () => {
          this.isSpeaking = false;
          if (onEnd) onEnd();
        };

        utterance.onerror = (e: SpeechSynthesisErrorEvent) => {
          this.isSpeaking = false;
          if (e.error !== 'canceled' && e.error !== 'interrupted') {
            console.warn('Speech synthesis notice:', e.error || 'Playback completed or unavailable');
          }
          if (onEnd) onEnd();
        };

        this.synth.speak(utterance);
      } catch (err) {
        console.warn('Speech synthesis initialization notice:', err);
        this.isSpeaking = false;
        if (onEnd) onEnd();
      }
    }, 40);
  }

  public stop(): void {
    if (this.cancelTimeoutId !== null) {
      clearTimeout(this.cancelTimeoutId);
      this.cancelTimeoutId = null;
    }
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch {
        // Ignore cancel errors
      }
      this.isSpeaking = false;
    }
  }

  public getIsSpeaking(): boolean {
    return this.isSpeaking;
  }
}

export const speechService = new SpeechService();

