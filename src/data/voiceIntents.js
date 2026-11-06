/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Scripted sample intents and conversation logic for KrishiAI Voice Assistant.
 * Supports English, Hindi, and Gujarati with keywords, transliterated terms,
 * and conversational answers (2-3 simple sentences).
 */

export const VOICE_INTENTS = [
  // 1. Navigation: Weather
  {
    id: "nav_weather",
    navigateTo: "/weather",
    keywords: [
      "open weather", "show weather", "go to weather", "weather page",
      "mausam kholo", "mausam page", "mausam dikhao", "मौसम खोलो", "मौसम दिखाओ",
      "havaman kholo", "havaman jovo", "havaman page", "હવામાન ખોલો", "હવામાન જુઓ"
    ],
    responses: {
      en: "Opening the Weather Dashboard. Here you can check the 5-day forecast, rain chances, and wind warnings.",
      hi: "मौसम डैशबोर्ड खोला जा रहा है। यहाँ आप 5 दिनों का पूर्वानुमान, बारिश की संभावना और अलर्ट देख सकते हैं।",
      gu: "હવામાન ડેશબોર્ડ ખોલી રહ્યા છીએ. અહીં તમે આગામી 5 દિવસની આગાહી, વરસાદની શક્યતા અને પવનની ગતિ જોઈ શકો છો."
    }
  },

  // 2. Navigation: Irrigation
  {
    id: "nav_irrigation",
    navigateTo: "/irrigation",
    keywords: [
      "open irrigation", "show irrigation", "go to irrigation", "irrigation advisor", "water page",
      "sinchai kholo", "sinchai page", "pani page", "सिंचाई खोलो", "सिंचाई पेज",
      "piyad kholo", "piyat kholo", "piyad page", "પિયત ખોલો", "સિંચાઈ ખોલો"
    ],
    responses: {
      en: "Opening the Irrigation Advisor. You can calculate the exact water requirement based on your crop, soil type, and rain history.",
      hi: "सिंचाई सलाहकार खोला जा रहा है। यहाँ आप अपनी फसल, मिट्टी के प्रकार और वर्षा के अनुसार पानी की सही मात्रा जान सकते हैं।",
      gu: "પિયત સલાહકાર ખોલી રહ્યા છીએ. અહીં આપના પાક, જમીનનો પ્રકાર અને વરસાદ મુજબ પાણીની જરૂરિયાત ગણી શકો છો."
    }
  },

  // 3. Navigation: Disease Check
  {
    id: "nav_disease",
    navigateTo: "/disease",
    keywords: [
      "open disease", "open disease check", "disease page", "go to disease",
      "rog janch kholo", "bimari janch kholo", "bimari page", "रोग जांच खोलो", "बीमारी जांच खोलो",
      "rog tapaso kholo", "rog check kholo", "પાક રોગ તપાસ પેજ", "રોગ તપાસ ખોલો"
    ],
    responses: {
      en: "Opening Crop Disease Check. Upload a photo of the affected leaf to view sample diagnostic advice and steps.",
      hi: "फसल रोग जांच खोली जा रही है। ग्रसित पत्ती का फोटो अपलोड करके संभावित रोग और रोकथाम के उपाय देखें।",
      gu: "પાક રોગ તપાસ ખોલી રહ્યા છીએ. અસરગ્રસ્ત પાંદડાનો ફોટો અપલોડ કરી નમૂના નિદાન અને ઉપાયો જોઈ શકો છો."
    }
  },

  // 4. Navigation: Pricing
  {
    id: "nav_pricing",
    navigateTo: "/pricing",
    keywords: [
      "open pricing", "show plans", "pricing page", "subscription page",
      "mulya kholo", "kimat kholo", "plans kholo", "मूल्य सूची खोलो", "दाम खोलो",
      "bhav patrak kholo", "kimat page", "કિંમત ખોલો", "પ્લાન ખોલો"
    ],
    responses: {
      en: "Opening the Pricing page. Our plans range from ₹599 per year for farmers to ₹30,000 per year for FPO cooperatives.",
      hi: "मूल्य निर्धारण पेज खोला जा रहा है। हमारे प्लान किसानों के लिए ₹599 प्रति वर्ष और FPO के लिए ₹30,000 प्रति वर्ष हैं।",
      gu: "યોજનાઓ અને કિંમત પેજ ખોલી રહ્યા છીએ. અમારા પ્લાન ખેડૂતો માટે વાર્ષિક ₹599 અને FPO સહકારી માટે ₹30,000 છે."
    }
  },

  // 5. Navigation: Crop Care Calendar
  {
    id: "nav_care",
    navigateTo: "/care",
    keywords: [
      "open crop care", "crop care", "care calendar", "seasonal tips",
      "dekhbhal kholo", "fasal dekhbhal", "फसल देखभाल खोलो", "कैलेंडर खोलो",
      "pak sanrakshan", "pak dekhbhal", "પાક સંભાળ ખોલો", "પાક કેલેન્ડર"
    ],
    responses: {
      en: "Opening Crop Care Advisory. Explore stage-by-stage prevention tips and seasonal operations for cotton, groundnut, and wheat.",
      hi: "फसल देखभाल सलाहकार खोला जा रहा है। यहाँ कपास, मूंगफली और गेहूं के लिए मौसम अनुसार सलाह उपलब्ध है।",
      gu: "પાક સંભાળ સલાહકાર ખોલી રહ્યા છીએ. અહીં કપાસ, મગફળી અને ઘઉં માટે તબક્કાવાર રોગ નિવારણ પદ્ધતિઓ જોઈ શકો છો."
    }
  },

  // 6. Navigation: Farmer Dashboard
  {
    id: "nav_farmer",
    navigateTo: "/farmer",
    keywords: [
      "open farmer dashboard", "farmer dashboard", "my dashboard",
      "kisan dashboard", "kisan page", "किसान डैशबोर्ड", "किसान पेज",
      "khedut dashboard", "ખેડૂત ડેશબોર્ડ"
    ],
    responses: {
      en: "Opening Farmer Dashboard. Check your crop alerts, today's weather, and quick agronomy tools.",
      hi: "किसान डैशबोर्ड खोला जा रहा है। यहाँ अपनी फसल के अलर्ट, आज का मौसम और मुख्य टूल्स देखें।",
      gu: "ખેડૂત ડેશબોર્ડ ખોલી રહ્યા છીએ. તમારા પાક ચેતવણીઓ, આજનું હવામાન અને સાધનો જુઓ."
    }
  },

  // 7. Navigation: FPO Dashboard
  {
    id: "nav_fpo",
    navigateTo: "/fpo",
    keywords: [
      "open fpo dashboard", "fpo dashboard", "cooperative dashboard",
      "fpo dashboard kholo", "fpo page", "एफपीओ डैशबोर्ड",
      "fpo portal", "એફપીઓ ડેશબોર્ડ"
    ],
    responses: {
      en: "Opening FPO Cooperative Dashboard. You can analyze member queries, village-level reports, and disease outbreaks.",
      hi: "FPO डैशबोर्ड खोला जा रहा है। यहाँ सदस्य किसानों के सवाल, गांव अनुसार रिपोर्ट और ग्राफ देख सकते हैं।",
      gu: "FPO ડેશબોર્ડ ખોલી રહ્યા છીએ. અહીં સભ્યોના પ્રશ્નો, ગામ મુજબ અહેવાલો અને આંકડાકીય ચાર્ટ જોઈ શકો છો."
    }
  },

  // 8. Greeting Intent
  {
    id: "greeting",
    keywords: [
      "hello", "hi", "namaste", "kem cho", "ram ram", "good morning", "good evening", "hey",
      "नमस्ते", "प्रणाम", "राम राम", "केम छो", "નમસ્તે", "કેમ છો", "રામ રામ"
    ],
    responses: {
      en: "Namaste! Welcome to KrishiAI. I can help you with crop disease diagnosis, weather alerts, irrigation advice, and crop care tips. What would you like to know?",
      hi: "नमस्ते किसान भाई! कृषि मित्र में आपका स्वागत है। मैं फसल रोग पहचान, मौसम की चेतावनी, सिंचाई और फसल देखभाल में आपकी सहायता कर सकता हूँ। आप क्या जानना चाहते हैं?",
      gu: "નમસ્તે ખેડૂત મિત્ર! કૃષિAI માં આપનું સ્વાગત છે. હું પાકના રોગની તપાસ, હવામાન આગાહી, પિયત ગણતરી અને પાક સંભાળમાં મદદ કરી શકું છું. આપ શું જાણવા માંગો છો?"
    }
  },

  // 9. What KrishiAI Can Do
  {
    id: "what_krishiai_does",
    keywords: [
      "what can you do", "features", "what is krishiai", "help me", "how does it work", "services",
      "kya kar sakte ho", "krishiai kya hai", "kya suvidha hai", "क्या कर सकते हो", "कृषि क्या है", "मदद करो",
      "shu kari shako", "krishiai shu che", "madad karo", "શું કરી શકો છો", "કૃષિ શું છે"
    ],
    responses: {
      en: "KrishiAI is a smart farming assistant for farmers and FPOs. It provides 3D farm simulations, leaf disease checks, 5-day weather forecasts, irrigation calculators, and crop care calendars.",
      hi: "कृषिAI छोटे किसानों और FPO के लिए एक स्मार्ट कृषि सहायक है। यह फसल रोग जांच, 5-दिवसीय मौसम पूर्वानुमान, सिंचाई की सही मात्रा और फसल देखभाल कैलेंडर प्रदान करता है।",
      gu: "કૃષિAI ખેડૂતો અને FPO માટે સ્માર્ટ સહાયક છે. તે પાકના પાંદડાના રોગ તપાસવા, 5 દિવસનું હવામાન, પિયત કેલ્ક્યુલેટર અને પાક સંભાળ માટે ઉપયોગી સલાહ આપે છે."
    }
  },

  // 10. Crop Disease Help (Explaining clear photo + open Disease page)
  {
    id: "crop_disease",
    navigateTo: "/disease",
    keywords: [
      "crop disease", "leaf spot", "fungus", "pest", "disease check", "blight", "yellow leaves", "leaf photo", "insect",
      "patta kharab", "rog", "bimari", "keeda", "patti suk rahi hai", "पत्ता खराब", "रोग", "कीड़ा", "बीमारी", "पत्ती",
      "pan par tapka", "paan sukai che", "rog tapaso", "jiwat", "રોગ", "જીવાત", "પાંદડા પર ટપકા", "ઇયળ"
    ],
    responses: {
      en: "To check crop disease, take a clear close-up photo of the leaf in daylight with spots in focus, then open our Disease Check page. I am opening the Disease Check page now for you to upload your sample photo.",
      hi: "फसल रोग जांच के लिए दिन के उजाले में पत्ती का साफ और नजदीकी फोटो लें ताकि धब्बे साफ दिखें। मैं आपके लिए रोग जांच पेज खोल रहा हूँ जहाँ आप फोटो अपलोड करके नमूना जांच देख सकते हैं।",
      gu: "પાકના રોગની તપાસ માટે દિવસના અજવાળામાં અસરગ્રસ્ત પાંદડાનો સ્પષ્ટ ફોટો લો જેથી ટપકાં બરાબર દેખાય. હું તમારા માટે પાક રોગ તપાસ પેજ ખોલી રહ્યો છું જ્યાં તમે ફોટો અપલોડ કરી શકો છો."
    }
  },

  // 11. Weather Today & Rain Alerts
  {
    id: "weather_today",
    navigateTo: "/weather",
    keywords: [
      "weather", "rain", "rain alert", "today weather", "forecast", "temperature", "wind",
      "mausam", "barish", "barsat", "tapman", "hawa", "मौसम", "बारिश", "तापमान", "हवा",
      "havaman", "varsad", "varsat", "tapman", "હવામાન", "વરસાદ", "તાપમાન", "આગાહી"
    ],
    responses: {
      en: "Today is partly cloudy with temperatures around 32 degrees Celsius and a low chance of rain. However, rain is expected on Day 3, so avoid pesticide spraying before heavy rain.",
      hi: "आज आंशिक रूप से बादल छाए रहेंगे, तापमान लगभग 32 डिग्री सेल्सियस रहेगा और बारिश की संभावना कम है। तीसरे दिन बारिश की संभावना है, इसलिए कीटनाशक का छिड़काव बारिश के बाद ही करें।",
      gu: "આજે હળવા વાદળછાયું વાતાવરણ રહેશે અને તાપમાન 32 ડિગ્રી સેલ્સિયસ આસપાસ રહેશે. ત્રીજા દિવસે વરસાદની આગાહી હોવાથી ખેતરમાં દવાનો છંટકાવ વરસાદ પછી જ કરવો."
    }
  },

  // 12. When to Irrigate
  {
    id: "when_to_irrigate",
    navigateTo: "/irrigation",
    keywords: [
      "when to irrigate", "irrigation", "water field", "how much water", "drip", "moisture",
      "sinchai kab kare", "pani kab de", "pani kitna de", "सिंचाई कब करें", "पानी कब दें", "सिंचाई",
      "piyad kayre aapvu", "pani kyare pivdavvu", "ketlu pani", "પિયત ક્યારે આપવું", "પાણી કેટલું આપવું", "સિંચાઈ"
    ],
    responses: {
      en: "Irrigate in the early morning or late evening to minimize evaporation. If rain is expected within 48 hours or the soil feels moist 3 inches below the surface, skip irrigation to prevent root rot.",
      hi: "सिंचाई हमेशा सुबह जल्दी या शाम के समय करें ताकि पानी भाप बनकर न उड़े। यदि 48 घंटे में बारिश का अनुमान हो या 3 इंच गहराई पर मिट्टी में नमी हो, तो सिंचाई टाल दें।",
      gu: "પિયત વહેલી સવારે અથવા સાંજે આપો જેથી બાષ્પીભવન ઓછું થાય. જો આગામી 48 કલાકમાં વરસાદની શક્યતા હોય અથવા જમીનમાં પૂરતો ભેજ હોય, તો પિયત આપવાનું ટાળો."
    }
  },

  // 13. Crop Care: Cotton
  {
    id: "crop_cotton",
    keywords: [
      "cotton", "pink bollworm", "cotton care", "bollworm",
      "kapas", "sundi", "kapas me rog", "कपास", "गुलाबी सुंडी", "डोडा",
      "kapaas", "iyad", "gulabi iyad", "કપાસ", "ગુલાબી ઈયળ"
    ],
    responses: {
      en: "For cotton, install 5 pheromone traps per acre to monitor Pink Bollworm. Spray 5% Neem seed kernel extract during flowering, and avoid excess urea which attracts sucking pests.",
      hi: "कपास में गुलाबी सुंडी की निगरानी के लिए प्रति एकड़ 5 फेरोमोन ट्रैप लगाएं। फूल आने पर 5% नीम अर्क का छिड़काव करें और अधिक यूरिया देने से बचें।",
      gu: "કપાસમાં ગુલાબી ઈયળના નિયંત્રણ માટે એકરે 5 ફેરોમોન ટ્રેપ લગાવો. ફૂલ અવસ્થાએ 5% લીંબોળીના અર્કનો છંટકાવ કરો અને વધુ પડતો યુરિયા આપવાનું ટાળો."
    }
  },

  // 14. Crop Care: Groundnut
  {
    id: "crop_groundnut",
    keywords: [
      "groundnut", "peanut", "tikka", "groundnut care", "pod",
      "mungfali", "moongfali", "tikka rog", "मूंगफली", "टिक्का", "मूंगफली में रोग",
      "magfali", "mandvi", "મગફળી", "માંડવી", "ટિક્કા રોગ"
    ],
    responses: {
      en: "For groundnut, apply gypsum at 35 to 40 days to ensure well-filled pods. To prevent Tikka leaf spot, spray bio-fungicide like Trichoderma and maintain good drainage.",
      hi: "मूंगफली में दाना अच्छा बनने के लिए 35 से 40 दिन पर जिप्सम डालें। टिक्का पत्ती धब्बा रोग से बचाव के लिए ट्राइकोडर्मा का प्रयोग करें और खेत में जलभराव न होने दें।",
      gu: "મગફળીમાં ડોડવા ભરાવા માટે 35 થી 40 દિવસે જીપ્સમ આપો. ટિક્કા પાન ટપકાંના રોગ અટકાવવા ટ્રાઈકોડર્માનો ઉપયોગ કરો અને પાણી ભરાવા ન દો."
    }
  },

  // 15. Crop Care: Wheat
  {
    id: "crop_wheat",
    keywords: [
      "wheat", "yellow rust", "wheat care", "cri stage", "wheat sowing",
      "gehu", "gehun", "peela gerua", "यूरिया", "गेहूं", "गेहूँ", "सीआरआई",
      "ghau", "ghao", "ghau ni kheti", "ઘઉં", "ઘઉંમાં ખાતર"
    ],
    responses: {
      en: "For wheat, the first irrigation at 21 days during the Crown Root stage is critical. Apply the first dose of urea right after this irrigation, and inspect fields weekly for yellow rust.",
      hi: "गेहूं में बुवाई के 21 दिन बाद मुकुट जड़ यानी सीआरआई अवस्था पर पहली सिंचाई बेहद जरूरी है। इसके तुरंत बाद यूरिया की पहली खुराक दें और पीले रतुआ रोग पर नजर रखें।",
      gu: "ઘઉંમાં વાવણી પછી 21 દિવસે મુકુટ મૂળ (CRI) અવસ્થાએ પહેલું પિયત આપવું ખૂબ જરૂરી છે. આ પિયત પછી તરત યુરિયા આપો અને ગેરુ રોગની તપાસ કરો."
    }
  },

  // 16. Crop Care: Tomato
  {
    id: "crop_tomato",
    keywords: [
      "tomato", "early blight", "tomato care", "fruit borer",
      "tamatar", "tamatar me rog", "टमाटर", "टमाटर में रोग", "झुलसा",
      "tameta", "ટામેટા", "ટામેટામાં રોગ"
    ],
    responses: {
      en: "For tomatoes, stake plants to keep leaves off wet soil. Avoid overhead sprinkling to prevent early blight, and install bird perches to naturally control fruit borer caterpillars.",
      hi: "टमाटर के पौधों को बांस के सहारे बांधें ताकि पत्तियां गीली मिट्टी को न छुएं। झुलसा रोग से बचने के लिए ऊपर से पानी न छिड़कें और फल छेदक कीट के लिए जैविक उपाय अपनाएं।",
      gu: "ટામેટાના છોડને ટેકો આપી બાંધો જેથી પાંદડા ભીની માટીને ન અડે. પાન સૂકાવાના રોગથી બચવા ઉપરથી પાણી ન છાંટો અને ફળ કોરી ખાનાર ઈયળનું ધ્યાન રાખો."
    }
  },

  // 17. Crop Care: Paddy (Rice)
  {
    id: "crop_paddy",
    keywords: [
      "paddy", "rice", "stem borer", "blast", "paddy care",
      "dhan", "chawal", "dhan me rog", "धान", "चावल", "तना छेदक", "झोंका",
      "dangar", "dangar ni kheti", "ડાંગર", "ચોખા", "ગાભમારાની ઈયળ"
    ],
    responses: {
      en: "For paddy, maintain 2 to 3 centimeters of standing water during the tillering stage. Apply balanced potash to strengthen stems against blast disease and lodging.",
      hi: "धान की फसल में कल्ले फूटने के समय 2 से 3 सेंटीमीटर पानी बनाकर रखें। झोंका रोग से बचाव और तने को मजबूत करने के लिए पोटाश का संतुलित उपयोग करें।",
      gu: "ડાંગરના પાકમાં ફૂટ અવસ્થાએ 2 થી 3 સેન્ટિમીટર પાણી ભરેલું રાખો. રોગ સામે રક્ષણ અને છોડને મજબૂત રાખવા પોટાશ ખાતર યોગ્ય માત્રામાં આપો."
    }
  },

  // 18. Pricing in Rupees
  {
    id: "pricing_info",
    navigateTo: "/pricing",
    keywords: [
      "price", "pricing", "cost", "rupees", "subscription", "fee", "how much", "charges",
      "kitna kharch", "kimat", "mulya", "rupaye", "kya charge hai", "मूल्य", "दाम", "कीमत", "कितना खर्च", "रुपये",
      "ketla rupiya", "bhav", "kharch", "કિંમત", "રૂપિયા", "કેટલા રૂપિયા"
    ],
    responses: {
      en: "KrishiAI is free for members of participating FPO cooperatives. Individual Farmer Premium is ₹599 per year or ₹59 per month, while FPO standard plans start at ₹30,000 per year.",
      hi: "सहकारी FPO से जुड़े किसान सदस्यों के लिए यह सेवा मुफ्त है। व्यक्तिगत किसान प्रीमियम केवल ₹599 प्रति वर्ष या ₹59 प्रति माह है, और FPO प्लान ₹30,000 प्रति वर्ष से शुरू होता है।",
      gu: "ભાગીદાર FPO ના સભ્યો માટે આ સેવા મફત છે. વ્યક્તિગત ખેડૂત પ્રીમિયમ વાર્ષિક માત્ર ₹599 અથવા માસિક ₹59 છે, જ્યારે FPO પ્લાન વાર્ષિક ₹30,000 થી શરૂ થાય છે."
    }
  },

  // 19. Contact Agriculture Officer / KVK Expert
  {
    id: "contact_expert",
    keywords: [
      "contact expert", "officer", "kvk", "krishi vigyan kendra", "scientist", "helpline", "phone number", "call",
      "adhikari", "expert se baat", "helpline number", "अधिकारी", "कृषि विज्ञान केंद्र", "हेल्पलाइन", "सलाहकार",
      "adhikari no contact", "helpline", "અધિકારી", "કૃષિ વૈજ્ઞાનિક", "સંપર્ક"
    ],
    responses: {
      en: "You can consult your district Krishi Vigyan Kendra (KVK) officer for free field verification. You can also dial the Kisan Call Centre at toll-free number 1800-180-1551.",
      hi: "आप निःशुल्क कृषि परामर्श के लिए अपने जिले के कृषि विज्ञान केंद्र (KVK) अधिकारी से मिल सकते हैं या किसान कॉल सेंटर के टोल-फ्री नंबर 1800-180-1551 पर कॉल कर सकते हैं।",
      gu: "આપ નિઃશુલ્ક સલાહ માટે આપના જિલ્લાના કૃષિ વિજ્ઞાન કેન્દ્ર (KVK) ના અધિકારીનો સંપર્ક કરી શકો છો અથવા કિસાન કૉલ સેન્ટર ટોલ-ફ્રી નંબર 1800-180-1551 પર કૉલ કરી શકો છો."
    }
  },

  // 20. Thanks & Goodbye
  {
    id: "thanks_goodbye",
    keywords: [
      "thank you", "thanks", "bye", "goodbye", "see you", "alvida",
      "dhanyawad", "dhanyavad", "shukriya", "alvida", "phir milenge", "धन्यवाद", "शुक्रिया", "अलविदा",
      "aabhar", "shukriya", "aavjo", "phari malishu", "આભાર", "આવજો", "ધન્યવાદ"
    ],
    responses: {
      en: "You are welcome! Happy and prosperous farming from KrishiAI. Tap the mic anytime you need help.",
      hi: "आपका स्वागत है! कृषिAI की ओर से समृद्ध और उन्नत खेती की शुभकामनाएं। जब भी जरूरत हो, माइक दबाकर पूछें।",
      gu: "આપનું સ્વાગત છે! કૃષિAI તરફથી આપની ખેતી સમૃદ્ધ બને તેવી શુભેચ્છાઓ. જરૂર પડે ત્યારે ફરી માઈક દબાવો."
    }
  }
];

