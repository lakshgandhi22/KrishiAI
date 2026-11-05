/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DEMO_NOTICE } from '../../data/sampleData';
import { useLanguage } from '../../context/LanguageContext';

export const DemoBanner: React.FC = () => {
  const { language } = useLanguage();

  const localizedNotice = {
    en: DEMO_NOTICE,
    hi: "डेमो संस्करण – प्रदर्शित समस्त डेटा एक कॉलेज प्रोजेक्ट का काल्पनिक नमूना है।",
    gu: "ડેમો આવૃત્તિ – દર્શાવેલ તમામ વિગતો કોલેજ પ્રોજેક્ટ માટેનો નમૂનો છે."
  }[language] || DEMO_NOTICE;

  return (
    <aside aria-label="Demo notice banner" className="bg-[#EFEBE9] border-b border-[#D7CCC8] text-[#4E342E] py-1.5 px-4 text-center text-xs font-medium tracking-wide flex items-center justify-center gap-2 select-none">
      <span className="font-semibold text-amber-800 uppercase text-[10px] bg-amber-100/90 px-1.5 py-0.5 rounded border border-amber-300">
        College Prototype
      </span>
      <span>{localizedNotice}</span>
    </aside>
  );
};
