/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Farmer Dashboard [/farmer]
 * Requirements:
 * - Today's weather card
 * - 3 sample alerts
 * - Selected crop dropdown (Cotton, Groundnut, Wheat, Tomato, Paddy)
 * - Recent queries list
 * - Quick links to other tools
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CloudSun,
  AlertTriangle,
  Info,
  Droplets,
  Bug,
  Calendar,
  CloudRain,
  ChevronRight,
  UserCheck,
  Building2,
  Sparkles,
} from 'lucide-react';
import { FARMER_DASHBOARD_DATA } from '../data/sampleData';
import { useLanguage } from '../context/LanguageContext';

export const FarmerDashboardPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCropId, setSelectedCropId] = useState<string>('cotton');

  const selectedCrop =
    FARMER_DASHBOARD_DATA.crops.find((c) => c.id === selectedCropId) ||
    FARMER_DASHBOARD_DATA.crops[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Farmer Profile Header */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 font-extrabold text-lg">
            RP
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-stone-900">
                {FARMER_DASHBOARD_DATA.farmerName}
              </h1>
              <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <UserCheck className="w-3 h-3" />
                Verified FPO Member
              </span>
            </div>
            <div className="text-xs text-stone-500 flex items-center gap-2 mt-0.5">
              <Building2 className="w-3.5 h-3.5" />
              <span>{FARMER_DASHBOARD_DATA.fpoName}</span>
              <span>·</span>
              <span className="font-mono">ID: {FARMER_DASHBOARD_DATA.membershipId}</span>
            </div>
          </div>
        </div>

        {/* Selected Crop Dropdown */}
        <div className="w-full md:w-auto flex items-center gap-2 bg-[#F5F1EA] p-1.5 rounded-xl border border-stone-300">
          <label htmlFor="cropSelect" className="text-xs font-bold text-stone-700 pl-2">
            Active Plot Crop:
          </label>
          <select
            id="cropSelect"
            value={selectedCropId}
            onChange={(e) => setSelectedCropId(e.target.value)}
            className="bg-white border border-stone-300 rounded-lg text-xs font-bold text-emerald-900 py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            {FARMER_DASHBOARD_DATA.crops.map((crop) => (
              <option key={crop.id} value={crop.id}>
                {crop.name} ({crop.acreage})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid: Weather Card & Selected Crop Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Weather Card (lg:col-span-6) */}
        <div className="lg:col-span-6 bg-gradient-to-br from-blue-50/80 via-white to-emerald-50/60 rounded-2xl p-6 border border-blue-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-800">
                  <CloudSun className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-stone-900">Today's Hyperlocal Weather</h2>
                  <span className="text-[11px] text-stone-500">Sample data · Nashik Agro Zone</span>
                </div>
              </div>
              <Link
                to="/weather"
                className="text-xs font-semibold text-blue-800 hover:text-blue-900 flex items-center gap-1"
              >
                <span>5-Day Forecast</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-4xl font-extrabold text-stone-900">
                {FARMER_DASHBOARD_DATA.todayWeather.temp}
              </span>
              <div>
                <div className="text-sm font-semibold text-stone-800">
                  {FARMER_DASHBOARD_DATA.todayWeather.condition}
                </div>
                <div className="text-xs text-stone-500">
                  Humidity: {FARMER_DASHBOARD_DATA.todayWeather.humidity} · Wind: {FARMER_DASHBOARD_DATA.todayWeather.wind}
                </div>
              </div>
            </div>

            <div className="bg-white/80 border border-blue-200 rounded-xl p-3 text-xs text-stone-700 space-y-1">
              <span className="font-bold text-blue-900 block">Agro-Advisory for Today:</span>
              <p>{FARMER_DASHBOARD_DATA.todayWeather.advisory}</p>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-blue-100 flex items-center justify-between text-xs text-stone-500">
            <span>Rain Probability: {FARMER_DASHBOARD_DATA.todayWeather.rainProbability}</span>
            <Link to="/weather" className="font-semibold text-blue-700 hover:underline">
              View 3D sky simulation →
            </Link>
          </div>
        </div>

        {/* Selected Crop Health Card (lg:col-span-6) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
                  🌱
                </div>
                <div>
                  <h2 className="text-sm font-bold text-stone-900">Crop Health & Plot Overview</h2>
                  <span className="text-[11px] text-stone-500">Selected: {selectedCrop.name}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                {selectedCrop.health}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs mb-4">
              <div className="bg-[#FAF8F5] p-3 rounded-xl border border-stone-200">
                <span className="text-stone-500 block">Current Growth Stage</span>
                <span className="font-bold text-stone-900 text-sm mt-0.5 block">
                  {selectedCrop.stage}
                </span>
              </div>
              <div className="bg-[#FAF8F5] p-3 rounded-xl border border-stone-200">
                <span className="text-stone-500 block">Registered Land Parcel</span>
                <span className="font-bold text-stone-900 text-sm mt-0.5 block">
                  {selectedCrop.acreage}
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Sample status: Active irrigation monitoring enabled. Based on {selectedCrop.stage}, water stress must be prevented to maximize pod & boll formation.
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-stone-100 flex flex-wrap gap-2">
            <Link
              to="/irrigation"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-xs"
            >
              <Droplets className="w-3.5 h-3.5" />
              <span>Check Water Litres</span>
            </Link>
            <Link
              to="/disease"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 text-stone-800 text-xs font-semibold hover:bg-stone-200 transition-colors"
            >
              <Bug className="w-3.5 h-3.5" />
              <span>Leaf Scan</span>
            </Link>
            <Link
              to="/care"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 text-stone-800 text-xs font-semibold hover:bg-stone-200 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Care Calendar</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Three Sample Alerts Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
            <span>Active Field & Weather Alerts (Sample Data)</span>
          </h2>
          <span className="text-xs text-stone-500 font-medium">3 Alerts Active</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FARMER_DASHBOARD_DATA.alerts.map((alert) => (
            <div
              key={alert.id}
              className={`rounded-2xl p-5 border flex flex-col justify-between ${
                alert.severity === 'high'
                  ? 'bg-red-50/70 border-red-200 text-red-950'
                  : alert.severity === 'medium'
                  ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                  : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                      alert.severity === 'high'
                        ? 'bg-red-200/80 text-red-900'
                        : alert.severity === 'medium'
                        ? 'bg-amber-200/80 text-amber-900'
                        : 'bg-emerald-200/80 text-emerald-900'
                    }`}
                  >
                    {alert.tag}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-500">Sample alert</span>
                </div>

                <h3 className="font-bold text-sm leading-snug">
                  {alert.title}
                </h3>

                <p className="text-xs text-stone-700 leading-relaxed">
                  {alert.message}
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-stone-200/60">
                <Link
                  to={alert.actionRoute}
                  className="text-xs font-bold text-emerald-900 hover:text-emerald-950 flex items-center gap-1"
                >
                  <span>{alert.actionText}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Queries List */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-stone-900">Recent Agronomy Inquiries</h2>
            <span className="text-xs text-stone-500">
              Sample queries submitted by farmer to FPO agronomist
            </span>
          </div>
          <Link
            to="/disease"
            className="text-xs font-bold text-emerald-800 hover:underline flex items-center gap-1"
          >
            <span>+ New Leaf Scan</span>
          </Link>
        </div>

        <div className="divide-y divide-stone-100">
          {FARMER_DASHBOARD_DATA.recentQueries.map((item) => (
            <div key={item.id} className="py-3.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-500">{item.date}</span>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {item.status}
                </span>
              </div>
              <h3 className="text-sm font-bold text-stone-900">{item.query}</h3>
              <p className="text-xs text-stone-600 bg-[#FAF8F5] p-2.5 rounded-lg border border-stone-200">
                {item.resolution}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links to Other Tools */}
      <div className="bg-[#F5F1EA] rounded-2xl p-6 border border-stone-300">
        <h2 className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-4">
          Quick Launch Tools
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            to="/disease"
            className="p-3 bg-white rounded-xl border border-stone-200 hover:border-emerald-600 transition-colors text-center shadow-xs"
          >
            <Bug className="w-5 h-5 text-emerald-800 mx-auto mb-1.5" />
            <span className="text-xs font-bold text-stone-800 block">Disease Check</span>
            <span className="text-[10px] text-stone-500">3D Leaf Diagnosis</span>
          </Link>
          <Link
            to="/weather"
            className="p-3 bg-white rounded-xl border border-stone-200 hover:border-emerald-600 transition-colors text-center shadow-xs"
          >
            <CloudRain className="w-5 h-5 text-blue-800 mx-auto mb-1.5" />
            <span className="text-xs font-bold text-stone-800 block">Weather Alerts</span>
            <span className="text-[10px] text-stone-500">5-Day Simulation</span>
          </Link>
          <Link
            to="/irrigation"
            className="p-3 bg-white rounded-xl border border-stone-200 hover:border-emerald-600 transition-colors text-center shadow-xs"
          >
            <Droplets className="w-5 h-5 text-cyan-800 mx-auto mb-1.5" />
            <span className="text-xs font-bold text-stone-800 block">Water Advisor</span>
            <span className="text-[10px] text-stone-500">Litres per Acre</span>
          </Link>
          <Link
            to="/care"
            className="p-3 bg-white rounded-xl border border-stone-200 hover:border-emerald-600 transition-colors text-center shadow-xs"
          >
            <Calendar className="w-5 h-5 text-amber-800 mx-auto mb-1.5" />
            <span className="text-xs font-bold text-stone-800 block">Crop Calendar</span>
            <span className="text-[10px] text-stone-500">Seasonal Tips</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
