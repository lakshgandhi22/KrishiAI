/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * FPO Dashboard [/fpo]
 * Requirements:
 * - Sample cards and charts for "Sample FPO" (Sahyadri Kisan Producer Co.)
 * - Queries per week (bar chart)
 * - Disease reports by village (bar chart)
 * - Active members (line chart)
 * - Most-asked topics (list)
 * - Village & crop filters that really update the charts using sample data
 * - Label every chart and result "Sample data"
 */

import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  Building2,
  Users,
  MessageSquare,
  AlertTriangle,
  Filter,
  CheckCircle,
  FileSpreadsheet,
  Download,
} from 'lucide-react';
import { FPO_DASHBOARD_DATA } from '../data/sampleData';
import { useLanguage } from '../context/LanguageContext';

export const FpoDashboardPage: React.FC = () => {
  const { t } = useLanguage();

  // Active Filters
  const [selectedVillage, setSelectedVillage] = useState<string>('All Villages');
  const [selectedCrop, setSelectedCrop] = useState<string>('All Crops');
  const [reportExported, setReportExported] = useState<boolean>(false);

  // Dynamic filter multipliers to make the charts genuinely update
  const villageMultiplier = useMemo(() => {
    switch (selectedVillage) {
      case 'Pimpalgaon':
        return 0.35;
      case 'Dindori':
        return 0.45;
      case 'Niphad':
        return 0.25;
      case 'Trimbak':
        return 0.18;
      default:
        return 1.0;
    }
  }, [selectedVillage]);

  const cropMultiplier = useMemo(() => {
    switch (selectedCrop) {
      case 'Cotton':
        return 0.4;
      case 'Groundnut':
        return 0.28;
      case 'Wheat':
        return 0.32;
      case 'Tomato':
        return 0.2;
      case 'Paddy':
        return 0.22;
      default:
        return 1.0;
    }
  }, [selectedCrop]);

  // Recalculated Weekly Queries Data based on filters
  const dynamicWeeklyQueries = useMemo(() => {
    const factor = (villageMultiplier * cropMultiplier) || 0.15;
    return FPO_DASHBOARD_DATA.queriesPerWeek.map((item) => {
      const q = Math.max(8, Math.round(item.queries * factor));
      const r = Math.max(7, Math.round(item.resolved * factor));
      return {
        week: item.week,
        queries: q,
        resolved: Math.min(q, r),
      };
    });
  }, [villageMultiplier, cropMultiplier]);

  // Recalculated Disease Reports by Village
  const dynamicDiseaseReports = useMemo(() => {
    if (selectedVillage !== 'All Villages') {
      const match = FPO_DASHBOARD_DATA.diseaseReportsByVillage.find(
        (v) => v.village === selectedVillage
      );
      if (!match) return FPO_DASHBOARD_DATA.diseaseReportsByVillage;
      const cFactor = selectedCrop === 'All Crops' ? 1.0 : cropMultiplier * 2.2;
      return [
        {
          village: match.village,
          leafSpot: Math.max(2, Math.round(match.leafSpot * cFactor)),
          blight: Math.max(1, Math.round(match.blight * cFactor)),
          powderyMildew: Math.max(1, Math.round(match.powderyMildew * cFactor)),
        },
      ];
    }

    const cFactor = selectedCrop === 'All Crops' ? 1.0 : cropMultiplier * 1.8;
    return FPO_DASHBOARD_DATA.diseaseReportsByVillage.map((v) => ({
      village: v.village,
      leafSpot: Math.max(3, Math.round(v.leafSpot * cFactor)),
      blight: Math.max(2, Math.round(v.blight * cFactor)),
      powderyMildew: Math.max(1, Math.round(v.powderyMildew * cFactor)),
    }));
  }, [selectedVillage, selectedCrop, cropMultiplier]);

  // Recalculated Active Members Trend
  const dynamicActiveMembers = useMemo(() => {
    const factor = selectedVillage === 'All Villages' ? 1.0 : villageMultiplier * 2.2;
    return FPO_DASHBOARD_DATA.activeMembersTrend.map((m) => ({
      month: m.month,
      active: Math.max(15, Math.round(m.active * factor)),
      enrolled: Math.max(25, Math.round(m.enrolled * factor)),
    }));
  }, [selectedVillage, villageMultiplier]);

  // Filtered Most Asked Topics
  const dynamicTopics = useMemo(() => {
    if (selectedCrop === 'All Crops') {
      return FPO_DASHBOARD_DATA.mostAskedTopics;
    }
    const filtered = FPO_DASHBOARD_DATA.mostAskedTopics.filter(
      (t) => t.crop.includes(selectedCrop) || t.crop === 'All Crops'
    );
    return filtered.length > 0 ? filtered : FPO_DASHBOARD_DATA.mostAskedTopics;
  }, [selectedCrop]);

  const handleExportReport = () => {
    setReportExported(true);
    setTimeout(() => setReportExported(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* FPO Meta Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Cooperative Aggregator Portal (Sample Data)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            {FPO_DASHBOARD_DATA.fpoMeta.name}
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            {FPO_DASHBOARD_DATA.fpoMeta.district} · Registration: {FPO_DASHBOARD_DATA.fpoMeta.regNumber}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-900 text-white font-bold text-xs hover:bg-stone-800 transition-colors shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Monthly PDF (Demo)</span>
          </button>
        </div>
      </div>

      {reportExported && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs font-bold text-emerald-900 text-center animate-in fade-in">
          Sample FPO Agronomy Summary Report downloaded (KAI-MONTHLY-SAMPLE.pdf).
        </div>
      )}

      {/* Interactive Filters Strip */}
      <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-stone-200 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-800" />
          <span className="text-xs font-bold text-stone-800 uppercase tracking-wider">
            Interactive Dynamic Filters:
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Village Filter */}
          <div className="flex items-center gap-2">
            <label htmlFor="villageFilter" className="text-xs font-semibold text-stone-600">
              Village:
            </label>
            <select
              id="villageFilter"
              value={selectedVillage}
              onChange={(e) => setSelectedVillage(e.target.value)}
              className="bg-white border border-stone-300 rounded-lg text-xs font-bold text-stone-900 py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            >
              {FPO_DASHBOARD_DATA.villages.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* Crop Filter */}
          <div className="flex items-center gap-2">
            <label htmlFor="fpoCropFilter" className="text-xs font-semibold text-stone-600">
              Crop Cluster:
            </label>
            <select
              id="fpoCropFilter"
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="bg-white border border-stone-300 rounded-lg text-xs font-bold text-stone-900 py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            >
              {FPO_DASHBOARD_DATA.crops.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {(selectedVillage !== 'All Villages' || selectedCrop !== 'All Crops') && (
            <button
              type="button"
              onClick={() => {
                setSelectedVillage('All Villages');
                setSelectedCrop('All Crops');
              }}
              className="text-xs font-semibold text-emerald-800 hover:underline px-2 py-1"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
            <span>Total Enrolled</span>
            <Users className="w-4 h-4 text-emerald-800" />
          </div>
          <div className="text-2xl font-black text-stone-900 font-mono">
            {Math.round(FPO_DASHBOARD_DATA.fpoMeta.totalMembers * villageMultiplier)}
          </div>
          <span className="text-[11px] text-stone-400 font-medium">Sample data · Verified smallholders</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
            <span>Active This Week</span>
            <MessageSquare className="w-4 h-4 text-blue-800" />
          </div>
          <div className="text-2xl font-black text-blue-900 font-mono">
            {Math.round(FPO_DASHBOARD_DATA.fpoMeta.activeThisWeek * villageMultiplier * (cropMultiplier > 0.5 ? 1 : 0.6))}
          </div>
          <span className="text-[11px] text-stone-400 font-medium">Sample data · Querying mobile app</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
            <span>Inquiry Resolution</span>
            <CheckCircle className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-black text-emerald-800 font-mono">
            93.8%
          </div>
          <span className="text-[11px] text-stone-400 font-medium">Sample data · 24hr agronomist SLA</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
            <span>Active Acreage</span>
            <Building2 className="w-4 h-4 text-amber-700" />
          </div>
          <div className="text-2xl font-black text-amber-900 font-mono">
            {Math.round(1480 * villageMultiplier * cropMultiplier)} Ac
          </div>
          <span className="text-[11px] text-stone-400 font-medium">Sample data · Tracked clusters</span>
        </div>
      </div>

      {/* Grid of Charts: Weekly Queries & Disease Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Queries per Week (Bar Chart) */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-stone-900">
                1. Agronomy Queries per Week (Sample Data)
              </h2>
              <span className="text-[11px] text-stone-500">
                Filtered: {selectedVillage} · {selectedCrop}
              </span>
            </div>
            <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded">
              Bar Chart
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dynamicWeeklyQueries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FAF8F5', borderRadius: '12px', border: '1px solid #D1D5DB', fontSize: '11px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="queries" name="Total Inquiries (Sample)" fill="#2E7D32" radius={[4, 4, 0, 0]} />
                <Bar dataKey="resolved" name="Resolved by KVK (Sample)" fill="#81C784" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[11px] text-stone-500 text-center">
            Sample data · Weekly trend indicates farmer engagement throughout vegetative and flowering windows.
          </div>
        </div>

        {/* Chart 2: Disease Reports by Village (Bar Chart) */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-stone-900">
                2. Disease Reports by Village (Sample Data)
              </h2>
              <span className="text-[11px] text-stone-500">
                Cluster breakdown across monitored panchayats
              </span>
            </div>
            <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded">
              Grouped Bar
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dynamicDiseaseReports} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="village" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FAF8F5', borderRadius: '12px', border: '1px solid #D1D5DB', fontSize: '11px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="leafSpot" name="Leaf Spot Incidents" fill="#D97706" radius={[4, 4, 0, 0]} />
                <Bar dataKey="blight" name="Bacterial Blight" fill="#DC2626" radius={[4, 4, 0, 0]} />
                <Bar dataKey="powderyMildew" name="Powdery Mildew" fill="#64748B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[11px] text-stone-500 text-center">
            Sample data · Helps FPO board procure bio-inputs collectively ahead of localized outbreaks.
          </div>
        </div>
      </div>

      {/* Chart 3 & Most-Asked Topics Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chart 3: Active Members Adoption (Line Chart) (lg:col-span-6) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-stone-900">
                3. Active Member Adoption Growth (Sample Data)
              </h2>
              <span className="text-[11px] text-stone-500">
                6-Month cumulative enrolment and weekly active users
              </span>
            </div>
            <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded">
              Line Chart
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dynamicActiveMembers} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FAF8F5', borderRadius: '12px', border: '1px solid #D1D5DB', fontSize: '11px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line
                  type="monotone"
                  dataKey="active"
                  name="Weekly Active Members (Sample)"
                  stroke="#2E7D32"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="enrolled"
                  name="Total Registered Members (Sample)"
                  stroke="#0284C7"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[11px] text-stone-500 text-center">
            Sample data · High adoption rate achieved via vernacular mobile simplicity.
          </div>
        </div>

        {/* Most Asked Topics List (lg:col-span-6) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <h2 className="text-sm font-bold text-stone-900">
                4. Most-Asked Agronomy Topics (Sample Data)
              </h2>
              <span className="text-[11px] text-stone-500">
                Aggregated frequently asked inquiries across {selectedCrop}
              </span>
            </div>
            <span className="text-xs font-semibold text-stone-500">
              {dynamicTopics.length} Topics Ranked
            </span>
          </div>

          <div className="divide-y divide-stone-100">
            {dynamicTopics.map((topic, idx) => (
              <div key={idx} className="py-3 flex items-start justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">
                      #{idx + 1}
                    </span>
                    <span className="font-bold text-stone-900">{topic.topic}</span>
                  </div>
                  <div className="text-[11px] text-stone-500 flex items-center gap-2">
                    <span>Crop: {topic.crop}</span>
                    <span>·</span>
                    <span>Volume: {topic.count} farmer inquiries</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-bold text-stone-900 font-mono text-sm block">
                    {topic.percentage}
                  </span>
                  <span
                    className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                      topic.severity === 'High'
                        ? 'bg-red-100 text-red-900'
                        : topic.severity === 'Medium'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {topic.severity} Priority
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
