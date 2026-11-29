<div align="center">

# BREATHWISE

**Your Family's Intelligent Clean-Air Companion**

A full-stack environmental lifestyle and household air-pollution intelligence platform built with Next.js, React, TypeScript, and Tailwind CSS.

[![Next.js](https://img.shields.io/badge/Next.js-15.1.7-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-149eca?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)

[Repository](https://github.com/nithinpanuganti/BREATHWISE) · [Architecture](docs/ARCHITECTURE.md) · [Data Sources](docs/DATA_SOURCES.md) · [Deployment](docs/DEPLOYMENT_GUIDE.md)

</div>

---

## Overview

**BreatheWise** helps families, children, elderly residents, commuters, and local communities translate ambient air-quality readings into practical daily protection decisions. Instead of showing raw AQI numbers in isolation, it connects hyperlocal air-quality data, weather conditions, deterministic health-safety rules, indoor sanctuary audits, and exposure-aware route planning in one unified platform.

---

## Problem Statement

During severe urban pollution and winter smog episodes, PM2.5 concentrations frequently exceed national and WHO guidelines. Conventional air-quality dashboards show numbers without answering everyday household questions:

- *Is it safe for children or elderly family members to exercise or walk outdoors right now?*
- *When is the safest short window to ventilate bedrooms without pulling in peak inversion smog?*
- *How does switching to cycling or walking affect personal lung exposure compared to closed public transit?*
- *Which low-cost indoor changes make the biggest difference when air purifiers are unavailable?*

---

## Key Features

### Air & Route Intelligence
- **Hyperlocal Air Intelligence** *(Implemented)*: Browser geolocation (explicit permission), debounced locality search via Open-Meteo Geocoding, saved locations, Haversine nearby station comparison, real-time weather telemetry, 24h/7d history, and continuous CPCB 6-band AQI calculation with data sufficiency checks.
- **Low-Pollution Route Planner** *(Implemented)*: Compares Walking, Cycling, Public Transit, and Private Car using OpenStreetMap OSRM road routing and Open-Meteo grid AQI, distinguishing tailpipe CO₂e from estimated personal inhalation exposure.
- **Smart Pollution Alerts** *(Implemented)*: Configurable AQI thresholds, rapid deterioration alerts, 6-hour forecast spike warnings, stale/partial data notices, quiet hours, read/unread alert history, and browser notification permission controls.

### Family & Home Protection
- **Personal Exposure Planner** *(Implemented)*: Rule-driven morning, afternoon, and evening schedules tailored to family vulnerabilities, with custom task creation, completion/skip tracking, and persistent streaks.
- **Indoor Air Intelligence** *(Implemented)*: Custom room configuration, Room Volume & CADR/ACH Air Purifier Calculator, DIY Corsi-Rosenthal MERV-13 CADR & evidence-based IAQ hacks, HEPA filter replacement tracker, and a transparent questionnaire-derived score (explicitly labeled as non-measured).
- **AI Clean-Air Assistant** *(Implemented)*: Structured JSON recommendations via Google Gemini 2.0 Flash (`GEMINI_API_KEY` optional), gated behind explicit user consent, with prompt-injection sanitization, rate limiting, and an offline deterministic safety fallback.
- **Family Profile & Presets** *(Implemented)*: Local-first household profile configuration plus 5 preset personas (Profiles A–E) for testing varied vulnerability and budget constraints.

### Impact, Community & Accessibility
- **Environmental Impact Tracker & Simulator** *(Implemented)*: Activity logger for transport shifts and household energy actions, daily/weekly/monthly/total estimated CO₂e savings, EPA inhaled PM2.5 dose & Berkeley Earth cigarette-equivalence model, interactive What-If simulator, and CSV report export.
- **Regional Languages & Accessibility** *(Implemented)*: Live switching across **English (`en`)**, **Hindi (`hi`)**, **Telugu (`te`)**, and **Kannada (`kn`)**, skip-to-content link, `aria-live` updates, non-color-only AQI symbols, and reduced-motion support.
- **Learning Centre** *(Implemented)*: Educational guides covering PM2.5 vs PM10, mask efficacy, and indoor pollution sources.
- **Community Clean-Air Network** *(Partially Implemented)*: Server-persisted circles and anonymized pollution incident reports via `/api/community` backed by local `.data/community-store.json` (in-memory fallback on read-only serverless hosts until connected to a managed database).
- **Official CPCB / OpenAQ Live Station Feeds** *(Planned / Adapter Ready)*: Displays an honest unavailable/station-key-required state unless `CPCB_API_KEY` or `OPENAQ_API_KEY` is configured.

---

## Application Screenshots

*No static screenshot assets are currently committed to the repository. To capture or preview screenshots locally, start the development server (`npm run dev`) and open `http://localhost:3000`.*

<!-- Add screenshots here once captured:
| Spatial Dashboard | Route & Exposure Planner |
| :---: | :---: |
| ![Spatial Dashboard](public/images/dashboard.png) | ![Route Planner](public/images/routes.png) |
-->

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `15.1.7` (App Router) |
| **Frontend Library** | React `19.0.0`, Lucide React `0.475.0` |
| **Language** | TypeScript `5.7.3` (`strict: true`) |
| **Styling** | Tailwind CSS `3.4.17`, PostCSS |
| **State Management** | React Context (`AppContext`) |
| **Data Storage** | Versioned `localStorage` (`v2`), Node.js JSON store (`.data/community-store.json`) |
| **External Integrations** | Open-Meteo (Air Quality, Weather, Geocoding), OpenStreetMap OSRM, Google Gemini 2.0 Flash |
| **Testing** | `tsx` (`tests/unit/test-suite.ts`), TypeScript Compiler (`tsc`) |
| **Deployment** | Node.js server / Vercel / Windows local launchers (`start.bat`, `test.bat`) |

---

## Architecture

BreatheWise separates UI presentation (`src/features/`), global state (`src/contexts/`), external data providers (`src/services/`), pure environmental calculation engines (`src/lib/environmental/`), and Next.js server-side API route handlers (`src/app/api/`). Secondary feature modules are lazy-loaded with `next/dynamic` to keep initial client bundles compact.

```mermaid
flowchart TB
  UI["Client UI (Next.js App Router + Lazy Feature Modules)"]
  CTX["AppContext + Versioned localStorage (v2)"]
  AQ["/api/air-quality (Open-Meteo AQ, Weather, Geocoding + 5m TTL Cache)"]
  RT["/api/routes (OSRM Routing + Grid AQI Exposure Estimate)"]
  CM["/api/community (Local JSON Store / Anonymized Incident Reports)"]
  AI["/api/assistant (Consent-Gated Gemini 2.0 Flash + Rule Fallback)"]
  LIB["Environmental Engines (CPCB AQI, Safety Rules, CADR, Alerts, Emissions)"]

  UI --> CTX
  UI --> AQ
  UI --> RT
  UI --> CM
  UI --> AI
  AQ --> LIB
  RT --> LIB
  AI --> LIB
  CTX --> LIB
```

---

## Project Structure

```text
BREATHWISE/
├── docs/                          # Architecture, audit, security, data source, and deployment docs
├── src/
│   ├── app/
│   │   ├── api/                   # Server-side Next.js Route Handlers (air-quality, assistant, community, routes)
│   │   ├── globals.css            # Global styles, WCAG focus rings, and reduced-motion rules
│   │   ├── layout.tsx             # Root application shell (Header, Sidebar, Toast)
│   │   └── page.tsx               # Dynamic module router with next/dynamic code splitting
│   ├── components/
│   │   ├── layout/                # Header, Sidebar, and MobileNav components
│   │   └── ui/                    # Shared UI components (Toast)
│   ├── contexts/
│   │   └── AppContext.tsx         # Global state, persistence sync, and alert evaluation
│   ├── features/                  # Feature-isolated UI modules (air-intelligence, exposure-planner,
│   │                              # indoor-air, pollution-alerts, route-planner, community,
│   │                              # impact-tracker, learning-centre, family-profile, ai-assistant)
│   ├── lib/
│   │   ├── constants/             # Translations (en/hi/te/kn) and preset personas
│   │   ├── environmental/         # CPCB AQI, safety rules, CADR, alerts, and emission calculators
│   │   └── security/              # PII scrubber and prompt-injection guardrails
│   ├── services/
│   │   ├── providers/             # Open-Meteo adapters, Haversine distance, and bounded LRU+TTL cache
│   │   └── storage/               # Versioned localStorage schema migration (v2)
│   └── types/                     # Shared TypeScript interfaces and domain models
├── tests/
│   └── unit/
│       └── test-suite.ts          # 34-assertion automated unit test suite
├── .env.example                   # Environment variable template (placeholders only)
├── package.json                   # Scripts and dependencies
├── start.bat                      # Windows one-click development launcher
└── test.bat                       # Windows automated test launcher
```

---

## Installation and Setup

### 1. Prerequisites
- **Node.js** `18.18+` or `20+`
- **npm** `9+`

### 2. Clone the Repository
```bash
git clone https://github.com/nithinpanuganti/BREATHWISE.git
cd BREATHWISE
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
```bash
cp .env.example .env.local
```
Update `.env.local` with optional API keys if desired (the app runs out-of-the-box without keys).

### 5. Start the Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser. On Windows, you can also run `start.bat`.

### 6. Run Tests
```bash
npm test
```

### 7. Create a Production Build
```bash
npm run build
npm start
```

---

## Environment Variables

| Variable | Status | Purpose |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | Optional | Server-side Google Gemini API key. When omitted, the deterministic safety engine answers queries locally. |
| `GEMINI_MODEL` | Optional | Gemini model identifier (defaults to `gemini-2.0-flash`). |
| `OPENAQ_API_KEY` | Optional | Reserved for direct OpenAQ station integration. |
| `CPCB_API_KEY` | Optional | Reserved for authorized CPCB station feeds. |
| `NEXT_PUBLIC_DEMO_MODE` | Optional | Set `true` to start in Simulated Demonstration Mode by default. |

---

## Data Sources and Methodology

- **Air Quality & Weather**: Live mode queries **Open-Meteo Air Quality** (`0.1°` ECMWF/CAMS reanalysis, up to 7 days past history) and **Open-Meteo Weather Forecast**. Simulated mode uses deterministic city baselines clearly badged as `Simulated Demonstration`.
- **CPCB NAQI Engine**: Computes sub-indices via continuous piecewise linear interpolation across official CPCB 6-band breakpoints. Readings with fewer than 3 valid pollutants or missing particulates (PM2.5/PM10) are flagged as `aqiInsufficientData: true`.
- **Emissions & Exposure Estimates**: Uses ARAI 2023 vehicle factors, IPCC GHG inventory factors, and CEA India's grid emission factor (`0.71 kg CO₂/kWh`). All CO₂e savings and route inhalation scores are documented estimates, not direct physical measurements.

For full formulas and limitations, see [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md).

---

## Testing

Run the automated test suite and static verification commands from the project root:

```bash
# Run 34 unit assertions across 16 test suites
npm test

# Run strict TypeScript type-checking
npx tsc --noEmit

# Verify production bundle
npm run build
```

Test coverage in `tests/unit/test-suite.ts` includes CPCB 6-band mapping, fractional breakpoint continuity, data sufficiency validation, indoor CADR/DIY Corsi-Rosenthal & filter calculations, EPA inhaled dose & cigarette equivalence, LRU cache eviction, PII scrubbing & prompt-injection guards, alert triggers & quiet hours, 4-language translations, emission formulas, safety constraints, and 5 family personas.

---

## Security and Privacy

- **Server-Side Secrets**: `GEMINI_API_KEY` is read exclusively in `src/app/api/assistant/route.ts` and never bundled into client code.
- **Explicit Consent**: Browser geolocation requires user action, and external Gemini AI sharing is disabled until the user explicitly grants consent.
- **Input & Abuse Controls**: Assistant inputs pass through prompt-injection detection and automatic PII scrubbing (emails, phone numbers, street addresses) alongside per-IP rate limiting (`20 requests/minute`); community report photo uploads validate MIME type (`PNG`, `JPEG`, `WEBP`) and size (`< 400 KB`).
- **Local-First Data**: Family profiles, saved locations, indoor rooms, and impact logs remain in browser `localStorage` (`v2` schema).

---

## Deployment

BreatheWise can be deployed to **Vercel** or any **Node.js 18+** server:

```bash
npm ci
npm run build
npm start
```

Note: `.data/community-store.json` persists locally on writable Node.js servers. Read-only serverless hosts fall back to in-memory storage unless connected to an external database. See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md).

---

## Roadmap

- [ ] Connect `/api/community` to a managed PostgreSQL/Supabase database for multi-instance persistence
- [ ] Integrate authorized live CPCB CAAQMS / OpenAQ v3 station telemetry adapters
- [ ] Add automated Playwright end-to-end browser tests
- [ ] Configure non-interactive ESLint v9 flat config for CI pipelines

---

## Contributing

1. Create a feature branch from `main`.
2. Ensure `npx tsc --noEmit`, `npm test`, and `npm run build` pass cleanly.
3. Submit a pull request with a clear summary of changes.

---

## License

No explicit `LICENSE` file is currently present in the repository. All rights remain with the repository author unless a license is added.

---

## Acknowledgements

- [Next.js](https://nextjs.org/), [React](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/), and [Lucide Icons](https://lucide.dev/)
- [Open-Meteo](https://open-meteo.com/) for open air-quality, weather, and geocoding APIs
- [OpenStreetMap OSRM](https://project-osrm.org/) for open road routing
- [Google Gemini](https://ai.google.dev/) for optional structured AI recommendations
- CPCB NAQI, ARAI, IPCC, and CEA reference methodologies
