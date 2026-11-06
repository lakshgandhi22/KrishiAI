# KrishiAI – Smart Farming Assistant 🌾

An interactive, front-end only 3D demonstration web application built for a college prototype of **KrishiAI**, an AgriTech startup concept aimed at empowering smallholder farmers and Farmer Producer Organisations (FPOs) across rural India.

> **Demonstration Notice**: This is a college capstone prototype. Every calculation, weather forecast, pest diagnosis score, and financial plan is driven by demonstration sample data. The application does not call any external AI API or sensor backend.

---

## 🌟 Key Features

1. **3D Farm Hero Viewport (`/`)**:
   - Rotating low-poly 3D farm plot with crop rows, a golden sun, a soft cloud, and animated rain droplets.
   - Built with Three.js & `@react-three/fiber` with OrbitControls (zoom scroll hijacking disabled).
2. **Farmer Dashboard (`/farmer`)**:
   - Today's hyperlocal weather summary with actionable spray advisory.
   - 3 active field alerts (Pest warning, weather alert, irrigation notice).
   - Selected crop dropdown (Cotton, Groundnut, Wheat, Tomato, Paddy).
   - Recent agronomic inquiries and quick launcher tools.
3. **Crop Disease Diagnostic (`/disease`)**:
   - Interactive leaf photo upload or demo sample selector.
   - 1.5-second simulated scanning animation.
   - Fixed diagnostic card with confidence level, 3 recommended steps, and a clear regulatory warning.
   - 3D rotating leaf showing pathological lesion spots.
   - "Send to expert review" action with confirmation response.
4. **Agro-Weather Forecast (`/weather`)**:
   - 5-day forecast (temperatures, precipitation probability, wind velocities).
   - 3 sample agricultural districts (Nashik, Rajkot, Karnal).
   - Dynamic 3D weather scene reflecting selected day's atmosphere (Sunny, Cloudy, Rain, Heatwave, Breeze).
   - Actionable spray, drainage, and fertilizer alerts.
5. **Smart Irrigation Advisor (`/irrigation`)**:
   - Crop, growth stage, soil type, and days since last rain input matrix.
   - Small, readable academic rule calculation function (`calculateIrrigationRecommendation`) designed for viva explanation.
   - 3D soil core block with interactive water table level and plant wilting/turgidity response.
6. **Crop Care Calendar (`/care`)**:
   - Month-by-month operations and non-chemical pest prevention tips for Cotton, Groundnut, and Wheat.
   - Vernacular voice help simulation buttons ("Voice help coming in a later version").
7. **Transparent Pricing (`/pricing`)**:
   - Monthly and annual billing switch.
   - 4 exact plans: FPO Standard (₹30,000/yr), Farmer Premium (₹599/yr), Institution Plan (₹1,50,000/yr), Custom Dashboard (₹50,000 one-time).
   - Prominent guarantee: *"Members of a subscribing FPO use the core service free. Free 90-day pilot available."*
8. **KrishiMitra AI Voice Assistant (`/assistant`)**:
   - Hands-free Vernacular Speech-to-Text (Microphone voice input) in Hindi (हिन्दी), Gujarati (ગુજરાતી), and English.
   - Text-to-Speech (TTS) natural voice readout for pest management, irrigation intervals, fertilizer dosing, and crop health advice.
   - Live Voice Call mode with animated sound wave visualizer for hands-free field use.
   - Accessible via floating button (`AssistantFab`) on every page, modal drawer, and full-page `/assistant` view.
9. **FPO Cooperative Portal (`/fpo`)**:
   - Real interactive charts powered by Recharts (Queries per week, disease reports by village, active member adoption).
   - Dynamic Village and Crop filters that genuinely update chart values using sample multipliers.
10. **About & Terms (`/about`)**:
    - Founder note by B.Tech student.
    - 4 planned architectural horizons.
    - Official agricultural disclaimer.

---

## 🎙️ Voice Assistant (Web Speech API)

KrishiAI features an interactive, front-end only voice assistant powered entirely by the browser's native **Web Speech API**:
- **Speech Input**: `SpeechRecognition` / `webkitSpeechRecognition`.
- **Speech Output**: `window.speechSynthesis`.
- **Supported Languages**: English (`en-IN`), Hindi (`hi-IN`), and Gujarati (`gu-IN`).
- **No External API Keys**: 100% client-side execution. Zero backend, zero database, zero external AI service calls. Perfectly compatible with static hosting (Vercel, Netlify, GitHub Pages).
- **Prepared Sample Answers**: Matches user spoken or typed queries against curated agronomic sample intents (`src/data/voiceIntents.js`) covering greetings, disease diagnosis, weather alerts, irrigation calculations, crop care tips (Cotton, Groundnut, Wheat, Tomato, Paddy), rupee pricing, and KVK expert contacts.
- **Voice Navigation**: Speak "open weather", "open irrigation", "open disease check", "open pricing" (or their Hindi/Gujarati equivalents) to navigate instantly.
- **Supported Browsers**:
  - **Full Voice (Speech Recognition + TTS)**: Google Chrome (Desktop & Android), Microsoft Edge, Chromium browsers.
  - **Fallback Mode**: Firefox, Safari, and other browsers seamlessly use the typed chat box with text-to-speech output.
- **Privacy Guaranteed**: Voice audio is processed locally by the user's browser engine and is never recorded, saved, or uploaded to any server.

---

## 🌐 Multilingual Vernacular Support

Includes an instant language switcher in the top bar:
- **English (EN)**
- **हिन्दी (Hindi)**
- **ગુજરાતી (Gujarati)**

---

## 🛠️ Tech Stack & Static Architecture

- **Framework**: React 18 / 19 + Vite + TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Routing**: `react-router-dom` with `HashRouter` (ensures zero 404s on static hosting)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Deployment**: Vercel Static (`dist` directory output) via `vercel.json`

---

## 🚀 How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
```
The static build will be generated in the `dist` folder, ready for deployment to Vercel, Netlify, or GitHub Pages.

---

## 🧪 Unit Tests

Run unit tests for the core irrigation rule engine:
```bash
npx --yes tsx --test src/utils/irrigationRules.test.ts
```

---

## 📄 License & Disclaimer

Academic College Demonstration Prototype © 2026. Strictly informational; all advice should be confirmed with a local Krishi Vigyan Kendra (KVK) officer before applying any agricultural input.
