/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Dedicated KrishiMitra AI Assistant Page [/assistant]
 * Integrated with full vernacular Voice Assistant capabilities (Speech-to-Text & Text-to-Speech)
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  User,
  Sparkles,
  Send,
  RotateCcw,
  AlertCircle,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  PhoneCall,
  PhoneOff,
  Radio,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ChatMessage } from '../components/assistant/KrishiAssistantModal';
import { matchVoiceIntent } from '../data/voiceIntents.js';
import {
  startVoiceRecognition,
  stopVoiceRecognition,
  speakVernacularText,
  stopSpeaking,
  isSpeechRecognitionSupported,
} from '../utils/voiceAssistant';

export const AssistantPage: React.FC = () => {
  const { language } = useLanguage();

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'page-initial-greeting',
      role: 'assistant',
      content:
        language === 'hi'
          ? 'नमस्ते किसान साथी! मैं कृषि मित्र AI हूँ। आप माइक दबाकर बोल सकते हैं या लिखकर कपास, मूंगफली, गेहूं, धान, टमाटर जैसी फसलों की देखभाल, खाद की मात्रा (NPK), कीट रोकथाम और मौसम संबंधी प्रश्न पूछ सकते हैं।'
          : language === 'gu'
          ? 'નમસ્તે ખેડૂત મિત્ર! હું કૃષિ મિત્ર AI છું. તમે માઇક દબાવીને બોલી શકો છો અથવા લખીને કપાસ, મગફળી, ઘઉં, ડાંગર કે ટામેટામાં ખાતર, દવા અને પાણી વિશે પૂછી શકો છો.'
          : 'Namaste! I am KrishiMitra, your dedicated AI voice & agronomy assistant. Tap the microphone to ask aloud, or type anything about crop cultivation, Integrated Pest Management (IPM), NPK dosage, or weather-resilient irrigation.',
      timestamp: 'Just now',
    },
  ]);

  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Voice State
  const [isListening, setIsListening] = useState<boolean>(false);
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState<string | null>(null);
  const [autoSpeakEnabled, setAutoSpeakEnabled] = useState<boolean>(true);
  const [isVoiceCallMode, setIsVoiceCallMode] = useState<boolean>(false);
  const [liveTranscript, setLiveTranscript] = useState<string>('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const samplePrompts = [
    "What are early signs of Pink Bollworm in cotton?",
    "How to calculate irrigation volume for loamy soil in flowering stage?",
    "Best organic bio-fungicide for Cercospora leaf spot?",
    "When to apply Gypsum in groundnut to prevent empty pods?",
    "Recommended seed rate and spacing for wheat sowing?",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    return () => {
      stopVoiceRecognition();
      stopSpeaking();
    };
  }, []);

  const handleSpeakMessage = (msgId: string, content: string) => {
    if (currentlySpeakingId === msgId) {
      stopSpeaking();
      setCurrentlySpeakingId(null);
      return;
    }

    setCurrentlySpeakingId(msgId);
    speakVernacularText(content, {
      language,
      onStart: () => setCurrentlySpeakingId(msgId),
      onEnd: () => setCurrentlySpeakingId(null),
      onError: () => setCurrentlySpeakingId(null),
    });
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    stopVoiceRecognition();
    stopSpeaking();
    setIsListening(false);
    setCurrentlySpeakingId(null);
    setApiError(null);

    const userMsg: ChatMessage = {
      id: `page-msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setLiveTranscript('');
    setIsLoading(true);

    // Client-side sample answer matching (100% browser-based, zero backend/API required)
    const matched = matchVoiceIntent(text, language);
    const replyContent = matched
      ? matched.reply
      : (language === 'hi'
          ? 'मुझे समझ नहीं आया। कृपया दोबारा पूछें या मौसम, रोग, सिंचाई, फसल देखभाल या मूल्य के बारे में सवाल करें।'
          : language === 'gu'
          ? 'મને સમજાયું નથી. કૃપા કરીને ફરી પ્રયત્ન કરો અથવા હવામાન, રોગ, પિયત, પાક સંભાળ કે કિંમત વિશે પૂછો.'
          : 'I did not understand. Please try again or ask about weather, disease, irrigation, crop care or pricing.');

    const newAsstId = `page-asst-${Date.now()}`;
    const assistantMsg: ChatMessage = {
      id: newAsstId,
      role: 'assistant',
      content: replyContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsLoading(false);

    if (autoSpeakEnabled || isVoiceCallMode) {
      handleSpeakMessage(newAsstId, replyContent);
    }
  };

  const toggleMicListening = () => {
    if (isListening) {
      stopVoiceRecognition();
      setIsListening(false);
      setLiveTranscript('');
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      setApiError('Voice input is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    stopSpeaking();
    setCurrentlySpeakingId(null);
    setIsListening(true);
    setLiveTranscript('');

    const started = startVoiceRecognition({
      language,
      onInterimResult: (transcript) => {
        setLiveTranscript(transcript);
        setInputMessage(transcript);
      },
      onFinalResult: (finalText) => {
        setIsListening(false);
        setLiveTranscript('');
        setInputMessage(finalText);
        if (isVoiceCallMode && finalText.trim().length > 3) {
          handleSendMessage(finalText);
        }
      },
      onError: (err) => {
        setIsListening(false);
        setLiveTranscript('');
        setApiError(err);
      },
      onEnd: () => {
        setIsListening(false);
      },
    });

    if (!started) {
      setIsListening(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold mb-2">
            <Radio className="w-3.5 h-3.5 text-emerald-800 animate-pulse" />
            <span>AI Voice & Agronomy Assistant (Gemini 3.8 Flash)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            KrishiMitra Voice Agronomist
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
            Hands-free vernacular speech guidance for disease diagnostics, balanced NPK dosing, and climate resilience.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Auto Speak Toggle Button */}
          <button
            type="button"
            onClick={() => {
              const nextState = !autoSpeakEnabled;
              setAutoSpeakEnabled(nextState);
              if (!nextState) stopSpeaking();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors border ${
              autoSpeakEnabled
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-white text-stone-600 border-stone-300'
            }`}
            title="Toggle automatic speech readout of answers"
          >
            {autoSpeakEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-700" /> : <VolumeX className="w-3.5 h-3.5 text-stone-400" />}
            <span>Auto-Read {autoSpeakEnabled ? 'ON' : 'OFF'}</span>
          </button>

          {/* Voice Call Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = !isVoiceCallMode;
              setIsVoiceCallMode(next);
              if (next) toggleMicListening();
              else {
                stopVoiceRecognition();
                stopSpeaking();
                setIsListening(false);
              }
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shadow-xs ${
              isVoiceCallMode
                ? 'bg-amber-500 text-stone-950 border border-amber-400'
                : 'bg-emerald-800 hover:bg-emerald-700 text-white'
            }`}
          >
            {isVoiceCallMode ? <PhoneOff className="w-3.5 h-3.5" /> : <PhoneCall className="w-3.5 h-3.5" />}
            <span>{isVoiceCallMode ? 'End Voice Mode' : 'Live Voice Call'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              stopVoiceRecognition();
              setIsListening(false);
              setCurrentlySpeakingId(null);
              setMessages([
                {
                  id: 'page-initial-greeting-reset',
                  role: 'assistant',
                  content: 'Chat session reset. Tap the microphone or type your question.',
                  timestamp: 'Just now',
                },
              ]);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-stone-700 text-xs font-semibold hover:bg-stone-50 transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm flex flex-col h-[650px] overflow-hidden">
        {/* Hands-Free Voice Call Visualizer in Page */}
        {isVoiceCallMode && (
          <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white p-6 border-b border-emerald-800 flex flex-col sm:flex-row items-center justify-between gap-6 shrink-0 shadow-inner">
            <div className="flex items-center gap-5">
              <div className="relative flex items-center justify-center">
                {isListening && (
                  <>
                    <div className="absolute w-20 h-20 rounded-full bg-emerald-400/20 animate-ping" />
                    <div className="absolute w-28 h-28 rounded-full bg-emerald-400/10 animate-pulse" />
                  </>
                )}
                {currentlySpeakingId && (
                  <>
                    <div className="absolute w-20 h-20 rounded-full bg-amber-400/25 animate-ping" />
                    <div className="absolute w-28 h-28 rounded-full bg-amber-400/15 animate-pulse" />
                  </>
                )}
                <button
                  type="button"
                  onClick={toggleMicListening}
                  className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer ${
                    isListening
                      ? 'bg-red-600 text-white ring-4 ring-red-400/50'
                      : currentlySpeakingId
                      ? 'bg-amber-500 text-stone-900 ring-4 ring-amber-400/50'
                      : 'bg-emerald-700 hover:bg-emerald-600 text-white'
                  }`}
                >
                  {isListening ? (
                    <Mic className="w-7 h-7 animate-bounce" />
                  ) : currentlySpeakingId ? (
                    <Volume2 className="w-7 h-7 animate-pulse" />
                  ) : (
                    <Mic className="w-7 h-7" />
                  )}
                </button>
              </div>

              <div>
                <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-300 block">
                  {isListening
                    ? "Listening... Speak in Hindi, Gujarati, or English"
                    : currentlySpeakingId
                    ? "KrishiMitra Speaking Aloud"
                    : isLoading
                    ? "Diagnosing Agronomic Query..."
                    : "Tap Microphone to Speak"}
                </span>
                <p className="text-xs text-emerald-100 mt-1 max-w-md">
                  {liveTranscript ? `"${liveTranscript}"` : "Hands-free field mode: Questions asked via microphone receive spoken audio responses."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsVoiceCallMode(false);
                stopVoiceRecognition();
                stopSpeaking();
              }}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold border border-emerald-600"
            >
              Exit Voice Call
            </button>
          </div>
        )}

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#FAF8F5]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                  <Bot className="w-4 h-4 text-emerald-200" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-xs ${
                  msg.role === 'user'
                    ? 'bg-emerald-800 text-white rounded-tr-xs'
                    : 'bg-white text-stone-800 border border-stone-200 rounded-tl-xs whitespace-pre-wrap'
                }`}
              >
                {msg.content}

                <div className="flex items-center justify-between gap-3 mt-2.5 pt-1.5 border-t border-stone-100">
                  {msg.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => handleSpeakMessage(msg.id, msg.content)}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg transition-colors ${
                        currentlySpeakingId === msg.id
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'text-emerald-800 hover:bg-emerald-50'
                      }`}
                    >
                      {currentlySpeakingId === msg.id ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                          <span>Stop Reading</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Listen (बोलकर सुनें)</span>
                        </>
                      )}
                    </button>
                  )}

                  <div
                    className={`text-[10px] ml-auto ${
                      msg.role === 'user' ? 'text-emerald-200' : 'text-stone-400'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-stone-700 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                  <User className="w-4 h-4 text-stone-200" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-emerald-200 animate-pulse" />
              </div>
              <div className="bg-white border border-stone-200 rounded-2xl p-3.5 shadow-xs flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs text-stone-500 font-medium ml-1">
                  KrishiMitra is generating agronomic advice...
                </span>
              </div>
            </div>
          )}

          {isListening && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-between gap-3 text-red-950 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
                <span className="text-xs font-bold text-red-900">
                  {language === 'hi'
                    ? 'माइक सक्रिय है: अपनी फसल का प्रश्न बोलें...'
                    : language === 'gu'
                    ? 'માઇક ચાલુ છે: તમારો પ્રશ્ન બોલો...'
                    : 'Listening to your speech... Speak clearly'}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleMicListening}
                className="text-xs bg-red-100 hover:bg-red-200 text-red-900 px-3 py-1 rounded-lg font-bold"
              >
                Done
              </button>
            </div>
          )}

          {apiError && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-900 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
                <span>{apiError}</span>
              </div>
              <button
                type="button"
                onClick={() => setApiError(null)}
                className="text-xs font-bold text-red-800 underline"
              >
                Dismiss
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Strip */}
        <div className="px-5 py-2.5 bg-white border-t border-stone-100 flex items-center gap-2 overflow-x-auto text-xs shrink-0">
          <span className="font-bold text-stone-500 whitespace-nowrap">Try asking:</span>
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(p)}
              className="px-3 py-1 bg-[#F5F1EA] hover:bg-emerald-100 text-stone-800 hover:text-emerald-900 rounded-lg whitespace-nowrap transition-colors border border-stone-200 text-xs cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar with Mic Button */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-4 bg-white border-t border-stone-200 flex items-center gap-3 shrink-0"
        >
          {/* Microphone Voice Button */}
          <button
            type="button"
            onClick={toggleMicListening}
            className={`p-3 rounded-2xl transition-all cursor-pointer shrink-0 shadow-xs flex items-center justify-center ${
              isListening
                ? 'bg-red-600 text-white animate-pulse ring-2 ring-red-400'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}
            title={isListening ? "Stop listening" : "Speak question with microphone"}
          >
            {isListening ? (
              <MicOff className="w-5 h-5 text-white" />
            ) : (
              <Mic className="w-5 h-5 text-emerald-700" />
            )}
          </button>

          <input
            ref={inputRef}
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={
              isListening
                ? 'Listening to your voice...'
                : language === 'hi'
                ? 'बोलकर या लिखकर पूछें (जैसे: कपास में कीट रोकथाम, यूरिया की सही मात्रा)...'
                : language === 'gu'
                ? 'બોલીને કે લખીને પૂછો (જેમ કે: કપાસમાં ગુલાબી ઈયળ, ખાતરનો ઉપયોગ)...'
                : 'Speak or type your farming inquiry (e.g. Cotton bollworm control, urea dose, tomato blight)...'
            }
            className={`flex-1 bg-[#FAF8F5] border rounded-2xl px-4 py-3 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 ${
              isListening ? 'border-red-400 ring-2 ring-red-200 bg-red-50/20' : 'border-stone-300'
            }`}
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="px-5 py-3 rounded-2xl bg-emerald-800 text-white font-bold text-xs hover:bg-emerald-700 disabled:opacity-40 transition-colors cursor-pointer flex items-center gap-2 shadow-sm"
          >
            <span>Ask AI</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
