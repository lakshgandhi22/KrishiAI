/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Crop Disease Check [/disease]
 * Requirements:
 * - Image upload box with preview
 * - On "Analyse", wait 1.5 seconds with loading animation
 * - Show FIXED sample result card:
 *   - Possible issue: "Possible leaf spot – example only"
 *   - Confidence level: "Medium, 68%"
 *   - 3 suggested next steps
 *   - Clear warning: "Sample output. Confirm with your local agriculture officer or Krishi Vigyan Kendra before using any pesticide."
 * - "Send to expert review" button that shows confirmation message
 * - 3D rotating leaf showing coloured spots
 */

import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, AlertOctagon, Send, RotateCcw, ShieldCheck } from 'lucide-react';
import { LeafDiseaseScene } from '../components/3d/LeafDiseaseScene';
import { DISEASE_CHECK_DATA } from '../data/sampleData';
import { useLanguage } from '../context/LanguageContext';

export const CropDiseasePage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='400' height='300' fill='%23F1F8E9'/><path d='M200 40 C300 80 320 200 200 260 C80 200 100 80 200 40 Z' fill='%234CAF50'/><path d='M200 40 L200 260' stroke='%232E7D32' stroke-width='4'/><circle cx='240' cy='140' r='16' fill='%235D4037'/><circle cx='240' cy='140' r='24' fill='%23FACC15' fill-opacity='0.4'/><circle cx='160' cy='180' r='12' fill='%235D4037'/><circle cx='160' cy='180' r='18' fill='%23FACC15' fill-opacity='0.4'/><text x='200' y='285' font-family='sans-serif' font-size='12' fill='%232E7D32' text-anchor='middle'>Sample Crop Leaf with Cercospora Spot</text></svg>"
  );
  const [selectedSampleName, setSelectedSampleName] = useState<string>("Sample 1: Groundnut Leaf Spot");
  const [isAnalysing, setIsAnalysing] = useState<boolean>(false);
  const [hasAnalysed, setHasAnalysed] = useState<boolean>(true); // Pre-analysed on mount so user sees result immediately, or can re-analyse!
  const [expertReviewSent, setExpertReviewSent] = useState<boolean>(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setSelectedSampleName(file.name);
        setHasAnalysed(false);
        setExpertReviewSent(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSampleSelect = (sample: typeof DISEASE_CHECK_DATA.sampleImageOptions[0]) => {
    // Generate inline illustration preview for sample
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='400' height='300' fill='%23F1F8E9'/><path d='M200 40 C300 80 320 200 200 260 C80 200 100 80 200 40 Z' fill='%234CAF50'/><path d='M200 40 L200 260' stroke='%232E7D32' stroke-width='4'/><circle cx='240' cy='140' r='16' fill='%235D4037'/><circle cx='240' cy='140' r='24' fill='%23FACC15' fill-opacity='0.4'/><circle cx='160' cy='180' r='12' fill='%235D4037'/><text x='200' y='285' font-family='sans-serif' font-size='12' fill='%232E7D32' text-anchor='middle'>${sample.name}</text></svg>`;
    setSelectedImage(`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`);
    setSelectedSampleName(sample.name);
    setHasAnalysed(false);
    setExpertReviewSent(false);
  };

  const runAnalysis = () => {
    setIsAnalysing(true);
    setHasAnalysed(false);
    setExpertReviewSent(false);

    // Wait 1.5 seconds with loading animation
    setTimeout(() => {
      setIsAnalysing(false);
      setHasAnalysed(true);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Introduction */}
      <div className="max-w-3xl space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-900 border border-emerald-300 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Foliar Disease Classifier (Demonstration Model)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
          {t.navDisease}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          Upload an image of a suspicious crop leaf or select a pre-loaded sample. The system simulates neural visual lesion detection with 3D pathology mapping and agronomic recommendations.
        </p>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image Upload & Preview (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Upload Dropzone */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-stone-900">1. Select Leaf Photo</h2>

            {/* Hidden File Input */}
            <input
              id="leafFileInput"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
            />

            <label
              htmlFor="leafFileInput"
              className="border-2 border-dashed border-stone-300 hover:border-emerald-600 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-[#FAF8F5] group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800 mb-3 group-hover:scale-105 transition-transform">
                <UploadCloud className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-stone-900 group-hover:text-emerald-800">
                Click to browse device photos
              </span>
              <span className="text-[11px] text-stone-500 mt-1">
                PNG, JPG or WebP (Smartphone field photo)
              </span>
            </label>

            {/* Quick Demo Sample Selector */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <span className="text-xs font-bold text-stone-700 block">
                Or choose a demo test sample:
              </span>
              <div className="grid grid-cols-1 gap-2">
                {DISEASE_CHECK_DATA.sampleImageOptions.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSampleSelect(sample)}
                    className={`text-left p-2.5 rounded-xl border text-xs transition-colors flex items-center justify-between ${
                      selectedSampleName === sample.name
                        ? 'bg-emerald-50 border-emerald-500 font-bold text-emerald-950'
                        : 'bg-[#FAF8F5] border-stone-200 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <div>
                      <span className="block">{sample.name}</span>
                      <span className="text-[10px] text-stone-500">{sample.description}</span>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white border border-stone-200 text-stone-600 shrink-0 ml-2">
                      {sample.suggestedCrop}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Current Image Preview & Action */}
            {selectedImage && (
              <div className="space-y-3 pt-2">
                <div className="relative rounded-xl overflow-hidden border border-stone-200 bg-stone-100 aspect-4/3 flex items-center justify-center">
                  <img
                    src={selectedImage}
                    alt="Uploaded leaf preview"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute bottom-2 left-2 bg-stone-900/70 text-white text-[10px] px-2 py-0.5 rounded font-mono">
                    {selectedSampleName}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={runAnalysis}
                  disabled={isAnalysing}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-800 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {isAnalysing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Analysing Leaf (1.5s simulated scan)...</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{t.analyseButton}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: 3D Leaf Model & Fixed Result Card (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 3D Interactive Rotating Leaf Scene */}
          <div className="bg-white p-3 rounded-3xl border border-stone-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between px-2 pt-1">
              <span className="text-xs font-bold text-stone-900">
                2. 3D Leaf Pathology Inspection
              </span>
              <span className="text-[11px] text-stone-500">
                Coloured spots indicate necrotic fungal lesions
              </span>
            </div>
            <LeafDiseaseScene
              showSpots={hasAnalysed}
              diseaseName={DISEASE_CHECK_DATA.fixedResult.possibleIssue}
              isAnalysing={isAnalysing}
            />
          </div>

          {/* Fixed Sample Result Card */}
          {hasAnalysed && (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-emerald-200 shadow-md space-y-5 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Diagnostic Analysis Complete
                  </span>
                  <h3 className="text-xl font-extrabold text-stone-900 mt-1">
                    {DISEASE_CHECK_DATA.fixedResult.possibleIssue}
                  </h3>
                  <div className="text-xs text-stone-500 mt-0.5">
                    Pathogen: {DISEASE_CHECK_DATA.fixedResult.pathogenCategory}
                  </div>
                </div>

                <div className="text-right sm:text-right bg-amber-50 border border-amber-200 p-2.5 rounded-xl">
                  <span className="text-[11px] text-amber-800 font-semibold block">Confidence Level:</span>
                  <span className="text-base font-extrabold text-amber-950 font-mono">
                    {DISEASE_CHECK_DATA.fixedResult.confidenceLevel}
                  </span>
                </div>
              </div>

              {/* 3 Suggested Next Steps */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                  Recommended Immediate Steps:
                </h4>
                <ul className="space-y-2.5">
                  {DISEASE_CHECK_DATA.fixedResult.suggestedSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700 leading-relaxed bg-[#FAF8F5] p-3 rounded-xl border border-stone-200">
                      <span className="w-5 h-5 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center shrink-0 text-[11px]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clear Official Warning */}
              <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-300 text-amber-950 flex items-start gap-3">
                <AlertOctagon className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <span className="font-bold block">Advisory & Regulatory Warning:</span>
                  <p className="leading-relaxed">
                    {DISEASE_CHECK_DATA.fixedResult.officialWarning}
                  </p>
                </div>
              </div>

              {/* Send to Expert Review Action */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpertReviewSent(true)}
                  className="py-2.5 px-4 rounded-xl bg-stone-900 text-white font-bold text-xs hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.sendToExpert}</span>
                </button>

                <span className="text-[11px] text-stone-500 text-center sm:text-right">
                  Routed to assigned KVK extension agronomist
                </span>
              </div>

              {/* Confirmation Message */}
              {expertReviewSent && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 flex items-start gap-3 animate-in fade-in duration-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <span className="font-bold block">Expert Review Queued Successfully</span>
                    <p className="leading-relaxed">
                      {DISEASE_CHECK_DATA.fixedResult.expertConfirmationMessage}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
