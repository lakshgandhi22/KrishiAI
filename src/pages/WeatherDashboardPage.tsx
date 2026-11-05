/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Weather Dashboard [/weather]
 * Requirements:
 * - 5-day sample forecast (temperature, rain chance, wind)
 * - Farming alert list (e.g., "Rain expected on Day 3: avoid spraying")
 * - District dropdown with 3 sample districts
 * - 3D scene whose sun, clouds, rain or heat shimmer changes when user picks a day
 */

import React, { useState } from 'react';
import { CloudRain, Wind, Droplets, Sun, AlertTriangle, MapPin, CalendarDays, CheckCircle } from 'lucide-react';
import { WeatherScene } from '../components/3d/WeatherScene';
import { WEATHER_DASHBOARD_DATA } from '../data/sampleData';
import { useLanguage } from '../context/LanguageContext';

export const WeatherDashboardPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('nashik');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  const district =
    WEATHER_DASHBOARD_DATA.districts.find((d) => d.id === selectedDistrictId) ||
    WEATHER_DASHBOARD_DATA.districts[0];

  const selectedDay = district.forecast[selectedDayIndex] || district.forecast[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header & District Switcher */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 border border-blue-200 text-xs font-semibold mb-2">
            <CloudRain className="w-3.5 h-3.5 text-blue-800" />
            <span>Hyperlocal Agro-Meteorological Advisory (Sample Data)</span>
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
            {t.navWeather}
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Zone: {district.zone} · Calibrated for spray timing, heat stress, and furrow drainage.
          </p>
        </div>

        {/* District Selector */}
        <div className="flex items-center gap-2 bg-[#F5F1EA] p-2 rounded-xl border border-stone-300 w-full md:w-auto">
          <MapPin className="w-4 h-4 text-emerald-800 ml-1 shrink-0" />
          <label htmlFor="districtSelect" className="text-xs font-bold text-stone-700 whitespace-nowrap">
            Select District:
          </label>
          <select
            id="districtSelect"
            value={selectedDistrictId}
            onChange={(e) => {
              setSelectedDistrictId(e.target.value);
              setSelectedDayIndex(0); // Reset to day 1 on district switch
            }}
            className="bg-white border border-stone-300 rounded-lg text-xs font-bold text-stone-900 py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            {WEATHER_DASHBOARD_DATA.districts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3D Dynamic Atmosphere & Selected Day Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 3D Weather Environment Scene (lg:col-span-7) */}
        <div className="lg:col-span-7 bg-white p-3 rounded-3xl border border-stone-200 shadow-sm flex flex-col justify-between">
          <div className="px-3 pt-2 pb-1 flex items-center justify-between text-xs">
            <span className="font-bold text-stone-900">
              Interactive 3D Atmospheric Simulation
            </span>
            <span className="text-[11px] text-stone-500">
              Click any forecast card below to transform sky condition
            </span>
          </div>

          <div className="py-2">
            <WeatherScene
              condition={selectedDay.condition}
              temperature={selectedDay.maxTemp}
              dayLabel={selectedDay.day}
            />
          </div>

          <div className="px-3 pb-2 text-xs text-stone-600 flex items-center justify-between">
            <span>Visual simulation reflects solar radiation & precipitation index.</span>
            <span className="text-[11px] font-mono text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded">
              Active: {selectedDay.condition}
            </span>
          </div>
        </div>

        {/* Selected Day Field Advisory & Current Metrics (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-white via-[#FAF8F5] to-emerald-50/50 rounded-3xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div>
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wide">
                  Selected Day Forecast
                </span>
                <h3 className="text-xl font-extrabold text-stone-900 mt-0.5">
                  {selectedDay.day} ({selectedDay.date})
                </h3>
              </div>
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-800 text-white shadow-xs">
                {selectedDay.condition}
              </span>
            </div>

            {/* Temp & Rain Stats */}
            <div className="grid grid-cols-3 gap-3 my-4 text-center">
              <div className="bg-white p-3 rounded-xl border border-stone-200">
                <span className="text-[11px] text-stone-500 block">Day Temp</span>
                <span className="text-xl font-extrabold text-stone-900 font-mono">
                  {selectedDay.maxTemp}°C
                </span>
                <span className="text-[10px] text-stone-400 block">Min: {selectedDay.minTemp}°C</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200">
                <span className="text-[11px] text-stone-500 block">Rain Chance</span>
                <span className="text-xl font-extrabold text-blue-700 font-mono">
                  {selectedDay.rainChance}%
                </span>
                <span className="text-[10px] text-stone-400 block">Precipitation</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200">
                <span className="text-[11px] text-stone-500 block">Wind Velocity</span>
                <span className="text-xl font-extrabold text-emerald-800 font-mono">
                  {selectedDay.wind}
                </span>
                <span className="text-[10px] text-stone-400 block">Surface Breeze</span>
              </div>
            </div>

            {/* Agronomic Field Recommendation */}
            <div className="bg-white p-4 rounded-xl border border-emerald-200 space-y-1.5 shadow-xs">
              <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
                Agronomist Action Note for {selectedDay.day}:
              </span>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {selectedDay.advice}
              </p>
            </div>
          </div>

          <div className="text-[11px] text-stone-500 pt-3 border-t border-stone-200">
            District: {district.name} · Observation Station #412 (Sample Data)
          </div>
        </div>
      </div>

      {/* 5-Day Interactive Forecast Strip */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-emerald-800" />
            <span>5-Day Weather Timeline (Select to View 3D Scene)</span>
          </h2>
          <span className="text-xs text-stone-500 font-mono">Sample forecast</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {district.forecast.map((fc, idx) => {
            const isSelected = idx === selectedDayIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedDayIndex(idx)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-emerald-600 ring-2 ring-emerald-600/30 shadow-md translate-y-[-2px]'
                    : 'bg-[#FAF8F5] border-stone-200 hover:bg-white hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className={`font-bold ${isSelected ? 'text-emerald-900' : 'text-stone-700'}`}>
                    {fc.day}
                  </span>
                  <span className="text-[10px] text-stone-500 font-mono">{fc.date.slice(0, 3)}</span>
                </div>

                <div className="text-2xl font-black text-stone-900 font-mono">
                  {fc.maxTemp}°C
                </div>
                <div className="text-xs text-stone-500 mb-2">
                  Low: {fc.minTemp}°C
                </div>

                <div className="pt-2 border-t border-stone-200/60 space-y-1 text-xs">
                  <div className="flex items-center justify-between text-blue-700 font-semibold text-[11px]">
                    <span className="flex items-center gap-1">
                      <Droplets className="w-3 h-3" />
                      Rain:
                    </span>
                    <span>{fc.rainChance}%</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-600 text-[11px]">
                    <span className="flex items-center gap-1">
                      <Wind className="w-3 h-3" />
                      Wind:
                    </span>
                    <span>{fc.wind}</span>
                  </div>
                </div>

                <div className="mt-2.5 text-[10px] font-bold text-center py-1 rounded bg-stone-100 text-stone-700">
                  {fc.condition}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Farming Alert List */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>Farming Weather Alert Protocols</span>
            </h2>
            <span className="text-xs text-stone-500">
              Actionable operational advisories derived from 5-day climatic forecast
            </span>
          </div>
          <span className="text-xs font-semibold text-stone-500 bg-stone-100 px-2.5 py-1 rounded">
            Sample Alert Feed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {district.farmingAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-xl border space-y-2 ${
                alert.urgency === 'High'
                  ? 'bg-red-50/80 border-red-200 text-red-950'
                  : alert.urgency === 'Medium'
                  ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                  : 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/90">
                  {alert.day} · {alert.urgency} Urgency
                </span>
                <span className="text-[11px] text-stone-500">Sample data</span>
              </div>
              <h3 className="font-bold text-xs">{alert.title}</h3>
              <p className="text-xs text-stone-700 leading-relaxed">{alert.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
