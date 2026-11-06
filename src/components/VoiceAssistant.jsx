/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KrishiAI Voice Assistant Component
 * Floating bottom-right 64px button and accessible vernacular chat panel / mobile bottom-sheet.
 * Uses only browser Web Speech API (SpeechRecognition & SpeechSynthesis).
 * 100% client-side, zero backend or API keys required.
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mic,
  MicOff,
  Volume2,
  Square,
  Send,
  X,
  RotateCcw,
  AlertCircle,
  HelpCircle,
  Globe,
  Radio,
  Check
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { VOICE_TRANSLATIONS } from '../data/voiceTranslations.js';
import { matchVoiceIntent } from '../data/voiceIntents.js';
import { useSpeech } from '../hooks/useSpeech.js';

export const VoiceAssistant = () => {
  const navigate = useNavigate();
  const { language: siteLanguage, setLanguage: setSiteLanguage } = useLanguage();

  // Assistant's own language selector (defaults to site language)
  const [assistantLang, setAssistantLang] = useState(siteLanguage || 'en');
  const [isOpen, setIsOpen] = useState(false);
  const [typedInput, setTypedInput] = useState('');
  const [lastUserQuery, setLastUserQuery] = useState('');
  const [assistantReply, setAssistantReply] = useState('');
  const [hasInteracted, setHasInteracted] = useState(false);

  // Sync assistant language with site language when site language changes
  useEffect(() => {
    if (siteLanguage) {
      setAssistantLang(siteLanguage);
    }
  }, [siteLanguage]);

  const t = VOICE_TRANSLATIONS[assistantLang] || VOICE_TRANSLATIONS.en;

  const {
    isSupported,
    isListening,
    isSpeaking,
    transcript,
    status,
    error,
    setError,
    hasVoiceForLang,
    startListening,
    stopListening,
    speak,
    stopSpeaking
  } = useSpeech(assistantLang);

  const panelRef = useRef(null);
  const textInputRef = useRef(null);

  // Stop speech/listening when closing or unmounting
  useEffect(() => {
    if (!isOpen) {
      stopListening();
      stopSpeaking();
    }
  }, [isOpen, stopListening, stopSpeaking]);

  // Handle switching language in assistant
  const handleLanguageChange = (newLang) => {
    stopListening();
    stopSpeaking();
    setAssistantLang(newLang);
    setSiteLanguage(newLang);
    setError(null);
  };

  // Process a user query (spoken or typed)
  const handleProcessQuery = (queryText) => {
    const cleanQuery = (queryText || '').trim();
    if (!cleanQuery) return;

    setHasInteracted(true);
    setLastUserQuery(cleanQuery);
    setTypedInput('');
    stopListening();
    stopSpeaking();

    // Find best intent via keyword scoring
    const matched = matchVoiceIntent(cleanQuery, assistantLang);

    if (matched) {
      setAssistantReply(matched.reply);
      // Automatically speak the reply aloud
      speak(matched.reply, assistantLang);

      // If intent involves page navigation, execute after brief cue
      if (matched.navigateTo) {
        navigate(matched.navigateTo);
      }
    } else {
      // Fallback message
      const fallback = t.fallbackReply;
      setAssistantReply(fallback);
      speak(fallback, assistantLang);
    }
  };

  // Big Central Microphone Button Click
  const handleBigMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking();
      startListening(assistantLang, (finalTranscript) => {
        handleProcessQuery(finalTranscript);
      });
    }
  };

  // Re-read current reply
  const handleListenAgain = () => {
    if (assistantReply) {
      speak(assistantReply, assistantLang);
    }
  };

  // Reset conversation view
  const handleClear = () => {
    stopSpeaking();
    stopListening();
    setLastUserQuery('');
    setAssistantReply('');
    setHasInteracted(false);
    setError(null);
  };

  return (
    <>
      {/* 1. Floating Bottom-Right Microphone Button (Always at least 64px) */}
      <div className="fixed bottom-6 right-6 z-40 print:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`relative group w-16 h-16 min-w-[64px] min-h-[64px] rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white flex items-center justify-center shadow-2xl transition-all duration-300 cursor-pointer border-3 border-emerald-300/40 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 ${
            isListening ? 'ring-4 ring-red-500/80 animate-pulse' : ''
          }`}
          aria-label={t.floatingButtonLabel}
          title={isOpen ? t.close : t.floatingButtonLabel}
        >
          {/* Pulsing glow ring when listening */}
          {isListening && (
            <>
              <span className="absolute -inset-2 rounded-full bg-red-500/30 animate-ping pointer-events-none" />
              <span className="absolute -inset-1 rounded-full bg-red-400/40 animate-pulse pointer-events-none" />
            </>
          )}

          {isSpeaking && (
            <span className="absolute -inset-1 rounded-full bg-amber-400/40 animate-pulse pointer-events-none" />
          )}

          {isOpen ? (
            <X className="w-8 h-8 text-white stroke-[2.5]" />
          ) : isListening ? (
            <Mic className="w-8 h-8 text-white animate-bounce stroke-[2.5]" />
          ) : (
            <Mic className="w-8 h-8 text-white stroke-[2.5] group-hover:scale-110 transition-transform" />
          )}

          {/* Accessibility label badge for farmers */}
          <span className="sr-only">{t.floatingButtonLabel}</span>
        </button>
      </div>

      {/* 2. Interactive Voice Assistant Panel (Bottom Sheet on Mobile, Floating Card on Desktop) */}
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.title}
          className="fixed inset-x-0 bottom-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[460px] max-h-[90vh] sm:max-h-[700px] z-50 bg-[#FAF8F5] text-stone-900 border-t sm:border border-stone-300 rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          {/* Header Bar */}
          <div className="bg-[#2E7D32] text-white px-5 py-4 flex items-center justify-between shrink-0 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <Mic className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-extrabold text-base tracking-tight leading-tight">
                  {t.title}
                </h2>
                <p className="text-[11px] text-emerald-100 font-medium">
                  {t.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClear}
                title={t.clear}
                className="p-2 rounded-xl text-emerald-100 hover:text-white hover:bg-white/10 transition-colors"
                aria-label={t.clear}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title={t.close}
                className="p-2 rounded-xl text-emerald-100 hover:text-white hover:bg-white/10 transition-colors"
                aria-label={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Language Switcher Bar inside Assistant */}
          <div className="bg-[#EFE9DF] px-4 py-2 border-b border-stone-200 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-1.5 text-stone-600 font-bold">
              <Globe className="w-3.5 h-3.5 text-emerald-800" />
              <span>Language:</span>
            </div>
            <div className="flex items-center gap-1">
              {[
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिन्दी' },
                { code: 'gu', label: 'ગુજરાતી' }
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                    assistantLang === lang.code
                      ? 'bg-[#2E7D32] text-white shadow-xs'
                      : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-300'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Content Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Friendly Status Indicator */}
            <div className="flex items-center justify-center">
              <div
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  isListening
                    ? 'bg-red-100 text-red-900 border border-red-300 animate-pulse'
                    : isSpeaking
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : status === 'thinking'
                    ? 'bg-blue-100 text-blue-900 border border-blue-300'
                    : 'bg-emerald-100 text-emerald-950 border border-emerald-300'
                }`}
              >
                <Radio
                  className={`w-3.5 h-3.5 ${
                    isListening ? 'text-red-700 animate-ping' : isSpeaking ? 'text-amber-700 animate-spin' : 'text-emerald-700'
                  }`}
                />
                <span>
                  {isListening
                    ? t.listening
                    : isSpeaking
                    ? t.speaking
                    : status === 'thinking'
                    ? t.thinking
                    : t.idle}
                </span>
              </div>
            </div>

            {/* Error Banners */}
            {error && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-900 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <div className="flex-1 font-medium leading-relaxed">{error}</div>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="text-red-700 hover:text-red-900 font-bold text-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {!isSupported && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <span className="font-medium leading-relaxed">{t.noSpeechRecognition}</span>
              </div>
            )}

            {!hasVoiceForLang && (
              <div className="p-3 rounded-2xl bg-stone-100 border border-stone-200 text-xs text-stone-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                <span>{t.noVoiceInstalled}</span>
              </div>
            )}

            {/* Big "Tap & Speak" Center Microphone Button (Designed for users who cannot read well) */}
            <div className="flex flex-col items-center justify-center py-2 space-y-3">
              <button
                type="button"
                onClick={handleBigMicClick}
                disabled={!isSupported}
                className={`relative group w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center shadow-xl cursor-pointer transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                  isListening
                    ? 'bg-red-600 text-white ring-8 ring-red-400/40 animate-pulse'
                    : isSpeaking
                    ? 'bg-amber-500 text-stone-950 ring-6 ring-amber-300'
                    : 'bg-[#2E7D32] hover:bg-[#1B5E20] text-white ring-6 ring-emerald-200'
                }`}
                title={t.tapToSpeak}
                aria-label={t.tapToSpeakBig}
              >
                {isListening ? (
                  <MicOff className="w-10 h-10 sm:w-12 sm:h-12 animate-bounce" />
                ) : isSpeaking ? (
                  <Volume2 className="w-10 h-10 sm:w-12 sm:h-12 animate-pulse" />
                ) : (
                  <Mic className="w-10 h-10 sm:w-12 sm:h-12 group-hover:scale-110 transition-transform" />
                )}
              </button>

              <span className="text-sm font-extrabold text-stone-800 tracking-tight text-center">
                {isListening ? t.listening : t.tapToSpeakBig}
              </span>
            </div>

            {/* Live Transcript / What User Said */}
            {(transcript || lastUserQuery) && (
              <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                  {t.youSaid}
                </span>
                <p className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                  "{transcript || lastUserQuery}"
                </p>
              </div>
            )}

            {/* Assistant's Spoken Reply (Large, readable, high contrast) */}
            {assistantReply && (
              <div className="bg-[#EBF3EC] p-5 rounded-2xl border-2 border-emerald-300 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#2E7D32] uppercase tracking-wider flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#2E7D32]" />
                    {t.assistantSaid}
                  </span>
                  {isSpeaking && (
                    <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 animate-pulse">
                      Playing audio...
                    </span>
                  )}
                </div>

                <p className="text-base sm:text-lg font-extrabold text-stone-900 leading-relaxed whitespace-pre-line">
                  {assistantReply}
                </p>

                {/* Speech Control Buttons: Listen Again & Stop */}
                <div className="flex items-center gap-2 pt-2 border-t border-emerald-200">
                  <button
                    type="button"
                    onClick={handleListenAgain}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{t.listenAgain}</span>
                  </button>

                  <button
                    type="button"
                    onClick={stopSpeaking}
                    disabled={!isSpeaking}
                    className="py-2.5 px-4 rounded-xl bg-stone-200 hover:bg-stone-300 disabled:opacity-40 text-stone-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>{t.stopSpeaking}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Suggested Spoken Phrases to Try */}
            {!hasInteracted && (
              <div className="bg-white p-4 rounded-2xl border border-stone-200 space-y-2.5">
                <span className="text-xs font-bold text-stone-600 block">
                  {t.sampleSuggestionsHeading}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {t.sampleSuggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleProcessQuery(suggestion)}
                      className="px-3 py-1.5 bg-[#FAF8F5] hover:bg-emerald-100 text-stone-800 hover:text-emerald-950 border border-stone-200 rounded-xl text-xs font-medium transition-all text-left cursor-pointer"
                    >
                      🗣️ "{suggestion}"
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Text Box for Typing instead of speaking */}
          <div className="p-3 bg-white border-t border-stone-200 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleProcessQuery(typedInput);
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={textInputRef}
                type="text"
                value={typedInput}
                onChange={(e) => setTypedInput(e.target.value)}
                placeholder={t.inputPlaceholder}
                className="flex-1 bg-[#FAF8F5] border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
              />
              <button
                type="submit"
                disabled={!typedInput.trim()}
                className="px-4 py-2.5 bg-[#2E7D32] hover:bg-[#1B5E20] disabled:opacity-40 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
              >
                <span>{t.send}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Required Regulatory Demo Notice & Privacy Line */}
            <div className="mt-2.5 pt-2 border-t border-stone-100 space-y-1 text-center">
              <p className="text-[10px] text-amber-900 font-semibold leading-tight">
                {t.demoNote}
              </p>
              <p className="text-[9px] text-stone-400">
                {t.privacyNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
