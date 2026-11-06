/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Crop Care Advisory [/care]
 * Requirements:
 * - Seasonal calendar and prevention tips for 3 crops (Cotton, Groundnut, Wheat)
 * - Filter by crop and month
 * - Audio-icon buttons that do nothing but show "Voice help coming in a later version"
 */

import React, { useState } from 'react';
import { Volume2, Filter, Calendar, ShieldAlert, CheckCircle, Info } from 'lucide-react';
import { CROP_CARE_DATA, DEMO_NOTICE } from '../data/sampleData';
import { useLanguage } from '../context/LanguageContext';
import { speakVernacularText, stopSpeaking } from '../utils/voiceAssistant';

export const CropCarePage: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedCropId, setSelectedCropId] = useState<string>('cotton');
  const [selectedMonthFilter, setSelectedMonthFilter] = useState<string>('all');
  const [activeSpeakingTitle, setActiveSpeakingTitle] = useState<string | null>(null);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const selectedCrop =
    CROP_CARE_DATA.crops.find((c) => c.id === selectedCropId) ||
    CROP_CARE_DATA.crops[0];

  // Distinct months for current crop
  const availableMonths = [
    'all',
    ...Array.from(new Set(selectedCrop.calendar.map((c) => c.month))),
  ];

  const filteredCalendar = selectedCrop.calendar.filter((item) => {
    if (selectedMonthFilter === 'all') return true;
    return item.month === selectedMonthFilter;
  });

  const handleAudioClick = (title: string, speechScript: string) => {
    if (activeSpeakingTitle === title) {
      stopSpeaking();
      setActiveSpeakingTitle(null);
      setVoiceNotice(null);
      return;
    }

    stopSpeaking();
    setActiveSpeakingTitle(title);
    setVoiceNotice(`Speaking Voice Advisory for "${title}"...`);

    speakVernacularText(speechScript, {
      language,
      onStart: () => {
        setActiveSpeakingTitle(title);
      },
      onEnd: () => {
        setActiveSpeakingTitle(null);
        setVoiceNotice(null);
      },
      onError: () => {
        setActiveSpeakingTitle(null);
        setVoiceNotice(`"${title}": ${t.voiceHelpNotice}`);
      },
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Introduction */}
      <div className="max-w-3xl space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold">
          <Calendar className="w-3.5 h-3.5 text-amber-800" />
          <span>FPO Agronomy Protocol & Seasonal Calendar</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
          {t.navCare}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          Proactive field calendar, non-chemical pest barriers, and stage-by-stage agronomic interventions designed for Indian Kharif and Rabi cropping seasons.
        </p>
      </div>

      {/* Voice Help Banner Toast Notification */}
      {voiceNotice && (
        <div className="p-4 rounded-2xl bg-amber-100 border border-amber-300 text-amber-950 flex items-center justify-between gap-3 shadow-md animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-amber-800 shrink-0" />
            <span className="text-xs font-bold">{voiceNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setVoiceNotice(null)}
            className="text-xs text-amber-800 hover:text-amber-950 font-bold px-2 py-1 rounded bg-amber-200/60"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Filter Toolbar: Crop & Month */}
      <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Crop Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-wider whitespace-nowrap pl-1">
            Crop:
          </span>
          {CROP_CARE_DATA.crops.map((cropItem) => (
            <button
              key={cropItem.id}
              type="button"
              onClick={() => {
                setSelectedCropId(cropItem.id);
                setSelectedMonthFilter('all');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCropId === cropItem.id
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-[#FAF8F5] text-stone-700 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {cropItem.name}
            </button>
          ))}
        </div>

        {/* Month Selector Filter */}
        <div className="flex items-center gap-2 bg-[#F5F1EA] p-1.5 rounded-xl border border-stone-300">
          <Filter className="w-3.5 h-3.5 text-stone-600 ml-1.5 shrink-0" />
          <label htmlFor="monthFilter" className="text-xs font-bold text-stone-700 whitespace-nowrap">
            Filter Month:
          </label>
          <select
            id="monthFilter"
            value={selectedMonthFilter}
            onChange={(e) => setSelectedMonthFilter(e.target.value)}
            className="bg-white border border-stone-300 rounded-lg text-xs font-bold text-stone-900 py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            {availableMonths.map((m) => (
              <option key={m} value={m}>
                {m === 'all' ? 'All Season Windows' : m}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Crop Meta Badge */}
      <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div>
          <span className="font-bold text-stone-900 text-sm">{selectedCrop.name}</span>
          <span className="text-stone-500 block mt-0.5">Season: {selectedCrop.season}</span>
        </div>
        <div className="text-stone-600 bg-white px-3 py-1.5 rounded-xl border border-stone-200">
          <span className="font-semibold text-emerald-800">Key Yield Phases: </span>
          <span>{selectedCrop.criticalPhases}</span>
        </div>
      </div>

      {/* Seasonal Calendar & Prevention Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCalendar.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              {/* Card Header with Audio Button */}
              <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {item.month}
                  </span>
                  <h3 className="text-lg font-extrabold text-stone-900 mt-1">
                    {item.stage}
                  </h3>
                </div>

                {/* Audio Icon Button */}
                <button
                  type="button"
                  onClick={() =>
                    handleAudioClick(
                      `${selectedCrop.name} - ${item.stage}`,
                      `${selectedCrop.name}, ${item.stage} stage for ${item.month}. Operations: ${item.tasks.join(', ')}. Scout for: ${item.pestsToWatch}. KVK tip: ${item.proactiveTips}`
                    )
                  }
                  title={activeSpeakingTitle === `${selectedCrop.name} - ${item.stage}` ? "Stop voice advisory" : "Listen to advisory in voice"}
                  className={`p-2.5 rounded-xl border transition-colors cursor-pointer group shrink-0 ${
                    activeSpeakingTitle === `${selectedCrop.name} - ${item.stage}`
                      ? 'bg-amber-200 border-amber-400 text-amber-950 ring-2 ring-amber-300'
                      : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800'
                  }`}
                >
                  <Volume2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Tasks List */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
                  Agronomic Operations & Tasks:
                </span>
                <ul className="space-y-1.5 text-xs text-stone-700">
                  {item.tasks.map((task, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pests to Scout */}
              <div className="p-3 bg-red-50/70 rounded-xl border border-red-200 text-xs text-red-950 space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-red-900">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-700" />
                  Pests & Pathogens to Scout:
                </span>
                <p className="text-stone-700 text-[11px] leading-relaxed">
                  {item.pestsToWatch}
                </p>
              </div>

              {/* Proactive Tip */}
              <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200 text-xs text-emerald-950 space-y-1">
                <span className="font-bold text-emerald-900 block">
                  KVK Proactive Prevention Tip:
                </span>
                <p className="text-stone-700 text-[11px] leading-relaxed">
                  {item.proactiveTips}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
              <span>Sample KVK advisory matrix</span>
              <button
                type="button"
                onClick={() =>
                  handleAudioClick(
                    `${selectedCrop.name} - ${item.stage}`,
                    `${selectedCrop.name}, ${item.stage} stage for ${item.month}. Operations: ${item.tasks.join(', ')}. Scout for: ${item.pestsToWatch}. KVK tip: ${item.proactiveTips}`
                  )
                }
                className="text-amber-800 font-semibold hover:underline flex items-center gap-1"
              >
                <Volume2 className="w-3 h-3" />
                <span>{activeSpeakingTitle === `${selectedCrop.name} - ${item.stage}` ? 'Stop Audio' : 'Audio Advisory'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
