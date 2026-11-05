/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Home Page [/]
 * Features:
 * - 3D Farm Hero scene with rotating low-poly field, crops, sun, cloud, and rain
 * - One-line value proposition: "Practical farm advice in your members' hands"
 * - "Open Farmer Dashboard" and "Open FPO Dashboard" primary buttons
 * - The four core features as cards with clear routes and badges
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Bug, CloudRain, Droplets, Calendar, ArrowRight, ShieldCheck, Users, Smartphone } from 'lucide-react';
import { FarmHeroScene } from '../components/3d/FarmHeroScene';
import { HOME_PILLARS } from '../data/sampleData';
import { useLanguage } from '../context/LanguageContext';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bug':
        return <Bug className="w-5 h-5 text-emerald-700" />;
      case 'CloudRain':
        return <CloudRain className="w-5 h-5 text-blue-700" />;
      case 'Droplets':
        return <Droplets className="w-5 h-5 text-cyan-700" />;
      case 'Calendar':
        return <Calendar className="w-5 h-5 text-amber-700" />;
      default:
        return <Smartphone className="w-5 h-5 text-emerald-700" />;
    }
  };

  return (
    <div className="space-y-12 sm:space-y-16 py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section: 2-Column Split (Value Proposition & 3D Interactive Farm) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Typography & CTAs */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-900 border border-emerald-300 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>AgriTech College Concept Prototype</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-[1.15] text-balance">
            {t.heroValueProp}
          </h1>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
            {t.heroSubtext}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <Link
              to="/farmer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-800 text-white font-bold text-sm hover:bg-emerald-700 transition-colors shadow-sm group"
            >
              <span>{t.openFarmerDash}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/fpo"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-stone-300 text-stone-800 font-bold text-sm hover:bg-stone-50 transition-colors shadow-xs"
            >
              <Users className="w-4 h-4 text-emerald-800" />
              <span>{t.openFpoDash}</span>
            </Link>
          </div>

          {/* Key Trust & Accessibility Signals */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-stone-200 text-stone-600 text-xs">
            <div>
              <div className="font-bold text-stone-900 text-sm">3D WebGL</div>
              <div>Interactive & low-poly</div>
            </div>
            <div>
              <div className="font-bold text-stone-900 text-sm">3 Vernaculars</div>
              <div>English, हिन्दी, ગુજ</div>
            </div>
            <div>
              <div className="font-bold text-stone-900 text-sm">Zero API Keys</div>
              <div>Self-contained static demo</div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Farm Field Canvas */}
        <div className="lg:col-span-6">
          <div className="bg-white p-2 rounded-3xl border border-stone-200 shadow-md">
            <FarmHeroScene />
            <div className="px-3 py-2 flex items-center justify-between text-xs text-stone-500">
              <span className="font-medium">Procedural 3D Crop Field</span>
              <span className="text-[11px] bg-stone-100 px-2 py-0.5 rounded text-stone-600">Sample rendering</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Four Core Pillars Section */}
      <section className="space-y-6 pt-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            {t.featuresHeading}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-1">
            {t.featuresSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOME_PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              to={pillar.route}
              className="group bg-white rounded-2xl p-5 border border-stone-200 hover:border-emerald-600 transition-all hover:shadow-md flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                    {getPillarIcon(pillar.icon)}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="font-bold text-base text-stone-900 group-hover:text-emerald-800 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-xs text-stone-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-800 group-hover:text-emerald-900">
                <span>Explore tool</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Prototype Mission Banner */}
      <section className="bg-gradient-to-r from-emerald-900 to-stone-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold tracking-wide uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>FPO Cooperative Empowerment</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Designed for 500+ Member Farmer Cooperatives Across Rural India
          </h2>
          <p className="text-sm text-stone-300 leading-relaxed">
            By aggregating smallholders into coordinated Farmer Producer Organisations, KrishiAI provides localized advice on moisture retention, disease mitigation, and weather protection.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs text-stone-300">
            <span>• Demonstration data mode</span>
            <span>• Vercel static ready</span>
            <span>• Pure client-side calculations</span>
          </div>
        </div>
      </section>
    </div>
  );
};
