/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * useSpeech Hook
 * Encapsulates the browser Web Speech API (SpeechRecognition and SpeechSynthesis)
 * for English (en-IN), Hindi (hi-IN), and Gujarati (gu-IN).
 * Purely client-side with 0 external API calls or keys.
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { VOICE_TRANSLATIONS } from '../data/voiceTranslations.js';

// Clean text for natural speech readout
function cleanSpeechText(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/_(.*?)_/g, '$1')
    .replace(/^#+\s+/gm, '')
    .replace(/^\s*[-*•]\s+/gm, ', ')
    .replace(/^\s*\d+\.\s+/gm, ', ')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/[\[\]]/g, '')
    .replace(/\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function useSpeech(selectedLang = 'en') {
  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'listening' | 'thinking' | 'speaking'
  const [error, setError] = useState(null);
  const [hasVoiceForLang, setHasVoiceForLang] = useState(true);

  const recognitionRef = useRef(null);
  const utteranceRef = useRef(null);
  const availableVoicesRef = useRef([]);

  // Check browser capabilities
  useEffect(() => {
    const SpeechRecognitionClass =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    setIsSupported(Boolean(SpeechRecognitionClass));

    // Load available voices
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const updateVoices = () => {
        availableVoicesRef.current = window.speechSynthesis.getVoices();
      };
      updateVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = updateVoices;
      }
    }
  }, []);

  // Update voice availability when selected language changes
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setHasVoiceForLang(false);
      return;
    }

    const langConfig = VOICE_TRANSLATIONS[selectedLang] || VOICE_TRANSLATIONS.en;
    const targetCode = langConfig.langCode.toLowerCase();
    const shortCode = selectedLang.toLowerCase();

    const voices = availableVoicesRef.current.length > 0
      ? availableVoicesRef.current
      : window.speechSynthesis.getVoices();

    availableVoicesRef.current = voices;

    if (voices.length > 0) {
      const found = voices.some((v) => {
        const vl = v.lang.toLowerCase();
        return vl.startsWith(shortCode) || vl.includes(targetCode);
      });
      // In many desktop browsers (like Linux Chrome/Firefox), Indic voices might not be bundled.
      // We set hasVoiceForLang accordingly to inform the user gracefully.
      setHasVoiceForLang(found);
    } else {
      // If voices list is empty or delayed, default to true to allow attempt
      setHasVoiceForLang(true);
    }
  }, [selectedLang]);

  // Stop speaking
  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setIsSpeaking(false);
    if (status === 'speaking') {
      setStatus('idle');
    }
  }, [status]);

  // Stop listening
  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
    if (status === 'listening') {
      setStatus('idle');
    }
  }, [status]);

  // Clean up when language changes or unmounts
  useEffect(() => {
    stopListening();
    stopSpeaking();
    setError(null);
    setTranscript('');
    setStatus('idle');
  }, [selectedLang, stopListening, stopSpeaking]);

  // Start listening to microphone
  const startListening = useCallback(
    (langCode, onFinalTranscript) => {
      const SpeechRecognitionClass =
        typeof window !== 'undefined' &&
        (window.SpeechRecognition || window.webkitSpeechRecognition);

      if (!SpeechRecognitionClass) {
        const t = VOICE_TRANSLATIONS[selectedLang] || VOICE_TRANSLATIONS.en;
        setError(t.noSpeechRecognition);
        return false;
      }

      stopSpeaking();
      stopListening();
      setError(null);
      setTranscript('');
      setStatus('listening');
      setIsListening(true);

      try {
        const recognition = new SpeechRecognitionClass();
        recognitionRef.current = recognition;

        const langConfig = VOICE_TRANSLATIONS[langCode] || VOICE_TRANSLATIONS.en;
        recognition.lang = langConfig.langCode;
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        let finalResult = '';

        recognition.onresult = (event) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const res = event.results[i];
            if (res.isFinal) {
              finalResult += res[0].transcript;
            } else {
              interim += res[0].transcript;
            }
          }

          const currentText = finalResult || interim;
          setTranscript(currentText);

          if (finalResult && onFinalTranscript) {
            setStatus('thinking');
            onFinalTranscript(finalResult);
          }
        };

        recognition.onerror = (event) => {
          setIsListening(false);
          recognitionRef.current = null;
          const t = VOICE_TRANSLATIONS[selectedLang] || VOICE_TRANSLATIONS.en;

          if (event.error === 'not-allowed' || event.error === 'permission-denied') {
            setError(t.micDenied);
          } else if (event.error === 'no-speech') {
            setError(t.noSpeechDetected);
          } else if (event.error === 'network') {
            setError(t.networkError);
          } else if (event.error !== 'aborted') {
            setError(t.networkError);
          }
          setStatus('idle');
        };

        recognition.onend = () => {
          setIsListening(false);
          recognitionRef.current = null;
          if (status === 'listening') {
            setStatus('idle');
          }
        };

        recognition.start();
        return true;
      } catch (err) {
        console.warn('SpeechRecognition start error:', err);
        setIsListening(false);
        recognitionRef.current = null;
        setStatus('idle');
        const t = VOICE_TRANSLATIONS[selectedLang] || VOICE_TRANSLATIONS.en;
        setError(t.noSpeechDetected);
        return false;
      }
    },
    [selectedLang, status, stopListening, stopSpeaking]
  );

  // Speak text aloud using SpeechSynthesis
  const speak = useCallback(
    (textToSpeak, langCode, onEnd) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return false;
      }

      stopSpeaking();

      const cleaned = cleanSpeechText(textToSpeak);
      if (!cleaned) return false;

      const langConfig = VOICE_TRANSLATIONS[langCode] || VOICE_TRANSLATIONS.en;
      const targetCode = langConfig.langCode;
      const shortCode = langCode || 'en';

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utteranceRef.current = utterance;
      utterance.lang = targetCode;
      utterance.rate = 0.95; // slightly relaxed rate for clarity
      utterance.pitch = 1.0;

      // Match voice for the target language
      const voices = availableVoicesRef.current.length > 0
        ? availableVoicesRef.current
        : window.speechSynthesis.getVoices();

      const matchingVoice = voices.find((v) => {
        const vl = v.lang.toLowerCase();
        return vl === targetCode.toLowerCase() || vl.startsWith(shortCode);
      });

      if (matchingVoice) {
        utterance.voice = matchingVoice;
        setHasVoiceForLang(true);
      } else {
        // If device has no voice for this specific language
        const isDeviceSupported = voices.some((v) => v.lang.toLowerCase().startsWith(shortCode));
        setHasVoiceForLang(isDeviceSupported);
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setStatus('speaking');
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setStatus('idle');
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        setIsSpeaking(false);
        setStatus('idle');
        // 'canceled' or 'interrupted' is expected on manual stop
        if (e.error !== 'canceled' && e.error !== 'interrupted') {
          console.warn('SpeechSynthesis error:', e);
        }
      };

      try {
        window.speechSynthesis.speak(utterance);
        return true;
      } catch (err) {
        console.warn('Failed to invoke window.speechSynthesis.speak:', err);
        setIsSpeaking(false);
        setStatus('idle');
        return false;
      }
    },
    [stopSpeaking]
  );

  return {
    isSupported,
    isListening,
    isSpeaking,
    transcript,
    status,
    error,
    setError,
    setStatus,
    hasVoiceForLang,
    startListening,
    stopListening,
    speak,
    stopSpeaking
  };
}
