/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KrishiAI Voice Assistant Engine
 * Provides vernacular Speech-to-Text (STT) and Text-to-Speech (TTS)
 * optimized for Indian farming terminology in Hindi, Gujarati, and English.
 */

declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

// Map application languages to standard BCP 47 locale codes
export const LANGUAGE_LOCALES: Record<string, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  gu: 'gu-IN',
};

/**
 * Strips markdown symbols, asterisks, hashes, and bullets to produce smooth, natural spoken audio.
 */
export function cleanTextForSpeech(rawText: string): string {
  if (!rawText) return '';

  return rawText
    // Remove bold/italic markers
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/_(.*?)_/g, '$1')
    // Remove headers
    .replace(/^#+\s+/gm, '')
    // Remove bullets and replace with pauses
    .replace(/^\s*[-*•]\s+/gm, ', ')
    .replace(/^\s*\d+\.\s+/gm, ', ')
    // Remove inline links and brackets
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/[\[\]]/g, '')
    // Remove multiple newlines
    .replace(/\n+/g, '. ')
    // Normalize spaces
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Checks if browser supports Speech Recognition (Microphone voice input).
 */
export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

/**
 * Checks if browser supports Speech Synthesis (Voice output / TTS).
 */
export function isSpeechSynthesisSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined');
}

let activeRecognitionInstance: any = null;

export interface ListenOptions {
  language: string;
  onInterimResult?: (transcript: string) => void;
  onFinalResult: (transcript: string) => void;
  onError?: (errorMessage: string) => void;
  onEnd?: () => void;
}

/**
 * Starts speech recognition with vernacular Indian locale support.
 */
export function startVoiceRecognition(options: ListenOptions): boolean {
  if (!isSpeechRecognitionSupported()) {
    options.onError?.('Voice input is not supported in this browser. Please use Google Chrome or Edge.');
    return false;
  }

  try {
    stopVoiceRecognition();

    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognitionClass();

    activeRecognitionInstance = recognition;
    const locale = LANGUAGE_LOCALES[options.language] || 'en-IN';

    recognition.lang = locale;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    let finalTranscript = '';

    recognition.onresult = (event: any) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const item = event.results[i];
        if (item.isFinal) {
          finalTranscript += item[0].transcript;
        } else {
          interim += item[0].transcript;
        }
      }

      if (interim && options.onInterimResult) {
        options.onInterimResult(interim);
      }
      if (finalTranscript) {
        options.onFinalResult(finalTranscript);
      }
    };

    recognition.onerror = (event: any) => {
      console.warn('Speech recognition error:', event.error);
      let userFriendlyMsg = 'Could not capture audio.';
      if (event.error === 'not-allowed') {
        userFriendlyMsg = 'Microphone permission denied. Please allow microphone access in your browser settings.';
      } else if (event.error === 'no-speech') {
        userFriendlyMsg = 'No speech was detected. Please tap and speak clearly.';
      } else if (event.error === 'network') {
        userFriendlyMsg = 'Voice recognition network error. Please try again.';
      }
      options.onError?.(userFriendlyMsg);
    };

    recognition.onend = () => {
      activeRecognitionInstance = null;
      options.onEnd?.();
    };

    recognition.start();
    return true;
  } catch (err: any) {
    console.error('Failed to start speech recognition:', err);
    options.onError?.(err.message || 'Failed to start microphone listener.');
    return false;
  }
}

/**
 * Stops any currently active voice recognition session.
 */
export function stopVoiceRecognition() {
  if (activeRecognitionInstance) {
    try {
      activeRecognitionInstance.abort();
    } catch {
      // Ignore cleanup error
    }
    activeRecognitionInstance = null;
  }
}

let activeUtterance: SpeechSynthesisUtterance | null = null;

export interface SpeakOptions {
  language: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: any) => void;
}

/**
 * Speaks the text aloud using browser Web Speech API in vernacular voice.
 */
export function speakVernacularText(rawText: string, options: SpeakOptions): boolean {
  if (!isSpeechSynthesisSupported()) {
    options.onError?.('Audio voice readout is not supported by your browser.');
    return false;
  }

  try {
    stopSpeaking();

    const cleanText = cleanTextForSpeech(rawText);
    if (!cleanText) return false;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    activeUtterance = utterance;

    const targetLocale = LANGUAGE_LOCALES[options.language] || 'en-IN';
    utterance.lang = targetLocale;
    utterance.rate = 0.95; // Slightly slower, clear cadence for rural farmers
    utterance.pitch = 1.0;

    // Pick a matching voice if available
    const availableVoices = window.speechSynthesis.getVoices();
    const matchingVoice = availableVoices.find(
      (v) => v.lang.toLowerCase().startsWith(options.language) || v.lang.includes(targetLocale)
    );
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => {
      options.onStart?.();
    };

    utterance.onend = () => {
      activeUtterance = null;
      options.onEnd?.();
    };

    utterance.onerror = (e) => {
      activeUtterance = null;
      // 'canceled' or 'interrupted' is expected when user cancels playback
      if (e.error !== 'canceled' && e.error !== 'interrupted') {
        options.onError?.(e);
      } else {
        options.onEnd?.();
      }
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    console.error('Speech synthesis error:', err);
    options.onError?.(err);
    return false;
  }
}

/**
 * Stops any currently playing speech audio.
 */
export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancellation error
    }
    activeUtterance = null;
  }
}
