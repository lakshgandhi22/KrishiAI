/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sprout, Menu, X, Globe } from 'lucide-react';
import { useLanguage, LanguageCode } from '../../context/LanguageContext';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t.navHome },
    { to: '/farmer', label: t.navFarmer },
    { to: '/disease', label: t.navDisease },
    { to: '/weather', label: t.navWeather },
    { to: '/irrigation', label: t.navIrrigation },
    { to: '/care', label: t.navCare },
    { to: '/assistant', label: t.navAssistant || 'AI Assistant', isAi: true },
    { to: '/fpo', label: t.navFpo },
    { to: '/pricing', label: t.navPricing },
    { to: '/about', label: t.navAbout },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single text element wordmark with agri-icon */}
        <Link to="/" className="flex items-center gap-2 text-emerald-800 hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 group">
          <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center text-white shadow-xs group-hover:bg-emerald-700 transition-colors">
            <Sprout className="w-5 h-5 text-emerald-200" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-stone-900">
            {t.brandName}
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation Links (Single-line, clear active states) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium text-stone-700 overflow-x-auto">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 transition-colors text-xs font-semibold ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Action CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-stone-100/90 border border-stone-200 rounded-lg p-0.5">
            <Globe className="w-3.5 h-3.5 text-stone-500 ml-1.5 hidden sm:block" />
            {(['en', 'hi', 'gu'] as LanguageCode[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                  language === lang
                    ? 'bg-white text-emerald-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
                title={lang === 'en' ? 'English' : lang === 'hi' ? 'हिन्दी' : 'ગુજરાતી'}
              >
                {lang === 'en' ? 'EN' : lang === 'hi' ? 'हिन्दी' : 'ગુજ'}
              </button>
            ))}
          </div>

          {/* Quick Farmer Portal Link on tablet/desktop */}
          <Link
            to="/farmer"
            className="hidden sm:inline-flex items-center px-3.5 py-1.5 text-xs font-bold text-white bg-emerald-800 rounded-lg hover:bg-emerald-700 transition-colors shadow-xs whitespace-nowrap shrink-0"
          >
            {t.openFarmerDash}
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-[#FAF8F5] px-4 pt-3 pb-5 space-y-1 shadow-md">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-stone-200 flex flex-col gap-2">
            <Link
              to="/farmer"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center w-full py-2.5 px-4 bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs hover:bg-emerald-700 transition-colors"
            >
              {t.openFarmerDash}
            </Link>
            <Link
              to="/fpo"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center w-full py-2.5 px-4 bg-stone-100 border border-stone-200 text-stone-800 rounded-lg text-xs font-semibold hover:bg-stone-200 transition-colors"
            >
              {t.openFpoDash}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
