/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Graceful SVG/CSS Fallback when WebGL is unavailable or user prefers reduced motion
 */

import React from 'react';

interface WebGlFallbackProps {
  type: 'farm' | 'weather' | 'irrigation' | 'leaf';
  title?: string;
  subtext?: string;
}

export const WebGlFallback: React.FC<WebGlFallbackProps> = ({ type, title, subtext }) => {
  return (
    <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#E8F5E9] to-[#F1F8E9] rounded-2xl border border-emerald-200 text-center select-none">
      {type === 'farm' && (
        <svg viewBox="0 0 200 140" className="w-36 h-28 mb-3 text-emerald-700 drop-shadow-sm" fill="none" stroke="currentColor">
          <circle cx="150" cy="35" r="14" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
          <path d="M40 40 Q55 25 75 35 Q95 20 110 35 Q125 45 110 55 L50 55 Q35 50 40 40 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Farm beds */}
          <polygon points="20,120 70,80 130,80 80,120" fill="#795548" />
          <polygon points="75,120 125,80 185,80 135,120" fill="#6D4C41" />
          {/* Crop plants */}
          <path d="M45 105 Q50 95 55 105 M50 100 Q45 92 40 96" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" />
          <path d="M60 98 Q65 88 70 98 M65 93 Q60 85 55 89" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" />
          <path d="M100 105 Q105 95 110 105 M105 100 Q100 92 95 96" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" />
          <path d="M115 98 Q120 88 125 98 M120 93 Q115 85 110 89" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {type === 'weather' && (
        <svg viewBox="0 0 200 140" className="w-36 h-28 mb-3" fill="none">
          <circle cx="90" cy="55" r="22" fill="#F59E0B" />
          <path d="M70 75 Q85 55 110 65 Q135 50 150 70 Q165 85 145 95 L80 95 Q60 90 70 75 Z" fill="#94A3B8" />
          <line x1="85" y1="105" x2="78" y2="120" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="105" y1="105" x2="98" y2="120" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="125" y1="105" x2="118" y2="120" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {type === 'irrigation' && (
        <svg viewBox="0 0 200 140" className="w-36 h-28 mb-3" fill="none">
          <polygon points="40,110 100,130 160,110 100,90" fill="#5D4037" />
          <polygon points="40,110 40,80 100,100 100,130" fill="#4E342E" />
          <polygon points="160,110 160,80 100,100 100,130" fill="#3E2723" />
          {/* Water table */}
          <polygon points="40,95 100,115 160,95 100,75" fill="#0284C7" fillOpacity="0.6" />
          {/* Plant */}
          <path d="M100 85 L100 45 M100 60 Q80 50 75 35 M100 55 Q120 45 125 30" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {type === 'leaf' && (
        <svg viewBox="0 0 200 140" className="w-36 h-28 mb-3" fill="none">
          <path d="M100 20 C150 40 160 90 100 125 C40 90 50 40 100 20 Z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="2" />
          <path d="M100 20 L100 125" stroke="#1B5E20" strokeWidth="1.5" />
          <path d="M100 50 Q120 60 135 65 M100 70 Q120 80 135 85 M100 50 Q80 60 65 65 M100 70 Q80 80 65 85" stroke="#1B5E20" strokeWidth="1.2" />
          {/* Lesion spot */}
          <circle cx="120" cy="70" r="7" fill="#8D6E63" stroke="#5D4037" strokeWidth="1.5" />
          <circle cx="118" cy="69" r="3" fill="#D7CCC8" />
        </svg>
      )}

      <div className="text-xs font-semibold text-emerald-900 tracking-wide uppercase">
        {title || "Interactive 3D Visualisation"}
      </div>
      <div className="text-[11px] text-stone-600 max-w-xs mt-1">
        {subtext || "Low-poly procedural demonstration graphic for low-bandwidth devices."}
      </div>
    </div>
  );
};
