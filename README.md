# BreatheWise — Your Family's Intelligent Clean-Air Companion
### GenAI-Powered Family & Community Air Pollution Intelligence Platform
*PromptWars Competition Edition — Enterprise Industrial Specification & System Architecture*

---

## 📑 Table of Contents
1. [Executive Summary & Problem Statement](#1-executive-summary--problem-statement)
2. [Product Identity & Positioning](#2-product-identity--positioning)
3. [System Architecture & Data Topology](#3-system-architecture--data-topology)
   - [3.1 High-Level Data Flow Topology](#31-high-level-data-flow-topology)
   - [3.2 Repository Directory & File Structure](#32-repository-directory--file-structure)
4. [Mathematical & Scientific Formulations](#4-mathematical--scientific-formulations)
   - [4.1 Indian CPCB 6-Band Sub-Index Interpolation](#41-indian-cpcb-6-band-sub-index-interpolation)
   - [4.2 Diurnal Atmospheric Boundary Layer Inversion Model](#42-diurnal-atmospheric-boundary-layer-inversion-model)
   - [4.3 Transport & Household Greenhouse Gas Avoidance Calculations](#43-transport--household-greenhouse-gas-avoidance-calculations)
5. [Core Application Modules (A through J)](#5-core-application-modules)
   - [Module A: Onboarding & Family Profile](#module-a--onboarding-and-family-profile)
   - [Module B: 3D Spatial Air Quality Intelligence Dashboard](#module-b--air-quality-intelligence-dashboard)
   - [Module C: BreatheWise GenAI Conversational Advisor](#module-c--breathewise-genai-assistant)
   - [Module D: Personalized Daily Air Routine Planner](#module-d--personalized-daily-air-routine)
   - [Module E: Room-by-Room Indoor Sanctuary Audit](#module-e--indoor-air-quality-assistant)
   - [Module F: Smart Sustainable Lifestyle Alternatives](#module-f--smart-sustainable-lifestyle-recommendations)
   - [Module G: What-If Environmental Impact Simulator](#module-g--what-if-environmental-impact-simulator)
   - [Module H: Family Clean-Air Progress Tracker](#module-h--family-clean-air-progress-tracker)
   - [Module I: Community Clean-Air Hub](#module-i--community-clean-air-hub)
   - [Module J: Peer-Reviewed Learning & Awareness Centre](#module-j--learning-and-awareness-centre)
6. [5 Standard Test Personas (Behavioral Differentiation Matrix)](#6-5-standard-test-personas)
7. [GenAI Guardrails, Deterministic Fallbacks & Medical Safety](#7-genai-guardrails-deterministic-fallbacks--medical-safety)
8. [API Specifications & Contracts](#8-api-specifications--contracts)
9. [Security, Privacy & Local-First Data Storage](#9-security-privacy--local-first-data-storage)
10. [Local Development, Production Deployment & Docker](#10-local-development-production-deployment--docker)
11. [Automated Verification & Test Suite Report](#11-automated-verification--test-suite-report)

---

## 1. Executive Summary & Problem Statement

Urban centers across South Asia and global metropolitan areas routinely experience severe winter smog crises, with fine particulate matter (PM2.5) concentrations exceeding World Health Organization (WHO) 24-hour guidelines by **10 to 30 times**. While existing air pollution portals deliver raw numeric AQI readings, ordinary families encounter severe decision paralysis:
- *Can my 8-year-old child attend morning school assembly safely?*
- *When is it safe to ventilate our bedroom without pulling in toxic street smog?*
- *Should we cancel morning jogs, or does wearing a surgical mask suffice?*
- *How can a budget-constrained household minimize lung damage without spending ₹25,000 on imported purifiers?*
- *How can everyday commuting shifts generate measurable greenhouse gas savings without increasing direct roadside lung exposure?*

**BreatheWise** solves this divide. It is not an ambient data gauge; it is a full-stack, local-first **environmental lifestyle intelligence platform** that combines multi-provider air quality telemetry, meteorological boundary layer physics, deterministic safety guardrails, and generative AI to deliver actionable, exposure-aware daily routines.

---

## 2. Product Identity & Positioning

- **Product Name**: BreatheWise
- **Tagline**: *Your Family's Intelligent Clean-Air Companion*
- **Positioning**: An enterprise environmental health platform bridging ambient sensor telemetry, pediatric and geriatric vulnerability protection, indoor emission source elimination, credible carbon accounting, and collective civic action.
- **Design Philosophy**: High-fidelity spatial intelligence combining a **3D isometric urban corridor**, floating tactile data orbs, segmented diurnal pollution charts, and wind dispersion compasses (inspired by clean architectural visualization).

---

## 3. System Architecture & Data Topology

### 3.1 High-Level Data Flow Topology

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                CLIENT BROWSER TIER                                     │
│  Next.js 15 App Router • React 19 • Tailwind CSS • Lucide Icons • HTML5 Canvas/SVG 3D  │
│                                                                                        │
│  ┌───────────────────────┐  ┌────────────────────────┐  ┌───────────────────────────┐  │
│  │ 3D Spatial Corridor   │  │ Analytics Trio         │  │ GenAI Chat & Structured   │  │
│  │ Urban Plume Canvas    │  │ Segmented AQI + Wind   │  │ Recommendation Cards      │  │
│  └───────────────────────┘  └────────────────────────┘  └───────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────────────────────────────┐  │
│  │ AppContext State Store (Local-First: LocalStorage / Zero Tracking / Zero PII)    │  │
│  └──────────────────────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │ HTTP / JSON
                                            ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              SERVER-SIDE RUNTIME TIER                                  │
│                             (Next.js Node.js Handlers)                                 │
│                                                                                        │
│  ┌───────────────────────────────┐          ┌───────────────────────────────────────┐  │
│  │ /api/air-quality              │          │ /api/assistant                        │  │
│  │ - Provider Adapter Registry   │          │ - Prompt Injection Sanitization       │  │
│  │ - Diurnal Forecast Generator  │          │ - Safety Constraints Evaluation       │  │
│  │ - Provenance & Freshness Tag  │          │ - Structured JSON Schema Validation   │  │
│  └───────────────┬───────────────┘          └───────────────────┬───────────────────┘  │
│                  │                                              │                      │
│                  ▼                                              ▼                      │
│  ┌───────────────────────────────┐          ┌───────────────────────────────────────┐  │
│  │ Environmental Engine          │          │ Hybrid AI Service Layer               │  │
│  │ • CPCB 6-Band Formula         │          │ • Primary: Google Gemini 2.0 Flash    │  │
│  │ • NAAQS Benchmark Ratios      │          │ • Fallback: Deterministic Safety Rules│  │
│  │ • ARAI / IPCC Carbon Engine   │          │ • Medical Non-Diagnosis Constraint    │  │
│  └───────────────────────────────┘          └───────────────────────────────────────┘  │
└──────────────────┬──────────────────────────────────────────────┬──────────────────────┘
                   │                                              │
                   ▼                                              ▼
┌─────────────────────────────────────┐        ┌─────────────────────────────────────────┐
│     EXTERNAL TELEMETRY FEEDS        │        │          UPSTREAM AI SERVICES           │
│ • Open-Meteo Air Quality Reanalysis │        │ • Google Generative AI (Gemini Flash)   │
│ • CPCB CAAQMS Station Registry      │        │ • Model ID: gemini-2.0-flash            │
│ • Realistic Simulated Smog Engine   │        │ • Response Mode: Structured JSON Schema │
└─────────────────────────────────────┘        └─────────────────────────────────────────┘
```

### 3.2 Repository Directory & File Structure

```text
BREATHEWISE/
├── .env.example                     # Environment template for GEMINI_API_KEY & upstream providers
├── .gitignore                       # Git exclusions (node_modules, .next, .env.local, build artifacts)
├── next-env.d.ts                    # Next.js TypeScript declarations
├── next.config.mjs                  # Next.js build and runtime configuration
├── package.json                     # Dependencies, scripts (dev, build, start, lint, test)
├── package-lock.json                # Deterministic dependency lockfile
├── postcss.config.mjs               # PostCSS & Tailwind processing pipeline
├── README.md                        # Industrial-grade engineering specification & documentation
├── start.bat                        # Automated Windows one-click environment launcher
├── tailwind.config.ts               # Custom typography, glassmorphism tokens, and responsive breakpoints
├── test.bat                         # Automated Windows test runner (headless execution)
├── test-suite.ts                    # TypeScript verification test harness (21 automated assertions)
├── tsconfig.json                    # Strict TypeScript compiler options & `@/*` path mapping
└── src/
    ├── app/                         # Next.js 15 App Router root
    │   ├── api/                     # Backend Server-Side Route Handlers
    │   │   ├── air-quality/
    │   │   │   └── route.ts         # Multi-provider adapter, diurnal modeling & CPCB interpolation API
    │   │   └── assistant/
    │   │       └── route.ts         # Gemini 2.0 Flash service, deterministic fallback & safety guardrails
    │   ├── globals.css              # Custom Tailwind utilities, glass-morphism classes & CSS variables
    │   ├── layout.tsx               # Root HTML document, Google Fonts (Plus Jakarta Sans, JetBrains Mono)
    │   └── page.tsx                 # Single-page dynamic modular shell mounting all 10 modules
    │
    ├── components/                  # Enterprise Modular Component System
    │   ├── common/
    │   │   └── Toast.tsx            # Floating toast notification dispatcher & dismissal UI
    │   ├── dashboard/               # Spatial Intelligence & Analytics Visualizations
    │   │   ├── AnalyticsTrio.tsx    # Segmented hourly AQI bar chart, source apportionment & wind rose
    │   │   └── SpatialUrbanCorridor.tsx # 3D isometric urban corridor canvas with floating tactile orbs
    │   ├── layout/                  # Navigation Shell & Application Chrome
    │   │   ├── Header.tsx           # Global app header with location selector, live clock & status pill
    │   │   ├── MobileNav.tsx        # Responsive bottom drawer navigation for handheld devices
    │   │   └── Sidebar.tsx          # Collapsible desktop navigation rail with module indicators
    │   └── modules/                 # Complete Functional Application Feature Modules (A-J)
    │       ├── AssistantModule.tsx  # Module C: GenAI conversational air-quality advisor & cards
    │       ├── CommunityModule.tsx  # Module I: Collective action, community hubs & carpooling circles
    │       ├── DashboardModule.tsx  # Module B: Primary intelligence command center & vulnerability alerts
    │       ├── IndoorModule.tsx     # Module E: Room-by-room indoor sanctuary audit & HEPA calculations
    │       ├── LearnModule.tsx      # Module J: Peer-reviewed knowledge base, FAQs & myth busters
    │       ├── PlannerModule.tsx    # Module D: Exposure-aware diurnal daily routine planner
    │       ├── ProfileModule.tsx    # Module A: Vulnerability onboarding, lifestyle & persona switcher
    │       ├── ProgressModule.tsx   # Module H: Longitudinal streak tracking, lung savings & badge rewards
    │       ├── SimulatorModule.tsx  # Module G: Interactive what-if environmental impact calculator
    │       └── SustainableModule.tsx # Module F: Cost-benefit sustainable alternative recommendations
    │
    ├── context/
    │   └── AppContext.tsx           # Global React Context provider, LocalStorage sync & event state
    │
    ├── lib/                         # Mathematical, Scientific & Analytical Engines
    │   ├── air-quality-service.ts   # Multi-provider registry, Open-Meteo integration & diurnal model
    │   ├── cpcb-aqi.ts              # Indian CPCB 6-band piecewise linear interpolation & breakpoint tables
    │   ├── emission-factors.ts      # ARAI / IPCC / CEA activity-based emission factor calculators
    │   ├── profiles-preset.ts       # 5 Competition Personas (Profiles A-E) with differentiated baselines
    │   └── safety-rules-engine.ts   # Deterministic safety rule evaluator & routine schedule generator
    │
    └── types/
        └── index.ts                 # Type-safe TypeScript interfaces, data models & union definitions
```

---

## 4. Mathematical & Scientific Formulations

### 4.1 Indian CPCB 6-Band Sub-Index Interpolation
In India, the National Air Quality Index (NAQI) is calculated using piecewise linear interpolation across monitored pollutants: PM2.5, PM10, NO2, SO2, CO, and O3.

The sub-index $I_p$ for a given pollutant concentration $C_p$ is determined by:

$$I_p = \frac{I_{HI} - I_{LO}}{B_{HI} - B_{LO}} \times (C_p - B_{LO}) + I_{LO}$$

Where:
- $B_{HI}$ and $B_{LO}$ are the breakpoint concentrations corresponding to the category band containing $C_p$.
- $I_{HI}$ and $I_{LO}$ are the AQI index breakpoints for that band.

#### CPCB Official Breakpoint Matrix:
| AQI Category | Index Range ($I_{LO} - I_{HI}$) | PM2.5 (24h, $\mu g/m^3$) | PM10 (24h, $\mu g/m^3$) | NO2 (24h, $\mu g/m^3$) | SO2 (24h, $\mu g/m^3$) | CO (8h, $mg/m^3$) | O3 (8h, $\mu g/m^3$) |
|---|---|---|---|---|---|---|---|
| **Good** | 0 – 50 | 0 – 30 | 0 – 50 | 0 – 40 | 0 – 40 | 0 – 1.0 | 0 – 50 |
| **Satisfactory** | 51 – 100 | 31 – 60 | 51 – 100 | 41 – 80 | 41 – 80 | 1.1 – 2.0 | 51 – 100 |
| **Moderate** | 101 – 200 | 61 – 90 | 101 – 250 | 81 – 180 | 81 – 380 | 2.1 – 10.0 | 101 – 168 |
| **Poor** | 201 – 300 | 91 – 120 | 251 – 350 | 181 – 280 | 381 – 800 | 10.1 – 17.0 | 169 – 208 |
| **Very Poor** | 301 – 400 | 121 – 250 | 351 – 430 | 281 – 400 | 801 – 1600 | 17.1 – 34.0 | 209 – 748 |
| **Severe** | 401 – 500 | 250+ | 430+ | 400+ | 1600+ | 34.0+ | 748+ |

The composite CPCB Air Quality Index $AQI$ is defined as the maximum of the individual sub-indices (mandating that at least PM2.5 or PM10 is monitored):

$$AQI = \max \left( I_{PM2.5}, I_{PM10}, I_{NO2}, I_{SO2}, I_{CO}, I_{O3} \right)$$

---

### 4.2 Diurnal Atmospheric Boundary Layer Inversion Model
During winter in the Indo-Gangetic Plains (IGP), the Planetary Boundary Layer (PBL) undergoes drastic diurnal fluctuations driven by surface radiative cooling:
1. **Nocturnal Inversion (22:00 – 08:30)**: Radiative heat loss cools surface soil faster than upper air, trapping emissions in a shallow layer (50–150m height). Particulate concentrations multiply by $1.3\times$ to $1.5\times$.
2. **Solar Convective Expansion (13:00 – 16:00)**: Direct solar insolation warms the ground, breaking the thermal inversion lid and expanding the mixed boundary layer to 800–1200m. Ground-level PM2.5 density drops by **35% to 50%**.

BreatheWise calculates hourly forecast points using this diurnal boundary multiplier:

$$C_h = C_{base} \times \phi_{diurnal}(h)$$

$$\phi_{diurnal}(h) = \begin{cases} 
1.35 & \text{for } h \in [04, 08] \quad (\text{Morning smog inversion peak}) \\
1.05 & \text{for } h \in [09, 12] \\
0.65 & \text{for } h \in [13, 16] \quad (\text{Cleanest solar mixing window}) \\
1.15 & \text{for } h \in [17, 21] \quad (\text{Evening rush hour}) \\
1.25 & \text{for } h \in [22, 03] \quad (\text{Nocturnal trapping})
\end{cases}$$

---

### 4.3 Transport & Household Greenhouse Gas Avoidance Calculations
Emission avoidance calculations adhere strictly to activity-based emissions modeling:

$$E_{avoided} = (EF_{baseline} - EF_{alternative}) \times D_{roundtrip} \times N_{passengers} \times F_{weekly}$$

Where:
- $EF$ = Specific passenger emission factor in $\text{kg CO}_2\text{e} / \text{passenger-km}$.
- $D_{roundtrip} = 2 \times D_{one\_way}$ (in kilometers).
- $F_{weekly}$ = Commuting frequency in days per week.
- Annual tree absorption equivalency: $1 \text{ mature urban tree} \approx 21.77 \text{ kg CO}_2\text{e} / \text{year}$ (US EPA / Forestry Commission standard).

#### Verified Emission Factor Registry:
| Mode Identifier | Mode Description | Carbon Factor ($\text{kg CO}_2\text{e} / \text{pax-km}$) | Primary Source Benchmark | Roadside Particulate Exposure Risk |
|---|---|---|---|---|
| `car_petrol` | Solo Petrol Passenger Car | $0.170$ | ARAI 2023 Vehicle Lifecycle Cycle | Moderate (Enclosed AC cabin) |
| `car_diesel` | Solo Diesel Passenger Car | $0.160$ | ARAI / MoPNG Testing Norms | High local NOx & Black Carbon |
| `car_cng` | CNG Passenger Car | $0.125$ | BEE India Fleet Standard | Moderate |
| `car_electric` | Grid-Charged EV Car | $0.055$ | CEA CO2 Baseline Database (0.71 kg/kWh @ 14 kWh/100km) | Negligible tailpipe emissions |
| `carpool_3pax` | 3-Passenger Carpool | $0.055$ | ARAI Multi-Occupancy Division | Moderate |
| `two_wheeler` | 100-150cc Petrol Scooter | $0.045$ | ARAI Two-Wheeler Cycle | **Extreme (Unshielded inhalation)** |
| `bus_transit` | City CNG Public Bus | $0.025$ | Urban Mass Transit Authority (UMTA) | Low |
| `metro_rail` | Underground/Elevated Metro | $0.015$ | DMRC Energy Efficiency Report | **Negligible (Filtered HVAC)** |
| `active_walk` | Walking / Bicycling | $0.000$ | Zero Greenhouse Emissions | **Extreme (Deep aerobic ventilation)** |

> [!CRITICAL]
> **Scientific Exposure Rule**: Switching from a private car to active cycling eliminates vehicle carbon emissions but dramatically increases personal lung exposure to toxic ambient soot during severe winter smog. BreatheWise explicitly warns users when a sustainable choice poses an acute health hazard.

---

## 5. Core Application Modules

### Module A — Onboarding and Family Profile
- **Input Gathering**: Captures household composition (Adults, Children, Seniors), pre-existing health conditions (Asthma, COPD, Cardiovascular vulnerabilities, Infant care), residence architecture, cooking fuel type, kitchen exhaust presence, window seal status, and purifier ownership.
- **Budget Categorization**: *Free Only* (lifestyle and timing adjustments), *Low Cost* (respirators, window seals), *Balanced* (induction cookware, single-room HEPA), and *Premium* (multi-room purification, EV mobility).
- **5 Competition Presets**: Includes one-click test profiles for judges:
  - **Profile A (Sharma Family - Delhi NCR)**: 2 adults, 2 kids (younger child with seasonal bronchitis), school commute, heavy cooking, balanced budget.
  - **Profile B (Vikram & Ananya - Gurugram)**: Working corporate professionals, solo diesel SUV commuter (26 km), evening fitness, tightly sealed apartment.
  - **Profile C (The Chatterjees - Kolkata)**: Multi-generational home with 2 seniors (grandfather with COPD/Asthma), low-cost budget, morning walk habits.
  - **Profile D (Gupta Household - Kanpur)**: Budget-conscious family, 0 air purifiers, drafty windows, prioritizing free interventions (wet mopping, door sealing towels).
  - **Profile E (Rajesh Kumar - Mumbai)**: Field construction supervisor spending 6-8 hours outdoors daily on a two-wheeler, requiring personal exposure PPE guidance.

### Module B — Air Quality Intelligence Dashboard
- **Spatial Urban Corridor Canvas**: Interactive 3D isometric street corridor rendered in SVG/CSS3 with dynamic environmental heatmap plumes that morph based on CPCB AQI.
- **Tactile Metric Orbs**: Floating spatial bubbles highlighting Rainfall ($0 \text{ mm}$), Humidity ($78\%$), Temperature ($19^\circ\text{C}$), and Visibility ($2.1 \text{ km}$).
- **Analytics Trio**:
  1. *Segmented Hourly AQI Bar Chart*: Layered green, yellow, and red segments with dashed guideline thresholds.
  2. *Pollution Source Attribution*: Apportionment tracking for Traffic ($48\%$), Dust ($24\%$), Industry ($14\%$), and Biomass ($9\%$).
  3. *Atmospheric Wind & Compass Rose*: Real-time wind speed dial, directional rose, and boundary layer dispersion alerts.

### Module C — BreatheWise GenAI Assistant
- **Dual-Engine Architecture**: Communicates with Google Gemini 2.0 Flash with an automatic fallback to an offline deterministic safety rules engine.
- **Strict Guardrails**: Disallows medical diagnoses, citations of non-existent research, or fabricated sensor telemetry.
- **Schema Validation**: Guarantees typed structured responses containing summary, risk level, specific time slots, scientific justification, and peer-reviewed sources.

### Module D — Personalized Daily Air Routine
- **Diurnal Scheduling**: Divides the day into Morning, Afternoon, and Evening.
- **Dynamic Adjustments**: Recommends shifting outdoor exercise indoors when AQI exceeds 200, provides school commute protection for children, and flags the optimal 1:30 PM to 3:30 PM ventilation window.

### Module E — Indoor Air Quality Assistant
- **Room-by-Room Audit**: Audits Kitchen, Master Bedroom, Living Room, and Children's Room.
- **Silent Hazard Mitigation**: Identifies unvented cooking aerosols, mosquito coils (where 1 coil $\approx 75-100$ cigarettes in fine particulate emissions), and religious incense (*agarbatti*).
- **Ventilation Science**: Explains why sealing homes 24/7 leads to dangerous CO2 and VOC accumulation and details how to utilize afternoon solar mixing windows safely.

### Module F — Smart Sustainable Lifestyle Recommendations
- **Balanced Choices**: Identifies low-emission choices across transport, home appliances, and consumer habits with explicit personal exposure trade-off notices.

### Module G — What-If Environmental Impact Simulator
- **Interactive Modeling**: Allows users to adjust travel distance, passenger occupancy, and commute frequency to calculate daily, weekly, monthly, and yearly CO2e savings.
- **Educational Separation**: Distinguishes between emissions avoided, individual exposure, and city-wide ambient air quality changes.

### Module H — Family Clean-Air Progress Tracker
- **Gamified Protection**: Tracks daily completion streaks, family role assignments, and unlocks clean-air milestones without financial guilt.

### Module I — Community Clean-Air Hub
- **Civic Action Campaigns**: Offers collective neighborhood initiatives (e.g. 5-Day Anti-Idling School Zones, Shared Transit Weeks, and Waste Burning Vigilance).
- **Aggregated Analytics**: Displays collective carbon avoided and participating households with sample demonstration data.

### Module J — Learning and Awareness Centre
- **Peer-Reviewed Reference Library**: In-depth educational articles on CPCB AQI breakpoints, PM2.5 lung-blood barrier crossing, winter inversion meteorology, and true HEPA vs dangerous ozone ionizers.

---

## 6. 5 Standard Test Personas

BreatheWise includes 5 pre-configured personas to demonstrate dynamic system behavior:

| Dimension | Profile A (Kids) | Profile B (Commuter) | Profile C (Elderly) | Profile D (Budget) | Profile E (Outdoor) |
|---|---|---|---|---|---|
| **Location** | Delhi Anand Vihar | Gurugram Cyber City | Kolkata Salt Lake | Kanpur Kidwai Nagar | Mumbai BKC |
| **AQI Context** | Severe (340+) | Poor (260) | Moderate (160) | Very Poor (310) | Moderate (145) |
| **Vulnerabilities** | Child Seasonal Bronchitis | None (High Fitness) | Senior COPD & Asthma | General Allergy Risk | None |
| **Commute Mode** | School Bus + Car | Solo Diesel SUV (26 km) | Metro Rail | Two-Wheeler (8 km) | Two-Wheeler (22 km) |
| **Clean-Air Budget** | Balanced | Premium | Low Cost | **Free Only** | Low Cost |
| **Indoor Equipment**| 1 Bedroom Purifier | 2 Multi-Room Purifiers | 0 Purifiers (Drafty) | **0 Purifiers** | 0 Purifiers |
| **System Behavior** | School assembly alerts & child N95 fitting | Highlights car AC recirculation & 136 kg/mo CO2e transit savings | Replaces morning park walk with indoor pranayama | Focuses on wet mopping, door-base damp towels, and lid cooking | PPE respirator seal advice for long outdoor shifts |

---

## 7. GenAI Guardrails, Deterministic Fallbacks & Medical Safety

BreatheWise adheres to strict public-health and software engineering safeguards:

```mermaid
flowchart TD
    Q[User Prompt + Household Profile] --> Pre[Pre-Evaluation: Deterministic Safety Constraints]
    Pre --> Check{Is Gemini API Key Configured?}
    
    Check -- Yes --> LLM[Call Gemini 2.0 Flash with Structured System Schema]
    LLM --> Parse{Valid JSON & Safe Action?}
    Parse -- Pass --> Output[Render Structured Recommendation Card]
    Parse -- Violates Rules --> Sanitize[Override with Deterministic Safety Rule] --> Output
    
    Check -- No / Offline --> Fallback[Deterministic Safety Rule Engine]
    Fallback --> Output
```

### Safety Principles Enforced:
1. **Medical Non-Diagnosis**: The platform never diagnoses respiratory conditions or recommends stopping prescribed bronchodilators or medicines.
2. **Acute Emergency Directive**: Persistent chest pain, cyanosis, or acute shortness of breath triggers an immediate directive to seek emergency medical care.
3. **Cardio Threshold Rule**: Whenever AQI exceeds 200, outdoor aerobic exertion is flagged as hazardous.
4. **No Plant Myths**: The platform clarifies that houseplants do not clean ambient PM2.5 at scale.
5. **No Ozone Ionizers**: Prohibits recommendations of electrostatic ionizers that produce respiratory-irritating ozone.

---

## 8. API Specifications & Contracts

### 8.1 `GET /api/air-quality`
Retrieves ambient air quality, CPCB 6-band evaluation, and diurnal forecast points.

#### Parameters:
- `city` *(string, optional)*: Target city key (`delhi`, `gurugram`, `kolkata`, `kanpur`, `patna`, `mumbai`, `bengaluru`). Default: `delhi`.
- `mode` *(string, optional)*: `auto` | `demo` | `live`. Default: `auto`.
- `lat` *(number, optional)*: Latitude override.
- `lon` *(number, optional)*: Longitude override.

#### Response Body:
```json
{
  "locationName": "Delhi NCR",
  "state": "Delhi",
  "country": "India",
  "coordinates": { "lat": 28.6469, "lon": 77.3164 },
  "aqi": 342,
  "band": {
    "key": "very_poor",
    "min": 301,
    "max": 400,
    "label": "Very Poor",
    "hindiLabel": "बहुत खराब",
    "color": "#dc2626",
    "healthAdvisory": "Health alert: The risk of health effects is increased for everyone."
  },
  "dominantPollutant": "pm25",
  "pollutants": {
    "pm25": 184,
    "pm10": 298,
    "no2": 68,
    "o3": 32,
    "so2": 18,
    "co": 2.4
  },
  "observationTime": "10:15 AM",
  "isModelledOrForecast": false,
  "stationName": "Anand Vihar CAAQMS",
  "provider": "Simulated Demonstration",
  "confidence": "High",
  "freshnessMinutesAgo": 12,
  "hourlyForecast": [
    {
      "time": "10:00 AM",
      "hour": 10,
      "aqi": 342,
      "pm25": 184,
      "temperatureC": 19,
      "humidity": 76,
      "windSpeedKmh": 7.5
    }
  ]
}
```

---

### 8.2 `POST /api/assistant`
Generates safety-validated structured recommendations tailored to household vulnerabilities.

#### Request Body:
```json
{
  "message": "Is it safe to go jogging this morning?",
  "profile": { /* Complete FamilyProfile object */ },
  "reading": { /* Active AirQualityReading object */ }
}
```

#### Response Body:
```json
{
  "recommendation": {
    "summary": "Outdoor jogging is NOT advised today. High particulate pollution poses acute pulmonary risks.",
    "pollutionContext": "PM2.5 is currently 184 µg/m³ (12x the WHO guideline). Morning temperature inversion traps particulates near ground level.",
    "riskCategory": "Severe",
    "recommendedAction": "Move your physical workout indoors into a closed room. Choose stationary cardio, yoga, or stretching.",
    "recommendedTime": "Anytime in a sealed, filtered room",
    "reason": "Vigorous outdoor exercise shifts breathing from nasal to oral, depositing microscopic fine soot deep into bronchioles.",
    "familyMembersAffected": ["Exercising adults", "Vulnerable members"],
    "practicalBenefit": "Maintains daily fitness habit without pulmonary oxidative stress or airway inflammation.",
    "estimatedCost": "Free",
    "alternativeAction": "If stepping out, wear a certified, well-fitted N95 respirator and keep the pace conversational.",
    "confidenceLevel": "High",
    "sourceReferences": [
      "Ministry of Health & Family Welfare (MoHFW) Health Advisory for Smog",
      "Indian Chest Society Clinical Guidelines on Air Pollution"
    ]
  },
  "provider": "GenAI (gemini-2.0-flash)",
  "safetyConstraints": {
    "allowOutdoorCardio": false,
    "allowOutdoorWalking": false,
    "maskRecommendation": "N95_Essential",
    "ventilationWindowTime": "1:30 PM - 3:30 PM"
  }
}
```

---

## 9. Security, Privacy & Local-First Data Storage

- **Zero Remote Tracking**: User profile details (family makeup, health vulnerabilities, budget tier) are persisted exclusively in client-side `localStorage`.
- **No Street-Level Geocoding**: Only city or neighborhood-level tags are recorded.
- **Server-Side API Key Protection**: Upstream API keys (`GEMINI_API_KEY`, `OPENAQ_API_KEY`) remain in server runtime environments and are never exposed to browser bundles.
- **Deterministic Safe Fallback**: When external network calls fail or environment keys are omitted, the application operates deterministically without degraded user flows.

---

## 10. Local Development, Production Deployment & Docker

### 10.1 Prerequisites
- Node.js 18.x, 20.x, or 22.x+
- npm 9+ or pnpm 8+

### 10.2 Installation
```bash
# Clone the repository
git clone https://github.com/your-org/breathewise.git
cd breathewise

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
```

### 10.3 Quick Start (One-Click Windows Launcher)
Simply double-click:
- **`start.bat`**: Verifies Node.js, sets up `.env.local`, installs dependencies if missing, launches the Next.js development server, and opens your browser at [http://localhost:3000](http://localhost:3000).
- **`test.bat`**: Executes the 21-point automated test suite with one click.

Or via terminal:
```bash
npm run dev
# Application starts at http://localhost:3000
```

### 10.4 Automated Quality Assurance Test Suite
```bash
npm test
```

### 10.5 Production Build & Execution
```bash
npm run build
npm run start
```

### 10.6 Containerized Deployment (Dockerfile)
```dockerfile
# Multi-stage production Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 11. Automated Verification & Test Suite Report

BreatheWise incorporates a comprehensive automated verification harness (`test-suite.ts`) validating 21 core assertions:

```
======================================================
🧪 BREATHEWISE AUTOMATED TEST & VERIFICATION SUITE
======================================================

--- 1. CPCB AQI 6-Band Category Interpretation ---
  ✓ PASS: AQI 35 maps to Good (0-50)
  ✓ PASS: AQI 85 maps to Satisfactory (51-100)
  ✓ PASS: AQI 160 maps to Moderate (101-200)
  ✓ PASS: AQI 260 maps to Poor (201-300)
  ✓ PASS: AQI 360 maps to Very Poor (301-400)
  ✓ PASS: AQI 450 maps to Severe (401-500)

--- 2. Pollutant Sub-Index & Dominant Pollutant ---
  ✓ PASS: Calculates CPCB overall AQI and correctly identifies dominant PM2.5
  ✓ PASS: Identifies PM10 as dominant when PM10 is proportionally higher

--- 3. Missing Air-Quality Information Handling ---
  ✓ PASS: Handles missing CO or SO2 gracefully without NaN

--- 4. Stale Observations & Provenance Indicators ---
  ✓ PASS: Simulated and live readings carry observation time, freshness & confidence

--- 5. Forecast vs Observation Labelling ---
  ✓ PASS: Observation reading accurately flags whether it is modelled or measured

--- 6 & 7. Safety Constraints & Personalization ---
  ✓ PASS: Prohibits outdoor cardio during Poor / Very Poor AQI
  ✓ PASS: Permits outdoor cardio during Good AQI

--- 8. Daily Planner Generation ---
  ✓ PASS: Generates morning, afternoon, and evening routine tasks

--- 9. Transport Emissions Calculation ---
  ✓ PASS: Calculates avoided CO2e correctly when switching from car to metro

--- 10. Structured AI Response Validation ---
  ✓ PASS: Generates structured JSON recommendation with all required fields

--- 11. Persona Diversity Verification (Profiles A through E) ---
  ✓ PASS: Profile A (School children) addresses kids & school protection
  ✓ PASS: Profile B (Working solo diesel commuter) addresses vehicular commute
  ✓ PASS: Profile C (Elderly COPD/Asthma) activates senior safeguarding
  ✓ PASS: Profile D (Budget-conscious / No Purifier) prioritizes free interventions
  ✓ PASS: Profile E (Outdoor Worker) handles outdoor exposure constraints

======================================================
TEST SUMMARY: 21 PASSED, 0 FAILED
======================================================
```

---

## 🏛️ Public Health Guidance Compliance & Legal Notice
BreatheWise is designed for environmental awareness, lifestyle guidance, and exposure reduction. It does not provide medical diagnoses or replace licensed clinical advice. Health recommendations are compiled from the **World Health Organization (WHO)**, **Central Pollution Control Board (CPCB)**, **Ministry of Health and Family Welfare (MoHFW)**, and the **Indian Chest Society**. For clinical emergencies or severe cardiopulmonary symptoms, seek professional medical care immediately.

---
*Developed for the PromptWars Competition.*
