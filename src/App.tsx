/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KrishiAI - Main Application Entrypoint
 * Uses HashRouter for zero-404 static hosting (Vercel, GitHub Pages)
 */

import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { DemoBanner } from './components/common/DemoBanner';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { FarmerDashboardPage } from './pages/FarmerDashboardPage';
import { CropDiseasePage } from './pages/CropDiseasePage';
import { WeatherDashboardPage } from './pages/WeatherDashboardPage';
import { IrrigationAdvisorPage } from './pages/IrrigationAdvisorPage';
import { CropCarePage } from './pages/CropCarePage';
import { PricingPage } from './pages/PricingPage';
import { FpoDashboardPage } from './pages/FpoDashboardPage';
import { AboutPage } from './pages/AboutPage';
import { AssistantPage } from './pages/AssistantPage';

// Voice Assistant Component (Web Speech API)
import { VoiceAssistant } from './components/VoiceAssistant.jsx';

export default function App() {

  return (
    <LanguageProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-800 antialiased relative">
          {/* Permanent Demo Notice on Every Page */}
          <DemoBanner />

          {/* Clean 3-Zone Navigation Header */}
          <Header />

          {/* Main Viewport Content */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/farmer" element={<FarmerDashboardPage />} />
              <Route path="/disease" element={<CropDiseasePage />} />
              <Route path="/weather" element={<WeatherDashboardPage />} />
              <Route path="/irrigation" element={<IrrigationAdvisorPage />} />
              <Route path="/care" element={<CropCarePage />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/fpo" element={<FpoDashboardPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* KrishiAI Voice Assistant (64px Floating Mic Button & Accessible Chat Panel) */}
          <VoiceAssistant />

          {/* Site Footer */}
          <Footer />
        </div>
      </HashRouter>
    </LanguageProvider>
  );
}
