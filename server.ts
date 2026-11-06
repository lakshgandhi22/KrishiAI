/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KrishiAI - Full Stack Server with Gemini AI KrishiMitra Assistant
 */

import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Intelligent fallback agronomist advisor when Gemini API key is not configured or in demo mode
function generateSimulatedAgronomyResponse(query: string, language: string = 'en'): string {
  const q = query.toLowerCase();

  // Hindi responses
  if (language === 'hi' || /[\u0900-\u097F]/.test(query)) {
    if (q.includes('कपास') || q.includes('गुलाबी') || q.includes('सुंडी') || q.includes('bollworm')) {
      return `**कपास में गुलाबी सुंडी (Pink Bollworm) का समन्वित प्रबंधन (IPM):**

1. **फेरोमोन ट्रैप:** खेत में प्रति एकड़ 4-5 ल्योर ट्रैप लगाएं ताकि कीट की उपस्थिति की समय पर निगरानी हो सके।
2. **नीम अर्क (NSKE 5%):** फूल व डोडे बनने के शुरुआती दौर में 5% नीम गिरी अर्क या 1500 ppm नीम तेल (3-5 मिली/लीटर) का छिड़काव करें।
3. **जैविक मित्र कीट:** ट्राइकोग्रामा (Trichogramma bactrae) के ट्राइको-कार्ड 50,000 अंडे प्रति एकड़ प्रति सप्ताह 3 बार लगाएं।
4. **रासायनिक विकल्प (आवश्यकतानुसार):** यदि ईटीएल (ETL - 10% ग्रसित डोडे) पार हो, तो कृषि अधिकारी की सलाह से अनुशंसित कीटनाशक का छिड़काव करें।

*सलाह: किसी भी कीटनाशक के उपयोग से पूर्व अपने नजदीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें।*`;
    }
    if (q.includes('गेहूं') || q.includes('यूरिया') || q.includes('सिंचाई') || q.includes('cri')) {
      return `**गेहूं की फसल में यूरिया एवं सीआरआई (CRI) सिंचाई सलाह:**

1. **पहली सिंचाई (CRI अवस्था):** बुवाई के 20-25 दिन बाद मुकुट जड़ (Crown Root) निकलने के समय पहली सिंचाई अत्यंत आवश्यक है।
2. **यूरिया का पहला टॉप-ड्रेसिंग:** पहली सिंचाई के तुरंत बाद (खेत में पैर टिकने लायक होने पर) प्रति एकड़ 25-30 किग्रा यूरिया (लगभग आधा बैग) छिड़कें।
3. **जिंक का प्रयोग:** यदि बेसल डोज में जिंक नहीं दिया है, तो 0.5% जिंक सल्फेट + 2.5% यूरिया का पर्णीय छिड़काव करें।

*सलाह: जलभराव न होने दें; हल्की और समान सिंचाई करें।*`;
    }
    if (q.includes('टमाटर') || q.includes('टपका') || q.includes('रोग') || q.includes('blight')) {
      return `**टमाटर में पत्ती धब्बा व झुलसा (Leaf Spot / Blight) रोकथाम:**

1. **रोगग्रस्त पत्तियां हटाएं:** नीचे की पीली व संक्रामित पत्तियों को तोड़कर खेत से दूर नष्ट करें।
2. **ड्रिप सिंचाई अपनाएं:** पौधों पर ऊपर से पानी छिड़कने से बचें ताकि फंगस को पनपने की नमी न मिले।
3. **जैविक उपचार:** स्यूडोमोनास फ्लोरेसेंस (Pseudomonas fluorescens) 5 ग्राम प्रति लीटर पानी में घोलकर छिड़कें।
4. **फफूंदनाशक:** लक्षण बढ़ने पर कॉपर ऑक्सीक्लोराइड 50 WP (2.5 ग्राम/लीटर) का छिड़काव करें।

*सलाह: दवा छिड़काव सुबह या शाम के समय शांत मौसम में करें।*`;
    }

    return `**कृषि मित्र (KrishiMitra) - सामान्य कृषि परामर्श:**

आपके प्रश्न "${query}" के संदर्भ में महत्वपूर्ण सिफारिशें:
1. **मिट्टी की नमी जांचें:** कोई भी उर्वरक देने से पहले खेत में पर्याप्त नमी सुनिश्चित करें।
2. **संतुलित पोषण (NPK):** अंधाधुंध रासायनिक खाद से बचें, वर्मीकम्पोस्ट या गोबर की खाद का उपयोग बढ़ाएं।
3. **मौसम का ध्यान रखें:** स्प्रे या सिंचाई से पहले मौसम पूर्वानुमान (वर्षा/तेज हवा) अवश्य देख लें।
4. **स्थानिक सहायता:** विस्तृत निदान हेतु अपने नजदीकी कृषि पर्यवेक्षक या KVK हेल्पलाइन (1800-180-1551) पर बात करें।

*(नोट: यह कृषि प्रोटोटाइप का नमूना परामर्श है।)*`;
  }

  // Gujarati responses
  if (language === 'gu' || /[\u0A80-\u0AFF]/.test(query)) {
    if (q.includes('કપાસ') || q.includes('ગુલાબી') || q.includes('ઈયળ') || q.includes('bollworm')) {
      return `**કપાસમાં ગુલાબી ઈયળ (Pink Bollworm) નું સંકલિત નિયંત્રણ:**

1. **ફેરોમોન ટ્રેપ:** એકરે 5 લ્યુર ટ્રેપ લગાવી નર ફૂદાંની ગણતરી કરો.
2. **લીંબોળીનું અર્ક (NSKE 5%):** ઝીંડવાં બેસવાના સમયે 5% લીંબોળીના અર્ક અથવા 1500 ppm લીમડાના તેલનો છંટકાવ કરો.
3. **ટ્રાઈકોકાર્ડ:** ટ્રાઈકોગ્રામા બેક્ટરીના પરોપજીવી ઈંડા ધરાવતા કાર્ડનો ઉપયોગ કરો.
4. **સલાહ:** ઈટીએલ (ETL) સપાટી વટાવે ત્યારે જ યોગ્ય કૃષિ નિષ્ણાતની ભલામણ મુજબ દવા વાપરો.

*નજીકના કૃષિ વિજ્ઞાન કેન્દ્ર (KVK) અથવા ગ્રામસેવકનો સંપર્ક અવશ્ય કરવો.*`;
    }

    return `**કૃષિ મિત્ર - સહાયક સલાહ:**

આપના પ્રશ્ન "${query}" માટે મુખ્ય મુદ્દાઓ:
1. **પિયત વ્યવસ્થા:** જમીનની જરૂરિયાત મુજબ સમયસર પિયત આપો અને પાણીનો ભરાવો અટકાવો.
2. **ખાતર વ્યવસ્થાપન:** સોઇલ હેલ્થ કાર્ડ મુજબ સંતુલિત ખાતર વાપરો.
3. **હવામાન સુરક્ષા:** વરસાદની આગાહી હોય ત્યારે કોઈપણ છંટકાવ મોકૂફ રાખો.
4. **સહાયતા:** વિશેષ માહિતી માટે કિસાન કૉલ સેન્ટર 1800-180-1551 પર સંપર્ક કરો.`;
  }

  // English responses
  if (q.includes('bollworm') || q.includes('cotton') || q.includes('pink')) {
    return `**Integrated Pest Management (IPM) for Pink Bollworm in Cotton:**

1. **Pheromone Traps:** Install 4-5 sex pheromone traps per acre at 45 days after sowing (DAS) for timely pest population monitoring.
2. **Neem-Based Bio-Spray:** At square and early boll formation, spray 5% Neem Seed Kernel Extract (NSKE) or Azadirachtin (1500 ppm) @ 3-5 ml/L of water.
3. **Biological Control:** Release egg parasitoid *Trichogramma bactrae* @ 50,000 eggs/acre at 7-10 day intervals (3-4 times).
4. **Sanitation:** Regularly collect and safely bury rosette flowers and dropped bolls away from the main field.
5. **Economic Threshold Level (ETL):** If moth catch exceeds 8 moths/trap/night for 3 consecutive days, consult your local KVK agronomist for approved selective spray recommendations.

*Guidance Note: Always wear personal protective equipment (PPE) during any crop spray application.*`;
  }

  if (q.includes('irrigation') || q.includes('soil') || q.includes('water') || q.includes('sandy') || q.includes('interval')) {
    return `**Agronomic Irrigation Guidance for Indian Soil Types:**

1. **Sandy Loam Soils:** Light texture and quick drainage require more frequent, lighter waterings (every 4-6 days during summer, 7-9 days in winter).
2. **Clay Soils:** High water holding capacity; avoid over-irrigation to prevent root hypoxia. Maintain 10-14 day intervals depending on temperature.
3. **Critical Growth Stages:** Never subject crops to water stress during Flowering, Square/Pegging formation, or Grain filling.
4. **Water Conservation:** Drip irrigation reduces water consumption by 35-45% while decreasing fungal weed pressure by keeping foliage dry.
5. **Weather Watch:** Check the 5-day forecast. If rain chance exceeds 60%, skip upcoming irrigation cycle.`;
  }

  if (q.includes('wheat') || q.includes('urea') || q.includes('top-dressing') || q.includes('nitrogen')) {
    return `**Wheat Fertilizer & Critical Sowing Recommendations:**

1. **First Top-Dressing (CRI Stage):** At 21-25 days after sowing (Crown Root Initiation), apply the first 1/3 split dose of Nitrogen (approx 25-30 kg Urea per acre) immediately following the first light irrigation.
2. **Second Top-Dressing (Tillering Stage):** Apply remaining Nitrogen at jointing/tillering (around 45-50 DAS) before flowering.
3. **Zinc Correction:** If zinc deficiency occurs (pale yellow leaves), foliar spray 0.5% Zinc Sulphate heptahydrate (21% Zn) with 2.5% urea.
4. **Fungicide Caution:** Watch for signs of yellow/brown rust in cool, humid mornings. Consult your district Agriculture Officer immediately if yellow pustules appear.`;
  }

  if (q.includes('tomato') || q.includes('leaf spot') || q.includes('blight') || q.includes('ring')) {
    return `**Tomato Leaf Spot & Early Blight Diagnostic Care:**

1. **Symptom Review:** Concentric target-like brown/black rings surrounded by yellow halos are characteristic of Early Blight (*Alternaria solani*) or Septoria leaf spot.
2. **Airflow & Staking:** Stake tomato vines and prune lower suckers to prevent foliage touching wet soil.
3. **Irrigation Protocol:** Never irrigate with overhead sprinklers; use furrow or drip lines to keep canopy foliage dry.
4. **Preventive Organic Sprays:** Apply *Pseudomonas fluorescens* (5g/L) or Copper Oxychloride 50 WP (2.5 g/L) at first symptom appearance.
5. **Crop Rotation:** Do not plant Solanaceous crops (potato, brinjal, chilli) on the same plot consecutively.`;
  }

  if (q.includes('fpo') || q.includes('scheme') || q.includes('pm-kisan') || q.includes('mandi') || q.includes('price')) {
    return `**FPO & Farmer Welfare Scheme Information:**

1. **PM-KISAN:** Provides income support of ₹6,000 annually in three equal installments to landholding farmer families.
2. **e-NAM (National Agriculture Market):** Unified national electronic portal for trading agricultural commodities for transparent price discovery.
3. **FPO Formation Scheme (10,000 FPOs):** Central sector scheme providing matching equity grants up to ₹15 lakh per FPO and credit guarantee coverage up to ₹2 crore.
4. **Custom Hiring Centers (CHC):** Subsidies (40-50%) available through State Agriculture Departments to establish machinery banks for small and marginal members.`;
  }

  return `**KrishiMitra Agronomic Advisory:**

Regarding your inquiry on "${query}":
1. **Soil & Nutrients:** Always base fertilizer doses on your official Soil Health Card recommendations to avoid soil acidification.
2. **Integrated Pest Management:** Prioritize non-chemical methods (light traps, bio-fungicides like Trichoderma viride, neem formulations) before synthetic chemicals.
3. **Foliar Health:** Inspect underside of leaves every 4-5 days during morning hours for early pest detection.
4. **Local Extension:** For region-specific weather alerts and localized seed varieties, consult your district Krishi Vigyan Kendra (KVK) or dial the Kisan Call Centre at 1800-180-1551.

*Note: This response is provided as college prototype demonstration data. For real-time field applications, always verify with certified agronomists.*`;
}

