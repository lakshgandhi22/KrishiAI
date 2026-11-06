/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KrishiMitra - Interactive AI Farming & Voice Assistant Component
 * Supports vernacular speech input (Microphone) and vernacular speech output (Audio Readout)
 * in Hindi, Gujarati, and English.
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  User,
  Sparkles,
  X,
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
import { useLanguage } from '../../context/LanguageContext';
import {
  startVoiceRecognition,
  stopVoiceRecognition,
  speakVernacularText,
  stopSpeaking,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
} from '../../utils/voiceAssistant';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface KrishiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_PROMPT_SUGGESTIONS = {
  en: [
    "How to manage Pink Bollworm in cotton organically?",
    "What is the best irrigation interval for sandy loam soil?",
    "When should I apply first urea top-dressing for wheat?",
    "What causes concentric dark rings on tomato leaves?",
  ],
  hi: [
    "कपास में गुलाबी सुंडी (Pink Bollworm) की रोकथाम कैसे करें?",
    "गेहूं में सीआरआई (CRI) अवस्था पर यूरिया की सही मात्रा क्या है?",
    "टमाटर की फसल में ड्रिप सिंचाई का सही समय क्या है?",
    "मूंगफली में टिक्का रोग (Leaf Spot) का जैविक उपचार बताएं?",
  ],
  gu: [
    "કપાસમાં ગુલાબી ઈયળનું નિયંત્રણ કેવી રીતે કરવું?",
    "ઘઉંમાં પહેલું પિયત (CRI) ક્યારે અને કેટલું આપવું?",
    "ટામેટામાં પાંદડા પર ટપકાંના રોગ માટે કઈ દવાનો છંટકાવ કરવો?",
    "મગફળીમાં કટોકટીના સમયે કેટલું પાણી આપવું?",
  ],
};

