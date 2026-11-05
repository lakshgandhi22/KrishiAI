/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * About & Terms Page [/about]
 * Requirements:
 * - Short founder note ("KrishiAI is an early-stage concept built by a B.Tech student")
 * - The four planned features
 * - Short disclaimer that advice is informational and not a replacement for a qualified agriculture officer
 */

import React from 'react';
import { User, ShieldAlert, Cpu, Award, ExternalLink, CheckCircle } from 'lucide-react';
import { ABOUT_TERMS_DATA } from '../data/sampleData';
import { useLanguage } from '../context/LanguageContext';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header Introduction */}
      <div className="space-y-3 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold">
          <Award className="w-3.5 h-3.5" />
          <span>Academic College Engineering Capstone</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
          About KrishiAI & Project Terms
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-3xl">
          {ABOUT_TERMS_DATA.projectMission}
        </p>
      </div>

      {/* Founder Note Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-800 text-white flex items-center justify-center font-bold text-lg shadow-xs">
            <User className="w-6 h-6 text-emerald-200" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Student Concept & Motivation
            </span>
            <h2 className="text-xl font-extrabold text-stone-900">
              Founder & Academic Prototype Note
            </h2>
          </div>
        </div>

        <blockquote className="text-stone-700 text-sm sm:text-base leading-relaxed bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200 italic">
          "{ABOUT_TERMS_DATA.founderNote}"
        </blockquote>

        <p className="text-xs text-stone-600 leading-relaxed">
          Developed to demonstrate how high-performance WebGL graphics and interactive rule engines can run seamlessly in mobile web browsers without heavy server dependencies, providing immediate utility to rural agricultural extension workers.
        </p>
      </div>

      {/* Four Planned Features */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-800" />
            <span>Four Planned Architecture Horizons (Roadmap)</span>
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Planned technological evolution beyond this front-end demonstration prototype
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ABOUT_TERMS_DATA.plannedFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-2 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-sm text-stone-900">
                  {feature.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed mt-2">
                  {feature.description}
                </p>
              </div>
              <div className="pt-3 border-t border-stone-100 flex items-center gap-1.5 text-[11px] text-emerald-800 font-semibold">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Planned Milestone Phase</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Architecture Overview */}
      <div className="bg-[#FAF8F5] rounded-3xl p-6 border border-stone-300 space-y-4">
        <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
          Technical Specification & Zero-Sensor Architecture
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="bg-white p-3 rounded-xl border border-stone-200">
            <span className="text-stone-500 block">Frontend Framework</span>
            <span className="font-bold text-stone-900 block mt-0.5">React 18 + Vite</span>
          </div>
          <div className="bg-white p-3 rounded-xl border border-stone-200">
            <span className="text-stone-500 block">3D Graphics Engine</span>
            <span className="font-bold text-stone-900 block mt-0.5">Three.js + R3F</span>
          </div>
          <div className="bg-white p-3 rounded-xl border border-stone-200">
            <span className="text-stone-500 block">Client Routing</span>
            <span className="font-bold text-stone-900 block mt-0.5">HashRouter (No 404)</span>
          </div>
          <div className="bg-white p-3 rounded-xl border border-stone-200">
            <span className="text-stone-500 block">Data Mode</span>
            <span className="font-bold text-stone-900 block mt-0.5">100% Static Demo</span>
          </div>
        </div>
        <p className="text-[11px] text-stone-500">
          Built specifically to run without cloud databases, API keys, sensor hardware, or paid backend services. Fully compatible with static hosts including Vercel, Netlify, and GitHub Pages.
        </p>
      </div>

      {/* Official Legal & Agronomic Disclaimer */}
      <div className="bg-amber-50 rounded-3xl p-6 sm:p-7 border border-amber-300 text-amber-950 space-y-3">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-amber-800 shrink-0" />
          <h2 className="text-base font-bold text-amber-900">
            Regulatory & Agricultural Disclaimer
          </h2>
        </div>
        <p className="text-xs leading-relaxed text-amber-900">
          {ABOUT_TERMS_DATA.disclaimer}
        </p>
        <div className="pt-2 flex flex-wrap gap-4 text-[11px] text-amber-800 font-medium">
          <span>• Demonstration use only</span>
          <span>• Always consult your local KVK Agronomist</span>
          <span>• Adhere strictly to CIBRC pesticide safety guidelines</span>
        </div>
      </div>
    </div>
  );
};