async function startServer() {
  const app = express();
  // AI Studio requires the dev server to run strictly on port 3000 (nginx listens on 8080)
  const PORT = 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json());

  // Check if a genuine Gemini API key (starts with AIzaSy) is configured
  const rawKey = process.env.GEMINI_API_KEY;
  const isLiveGemini = Boolean(
    rawKey &&
    rawKey !== 'MY_GEMINI_API_KEY' &&
    rawKey.startsWith('AIzaSy') &&
    rawKey.trim().length >= 30
  );

  // Assistant Chat API endpoint
  app.post('/api/assistant/chat', async (req: Request, res: Response) => {
    try {
      const { message, conversationHistory = [], language = 'en' } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message text is required' });
      }

      // If live Gemini API key is not configured, return simulated agronomist guidance immediately
      if (!isLiveGemini) {
        const simulatedReply = generateSimulatedAgronomyResponse(message, language);
        return res.json({
          reply: simulatedReply,
          mode: 'simulated_demo',
          provider: 'KrishiMitra Agronomy Knowledge Engine (Demo Mode)',
        });
      }

      // Live Gemini 3.8 Flash path
      const ai = new GoogleGenAI({
        apiKey: rawKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const langMap: Record<string, string> = {
        en: 'English',
        hi: 'Hindi (हिन्दी)',
        gu: 'Gujarati (ગુજરાતી)',
      };
      const targetLang = langMap[language] || 'English';

      const systemInstruction = `You are "KrishiMitra" (कृषि मित्र), an expert, trusted, and empathetic agricultural AI assistant designed specifically for smallholder farmers and Farmer Producer Organisations (FPOs) across India.
Your mission is to provide actionable, scientifically sound, and easy-to-understand agronomy guidance in the farmer's vernacular language.

Preferred Output Language: ${targetLang}.
- If the user writes or selects Hindi, respond in clean, respectful Hindi with common agricultural terms (जैसे खाद, बुवाई, कीट, रोग, सिंचाई, एनपीके).
- If the user writes or selects Gujarati, respond in Gujarati.
- If in English, respond in clear, simple English.

Core Competencies:
1. Crop cultivation, sowing schedules, and spacing for Indian staple crops (Cotton, Groundnut, Wheat, Tomato, Paddy, Onion, Mustard, Soybean, Sugarcane, Pulses).
2. Integrated Pest Management (IPM), recognizing symptoms (e.g., Pink bollworm, armyworm, leaf spot, powdery mildew), and promoting non-chemical/biological remedies (Neem kernel extract, pheromone traps, Trichoderma) alongside safe chemical precautions.
3. Volumetric water management, drip irrigation intervals, and heatwave precautions.
4. Soil health, FYM (farmyard manure), composting, and balanced fertilizer top-dressing.
5. Government support programs in India (PM-KISAN, PMFBY, Soil Health Card, e-NAM Mandi rates, KVK advisory services).

Formatting Rules:
- Keep answers concise, direct, and well-structured with clear bullet points.
- Do not overwhelm with excessive jargon.
- Always include a short friendly disclaimer: "Note: Always confirm dosage with your local Krishi Vigyan Kendra (KVK) or agriculture officer before application."`;

      // Structure conversational contents
      const contents = [
        ...conversationHistory.map((item: { role: string; content: string }) => ({
          role: item.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: item.content }],
        })),
        {
          role: 'user',
          parts: [{ text: message }],
        },
      ];

      // Use a strict timeout promise to guard against hanging connections
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('AI response timed out')), 2500);
      });

      const generatePromise = ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents,
        config: {
          systemInstruction,
        },
      });

      const response: any = await Promise.race([generatePromise, timeoutPromise]);
      const reply = response.text || 'Unable to generate response. Please try again.';
      return res.json({ reply, mode: 'live_gemini', provider: 'Gemini 3.8 Flash' });
    } catch (error: any) {
      console.warn('Gemini live call error or timeout, falling back to simulated agronomy response:', error.message);
      // Fallback gracefully so the user always receives practical agricultural advice
      const fallbackReply = generateSimulatedAgronomyResponse(req.body.message || '', req.body.language || 'en');
      return res.json({
        reply: fallbackReply,
        mode: 'fallback_demo',
        notice: 'Live AI request timed out or unconfigured. Provided verified sample agronomic guidance.',
      });
    }
  });

  // Environment routing: Vite middleware in dev, static dist in production
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KrishiAI server with KrishiMitra AI listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start KrishiAI server:', err);
  process.exit(1);
});
