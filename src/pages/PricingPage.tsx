/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Pricing & Plans [/pricing]
 * Requirements:
 * - Monthly/annual toggle
 * - Exact plans:
 *   1. FPO / Cooperative Standard: ₹30,000 per year (or ₹2,999 per month), up to 500 members,
 *      FPO dashboard, monthly report, onboarding support.
 *   2. Farmer Premium: ₹599 per year (or ₹59 per month), priority expert review of photos,
 *      personalised irrigation plan, voice alerts.
 *   3. Institution Plan: ₹1,50,000 per year, multi-FPO dashboard, anonymised trend reports.
 *   4. Custom dashboard / setup: ₹50,000 one time.
 * - Note: "Members of a subscribing FPO use the core service free. Free 90-day pilot available."
 */

import React, { useState } from 'react';
import { Check, ShieldCheck, Users, Sparkles, Building, Wrench } from 'lucide-react';
import { PRICING_DATA } from '../data/sampleData';
import { useLanguage } from '../context/LanguageContext';

export const PricingPage: React.FC = () => {
  const { t } = useLanguage();
  const [isAnnual, setIsAnnual] = useState<boolean>(true);
  const [selectedPlanNotification, setSelectedPlanNotification] = useState<string | null>(null);

  const handlePlanSelect = (planName: string) => {
    setSelectedPlanNotification(`Demo registration initiated for "${planName}". Free 90-day pilot will be provisioned.`);
    setTimeout(() => {
      setSelectedPlanNotification(null);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header & Value Proposition */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>FPO Cooperative Pricing & Membership Structure</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
          Transparent, High-Impact Pricing for Indian Agriculture
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          Subsidised by FPO aggregation models. Every subscribing cooperative unlocks completely free diagnostic and weather access for its grassroots members.
        </p>

        {/* Monthly / Annual Toggle Switch */}
        <div className="pt-2 flex items-center justify-center gap-3">
          <div className="bg-stone-200/80 p-1 rounded-xl flex items-center border border-stone-300">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                !isAnnual
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {t.monthlyToggle}
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                isAnnual
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <span>{t.annualToggle}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mandatory Note Banner */}
      <div className="max-w-4xl mx-auto bg-emerald-50 border-2 border-emerald-600/30 rounded-2xl p-4 sm:p-5 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-sm block">Core Farmer Guarantee</span>
            <span className="text-xs text-emerald-900 font-medium">
              {PRICING_DATA.importantNote}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handlePlanSelect("Free 90-Day Pilot")}
          className="whitespace-nowrap px-4 py-2 rounded-xl bg-emerald-800 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-xs cursor-pointer"
        >
          Claim 90-Day Pilot
        </button>
      </div>

      {/* Plan Notification Toast */}
      {selectedPlanNotification && (
        <div className="max-w-2xl mx-auto p-4 rounded-xl bg-stone-900 text-white text-xs font-bold flex items-center justify-between gap-3 shadow-lg animate-in fade-in duration-200">
          <span>{selectedPlanNotification}</span>
          <button
            type="button"
            onClick={() => setSelectedPlanNotification(null)}
            className="text-stone-400 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* The 4 Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {PRICING_DATA.plans.map((plan) => {
          const displayPrice = isAnnual ? plan.priceYearly : plan.priceMonthly;
          const displayPeriod = isAnnual ? plan.periodYearly : plan.periodMonthly;

          return (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 flex flex-col justify-between transition-all ${
                plan.isPopular
                  ? 'bg-white border-2 border-emerald-600 shadow-lg ring-4 ring-emerald-600/10'
                  : 'bg-white border border-stone-200 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      plan.isPopular
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-stone-900 leading-snug">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">{plan.targetAudience}</p>
                </div>

                {/* Price Display */}
                <div className="py-2 border-y border-stone-100">
                  <span className="text-3xl font-black text-stone-900 font-mono">
                    {displayPrice}
                  </span>
                  <span className="text-xs text-stone-500 ml-1.5 font-medium">
                    /{displayPeriod}
                  </span>
                </div>

                {/* Feature Checklist */}
                <ul className="space-y-2.5 text-xs text-stone-700">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => handlePlanSelect(plan.name)}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-colors cursor-pointer shadow-xs ${
                    plan.isPopular
                      ? 'bg-emerald-800 text-white hover:bg-emerald-700'
                      : 'bg-stone-100 text-stone-900 hover:bg-stone-200'
                  }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Transparent Cooperative Principles */}
      <div className="bg-[#F5F1EA] rounded-2xl p-6 border border-stone-300 max-w-4xl mx-auto text-xs text-stone-700 space-y-2">
        <h4 className="font-bold text-stone-900 uppercase tracking-wider">
          Sample Cooperative Commercial Model (Viva Notes)
        </h4>
        <p className="leading-relaxed">
          Under the KrishiAI economic framework, individual smallholder farmers with less than 2 hectares do not pay subscription fees. The cost of ₹30,000/year is borne by the Farmer Producer Organisation out of its operational budget or government NABARD / SFAC grant allocations, averaging merely ₹60 per farmer per year across a 500-member cooperative.
        </p>
      </div>
    </div>
  );
};