export const KrishiAssistantModal: React.FC<KrishiAssistantModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const initialGreetings = {
      en: "Namaste! I am **KrishiMitra**, your AI Voice & Farming Assistant. You can speak or type your question about crops, pests, fertilizers, or irrigation in English, Hindi, or Gujarati.",
      hi: "नमस्ते किसान भाई! मैं **कृषि मित्र** हूँ, आपका AI वॉइस एवं कृषि सहायक। आप माइक दबाकर बोल सकते हैं या लिखकर अपनी फसल, खाद, कीट या सिंचाई के बारे में पूछ सकते हैं।",
      gu: "નમસ્તે ખેડૂત મિત્ર! હું **કૃષિ મિત્ર** છું, તમારો AI અવાજ અને ખેતી સહાયક. આપ માઈક દબાવીને બોલી શકો છો અથવા લખીને પૂછી શકો છો.",
    };
    return [
      {
        id: 'initial-greeting',
        role: 'assistant',
        content: initialGreetings[language] || initialGreetings.en,
        timestamp: 'Just now',
      },
    ];
  });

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

  const suggestions =
    SAMPLE_PROMPT_SUGGESTIONS[language] || SAMPLE_PROMPT_SUGGESTIONS.en;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      stopVoiceRecognition();
      stopSpeaking();
      setIsListening(false);
      setCurrentlySpeakingId(null);
    }
  }, [isOpen, messages]);

  // Clean up voice upon unmount
  useEffect(() => {
    return () => {
      stopVoiceRecognition();
      stopSpeaking();
    };
  }, []);

  if (!isOpen) return null;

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

    // Stop active listening or speaking when sending a new query
    stopVoiceRecognition();
    stopSpeaking();
    setIsListening(false);
    setCurrentlySpeakingId(null);
    setApiError(null);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setLiveTranscript('');
    setIsLoading(true);

    try {
      const history = messages
        .filter((m) => m.id !== 'initial-greeting')
        .slice(-6)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          conversationHistory: history,
          language,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned error status ${res.status}`);
      }

      const data = await res.json();
      const replyContent = data.reply || 'No response generated.';
      const newAsstId = `asst-${Date.now()}`;

      const assistantMsg: ChatMessage = {
        id: newAsstId,
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // Automatically speak the response aloud if voice mode or auto-speak is enabled
      if (autoSpeakEnabled || isVoiceCallMode) {
        handleSpeakMessage(newAsstId, replyContent);
      }
    } catch (err: any) {
      console.error('Error querying assistant API:', err);
      setApiError('Unable to connect to KrishiMitra service. Please verify your connection or try again.');
    } finally {
      setIsLoading(false);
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
        // Automatically send after capturing user voice in voice call mode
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

  const handleReset = () => {
    stopSpeaking();
    stopVoiceRecognition();
    setIsListening(false);
    setCurrentlySpeakingId(null);
    setMessages([
      {
        id: 'initial-greeting-reset',
        role: 'assistant',
        content:
          language === 'hi'
            ? 'चर्चा रीसेट कर दी गई है। माइक दबाकर बोलें या लिखकर पूछें।'
            : language === 'gu'
            ? 'ચર્ચા રીસેટ થઈ ગઈ છે. માઈક દબાવીને બોલો અથવા લખીને પૂછો.'
            : 'Conversation reset. Tap the microphone to speak or type your farming inquiry.',
        timestamp: 'Just now',
      },
    ]);
    setApiError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full sm:max-w-2xl h-[92vh] sm:h-[700px] rounded-t-3xl sm:rounded-3xl border border-stone-200 shadow-2xl flex flex-col overflow-hidden">
        {/* Assistant Header */}
        <div className="bg-emerald-900 text-white px-5 py-3.5 flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 border border-emerald-700 flex items-center justify-center text-emerald-200 shadow-inner">
              <Sparkles className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-base tracking-tight">
                  KrishiMitra AI (कृषि मित्र)
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-700 flex items-center gap-1">
                  <Radio className="w-2.5 h-2.5 text-emerald-300 animate-pulse" />
                  Voice Enabled
                </span>
              </div>
              <p className="text-[11px] text-emerald-200">
                Vernacular Voice & Agronomy AI Assistant (Hindi / Gujarati / English)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Auto Speak Toggle */}
            <button
              type="button"
              onClick={() => {
                const nextState = !autoSpeakEnabled;
                setAutoSpeakEnabled(nextState);
                if (!nextState) stopSpeaking();
              }}
              title={autoSpeakEnabled ? "Auto-speak answers: Enabled" : "Auto-speak answers: Disabled"}
              className={`p-2 rounded-lg text-xs flex items-center gap-1 transition-colors ${
                autoSpeakEnabled
                  ? 'bg-emerald-800 text-emerald-200 border border-emerald-700'
                  : 'text-emerald-400 hover:text-white hover:bg-emerald-800/60'
              }`}
            >
              {autoSpeakEnabled ? (
                <Volume2 className="w-4 h-4 text-emerald-300" />
              ) : (
                <VolumeX className="w-4 h-4 text-emerald-400" />
              )}
            </button>

            {/* Hands-Free Voice Call Mode Toggle */}
            <button
              type="button"
              onClick={() => {
                const next = !isVoiceCallMode;
                setIsVoiceCallMode(next);
                if (next) {
                  toggleMicListening();
                } else {
                  stopVoiceRecognition();
                  stopSpeaking();
                  setIsListening(false);
                }
              }}
              title="Hands-free Voice Call Mode"
              className={`p-2 rounded-lg text-xs flex items-center gap-1 transition-colors ${
                isVoiceCallMode
                  ? 'bg-amber-500 text-stone-950 font-bold border border-amber-400'
                  : 'text-emerald-300 hover:text-white hover:bg-emerald-800'
              }`}
            >
              {isVoiceCallMode ? <PhoneOff className="w-4 h-4" /> : <PhoneCall className="w-4 h-4" />}
            </button>

            {/* Reset Chat */}
            <button
              type="button"
              onClick={handleReset}
              title="Reset Chat"
              className="p-2 rounded-lg text-emerald-300 hover:text-white hover:bg-emerald-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              title="Close Assistant"
              className="p-2 rounded-lg text-emerald-300 hover:text-white hover:bg-emerald-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hands-Free Voice Call Overlay (When Voice Mode is Active) */}
        {isVoiceCallMode && (
          <div className="bg-gradient-to-b from-emerald-950 to-emerald-900 text-white p-6 border-b border-emerald-800 flex flex-col items-center justify-center space-y-4 shrink-0 shadow-inner">
            <div className="relative flex items-center justify-center">
              {/* Animated Voice Wave Rings */}
              {isListening && (
                <>
                  <div className="absolute w-28 h-28 rounded-full bg-emerald-400/20 animate-ping" />
                  <div className="absolute w-36 h-36 rounded-full bg-emerald-400/10 animate-pulse" />
                </>
              )}
              {currentlySpeakingId && (
                <>
                  <div className="absolute w-28 h-28 rounded-full bg-amber-400/25 animate-ping" />
                  <div className="absolute w-36 h-36 rounded-full bg-amber-400/15 animate-pulse" />
                </>
              )}

              <button
                type="button"
                onClick={toggleMicListening}
                className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center shadow-xl cursor-pointer transition-transform active:scale-95 ${
                  isListening
                    ? 'bg-red-600 text-white border-4 border-red-300 ring-4 ring-red-500/50'
                    : currentlySpeakingId
                    ? 'bg-amber-500 text-stone-900 border-4 border-amber-300 ring-4 ring-amber-400/50'
                    : 'bg-emerald-700 text-emerald-100 hover:bg-emerald-600 border-4 border-emerald-500'
                }`}
                title="Tap to speak or listen"
              >
                {isListening ? (
                  <Mic className="w-8 h-8 animate-bounce" />
                ) : currentlySpeakingId ? (
                  <Volume2 className="w-8 h-8 animate-pulse" />
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </button>
            </div>

            <div className="text-center space-y-1">
              <span className="text-xs uppercase tracking-wider font-extrabold text-emerald-300">
                {isListening
                  ? "Listening to your voice..."
                  : currentlySpeakingId
                  ? "KrishiMitra speaking..."
                  : isLoading
                  ? "Analyzing agronomic diagnosis..."
                  : "Tap microphone to speak"}
              </span>
              <p className="text-[11px] text-emerald-200 max-w-sm">
                {liveTranscript
                  ? `"${liveTranscript}"`
                  : language === 'hi'
                  ? 'अपनी भाषा (हिन्दी) में प्रश्न पूछें। उत्तर बोलकर सुनाया जाएगा।'
                  : language === 'gu'
                  ? 'તમારી ભાષા (ગુજરાતી) માં સવાલ બોલો. જવાબ બોલીને અપાશે.'
                  : 'Hands-free voice mode active. Speak in English, Hindi, or Gujarati.'}
              </p>
            </div>
          </div>
        )}

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#FAF8F5]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-emerald-800 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <Bot className="w-4 h-4 text-emerald-200" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                  msg.role === 'user'
                    ? 'bg-emerald-800 text-white rounded-tr-xs'
                    : 'bg-white text-stone-800 border border-stone-200 rounded-tl-xs whitespace-pre-wrap'
                }`}
              >
                {msg.content}

                <div className="flex items-center justify-between gap-3 mt-2 pt-1 border-t border-stone-100">
                  {/* Vernacular Audio Readout Button */}
                  {msg.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => handleSpeakMessage(msg.id, msg.content)}
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md transition-colors ${
                        currentlySpeakingId === msg.id
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'text-emerald-800 hover:bg-emerald-50'
                      }`}
                      title={currentlySpeakingId === msg.id ? "Stop reading" : "Read aloud (Vernacular Voice)"}
                    >
                      {currentlySpeakingId === msg.id ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                          <span>Stop Audio</span>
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
                <div className="w-7 h-7 rounded-lg bg-stone-700 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <User className="w-4 h-4 text-stone-200" />
                </div>
              )}
            </div>
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-800 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-emerald-200 animate-pulse" />
              </div>
              <div className="bg-white border border-stone-200 rounded-2xl p-3 shadow-xs rounded-tl-xs flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs text-stone-500 font-medium ml-1">
                  KrishiMitra is synthesizing agronomic response...
                </span>
              </div>
            </div>
          )}

          {/* Live Mic Listening Pulse Indicator */}
          {isListening && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-between gap-3 text-red-950 animate-pulse">
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
                <span className="text-xs font-bold text-red-900">
                  {language === 'hi'
                    ? 'माइक चालू है: बोलिए किसान भाई...'
                    : language === 'gu'
                    ? 'માઇક ચાલુ છે: બોલો ખેડૂત મિત્ર...'
                    : 'Listening... Speak your crop query now'}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleMicListening}
                className="text-xs bg-red-100 hover:bg-red-200 text-red-900 px-2.5 py-1 rounded-lg font-bold"
              >
                Done
              </button>
            </div>
          )}

          {/* Error Message */}
          {apiError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-900 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
                <span>{apiError}</span>
              </div>
              <button
                type="button"
                onClick={() => setApiError(null)}
                className="text-[10px] font-bold text-red-800 underline"
              >
                Dismiss
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Question Prompts */}
        <div className="px-4 py-2 bg-white border-t border-stone-100 flex items-center gap-1.5 overflow-x-auto text-[11px] text-stone-600 shrink-0">
          <span className="font-bold text-stone-500 whitespace-nowrap">Suggested:</span>
          {suggestions.map((sug, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(sug)}
              className="px-2.5 py-1 bg-[#F5F1EA] hover:bg-emerald-100 text-stone-800 hover:text-emerald-900 rounded-lg whitespace-nowrap transition-colors border border-stone-200 text-[11px] cursor-pointer"
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Input Bar with Vernacular Microphone Button */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 bg-white border-t border-stone-200 flex items-center gap-2 shrink-0"
        >
          {/* Vernacular Mic Voice Input Button */}
          <button
            type="button"
            onClick={toggleMicListening}
            className={`p-2.5 rounded-xl transition-all cursor-pointer shrink-0 shadow-xs flex items-center justify-center ${
              isListening
                ? 'bg-red-600 text-white animate-pulse ring-2 ring-red-400'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}
            title={isListening ? "Stop listening" : "Speak your question (Voice Input)"}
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
                ? 'बोलकर या लिखकर पूछें (जैसे: कपास में कीट, गेहूं में खाद)...'
                : language === 'gu'
                ? 'બોલીને કે લખીને પૂછો (જેમ કે: કપાસમાં રોગ, ઘઉંમાં ખાતર)...'
                : 'Speak or type your farming inquiry...'
            }
            className={`flex-1 bg-[#FAF8F5] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 ${
              isListening ? 'border-red-400 ring-2 ring-red-200 bg-red-50/20' : 'border-stone-300'
            }`}
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="p-2.5 rounded-xl bg-emerald-800 text-white hover:bg-emerald-700 disabled:opacity-40 transition-colors cursor-pointer shrink-0 shadow-xs"
            title="Send inquiry"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Footer Voice Guidance Notice */}
        <div className="bg-[#FAF8F5] px-4 py-1.5 flex items-center justify-between text-[10px] text-stone-500 border-t border-stone-200">
          <span>AI output is educational guidance. Confirm doses with local KVK.</span>
          <span className="font-semibold text-emerald-800 hidden sm:inline">
            Voice Mode: Hindi (हिन्दी) • Gujarati (ગુજરાતી) • English
          </span>
        </div>
      </div>
    </div>
  );
};
