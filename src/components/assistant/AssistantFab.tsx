/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Floating Action Button for quick access to KrishiMitra AI Assistant
 */

import React from 'react';
import { Sparkles, Mic } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface AssistantFabProps {
  onClick: () => void;
}

export const AssistantFab: React.FC<AssistantFabProps> = ({ onClick }) => {
  const { language } = useLanguage();

  const label = {
    en: "Voice & AI Assistant",
    hi: "बोलकर पूछें (AI सहायक)",
    gu: "બોલીને પૂછો (AI સહાયક)",
  }[language] || "Voice & AI Assistant";

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={onClick}
        className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-800 hover:bg-emerald-700 text-white shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95 border-2 border-emerald-500/60 cursor-pointer"
        aria-label="Open KrishiMitra Voice and AI Assistant"
      >
        <div className="w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center group-hover:rotate-12 transition-transform">
          <Mic className="w-3.5 h-3.5 text-emerald-200" />
        </div>
        <span className="text-xs font-extrabold tracking-wide drop-shadow-xs whitespace-nowrap">
          {label}
        </span>
        <div className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
      </button>
    </div>
  );
};