/**
 * Normalized keyword scoring function to pick the most relevant intent.
 * Matches keywords across English, Hindi, Gujarati, and Roman transliterations.
 */
export function matchVoiceIntent(userInput, language = 'en') {
  if (!userInput || typeof userInput !== 'string') {
    return null;
  }

  const query = userInput.toLowerCase().trim();
  if (!query) return null;

  let bestIntent = null;
  let highestScore = 0;

  for (const intent of VOICE_INTENTS) {
    let score = 0;

    for (const keyword of intent.keywords) {
      const kw = keyword.toLowerCase().trim();
      if (!kw) continue;

      // Exact full match gets highest score
      if (query === kw) {
        score += 100;
      }
      // Exact phrase match
      else if (query.includes(kw)) {
        score += kw.length * 4;
      }
      // Word-level match
      else {
        const queryWords = query.split(/\s+/);
        const kwWords = kw.split(/\s+/);
        for (const qw of queryWords) {
          if (qw.length > 2 && kwWords.includes(qw)) {
            score += qw.length * 2;
          }
        }
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestIntent = intent;
    }
  }

  // Minimum threshold to prevent false positives
  if (highestScore >= 6) {
    const langKey = (language === 'hi' || language === 'gu') ? language : 'en';
    const replyText = bestIntent.responses[langKey] || bestIntent.responses.en;
    return {
      intentId: bestIntent.id,
      reply: replyText,
      navigateTo: bestIntent.navigateTo || null,
      score: highestScore
    };
  }

  return null;
}
