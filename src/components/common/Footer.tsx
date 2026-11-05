/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#F5F1EA] border-t border-stone-200 mt-16 text-stone-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand & College Prototype Context */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-emerald-800 flex items-center justify-center text-white">
                <Sprout className="w-4 h-4 text-emerald-200" />
              </div>
              <span className="font-extrabold text-lg text-stone-900 tracking-tight">
                {t.brandName}
              </span>
              <span className="text-[11px] font-semibold text-emerald-900 bg-emerald-100/90 px-2 py-0.5 rounded border border-emerald-300">
                AgriTech Prototype
              </span>
            </div>
            <p className="text-sm text-stone-600 max-w-md leading-relaxed">
              {t.heroSubtext}
            </p>
            <div className="flex items-center gap-2 text-xs text-stone-500 pt-1">
              <span>B.Tech AgriTech Prototype</span>
              <span>·</span>
              <span>Static Client-Side Architecture</span>
              <span>·</span>
              <span>Pure Three.js & R3F</span>
            </div>
          </div>

          {/* Col 2: Farmer & FPO Tools */}
          <div>
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-3">
              Farming Portals
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/farmer" className="hover:text-emerald-800 transition-colors">
                  {t.navFarmer}
                </Link>
              </li>
              <li>
                <Link to="/disease" className="hover:text-emerald-800 transition-colors">
                  {t.navDisease}
                </Link>
              </li>
              <li>
                <Link to="/weather" className="hover:text-emerald-800 transition-colors">
                  {t.navWeather}
                </Link>
              </li>
              <li>
                <Link to="/irrigation" className="hover:text-emerald-800 transition-colors">
                  {t.navIrrigation}
                </Link>
              </li>
              <li>
                <Link to="/care" className="hover:text-emerald-800 transition-colors">
                  {t.navCare}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: FPO & Institutional */}
          <div>
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-3">
              FPO & Platform
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/fpo" className="hover:text-emerald-800 transition-colors">
                  {t.navFpo}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-emerald-800 transition-colors">
                  {t.navPricing}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-800 transition-colors">
                  {t.navAbout}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Academic Prototype Disclaimer Callout */}
        <div className="mt-8 pt-6 border-t border-stone-300/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-600">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span className="leading-normal">
              Notice: All outputs, irrigation recommendations, disease scores, and weather forecasts represent simulated sample data for academic demonstration.
            </span>
          </div>
          <div className="text-stone-500 whitespace-nowrap">
            {t.footerCopyright}
          </div>
        </div>
      </div>
    </footer>
  );
};
