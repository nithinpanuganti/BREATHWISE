# BREATHWISE — Comprehensive Codebase & System Audit

**Audit Date**: November 28, 2026  
**Scope**: Full inspection of `d:\BREATHEWISE` source code, API routes, state management, calculations, UI components, security, accessibility, and tests.

---

## 1. Existing Stack & Dependencies
- **Framework**: Next.js `15.5.29` (App Router)
- **UI Library**: React `19.0.0`, Tailwind CSS `3.4.17`, Lucide React `0.475.0`
- **Language**: TypeScript `5.7.3` (`strict: true`)
- **Testing**: `tsx` (`test-suite.ts`, 21 assertions)
- **Build & Runtime**: Node.js (`npm run build`, `npm run lint`, `npm test`)

---

## 2. Ground-Truth Findings by Area

### A. Air Quality Intelligence & Data Providers
- **Implemented**: Open-Meteo Air Quality API fetch in `src/lib/air-quality-service.ts`, 7 hardcoded `MONITORED_CITIES`, and CPCB 6-band sub-index interpolation in `src/lib/cpcb-aqi.ts`.
- **Gaps & Flaws**:
  1. `fetchLiveOpenMeteoAirQuality` hardcodes `temperatureC: 20, humidity: 60` in hourly forecast points instead of fetching real weather telemetry (temperature, relative humidity, wind speed, wind direction) from Open-Meteo Weather API.
  2. `generateDiurnalForecast` uses fixed multipliers (`1.35`, `0.65`, etc.) for simulated forecasts.
  3. No browser geolocation integration or manual city/locality search (geocoding).
  4. No saved locations management or multi-station comparison.
  5. No historical 24h / 7d / 30d analytics (Open-Meteo `past_days` is unused).
  6. No interactive pollution hotspot / monitoring station map.
  7. `cpcb-aqi.ts` has fractional gaps between integer breakpoint boundaries (e.g., `30` to `31` for PM2.5) and does not enforce CPCB minimum data sufficiency rules (at least 3 pollutants with PM2.5 or PM10) or explicitly distinguish Official Station AQI vs Calculated CPCB AQI vs Model-Derived AQI vs Simulated Demo AQI.

### B. Daily Exposure Planner (`PlannerModule.tsx` & `AppContext.tsx`)
- **Implemented**: `generatePersonalizedRoutine` in `safety-rules-engine.ts` generates morning/afternoon/evening tasks.
- **Gaps & Flaws**:
  1. **Critical Bug**: `AppContext.tsx` resets `tasks` every time `reading` or `profile` updates, wiping out user-completed tasks!
  2. Tasks are not persisted in `localStorage`.
  3. No support for custom user tasks, missed task tracking, or historical completion streaks.

### C. Indoor Air Intelligence (`IndoorModule.tsx`)
- **Implemented**: 4 fixed rooms (`kitchen`, `bedroom`, `living`, `kids`) with toggleable hazard checklists.
- **Gaps & Flaws**:
  1. Cannot add/remove custom rooms or configure room dimensions (sq ft, ceiling height, occupancy, ventilation type).
  2. No Air Purifier CADR / ACH (Air Changes per Hour) calculator.
  3. No purifier filter replacement tracker or maintenance reminders.
  4. Score transparency needs explicit labeling that it is a questionnaire-derived assessment, not measured indoor PM2.5/CO2.

### D. Pollution Alert System
- **Status**: **Missing**. No configurable AQI threshold alerts, forecast spike alerts, stale-data warnings, quiet hours, alert history, read/unread states, or browser notification permission handling.

### E. Low-Pollution Route Planner
- **Status**: **Missing**. No route comparison tool for Walking, Cycling, Public Transport, and Private Vehicle with real routing distances/durations and exposure estimates.

### F. Community Hub (`CommunityModule.tsx`)
- **Implemented**: Static `INITIAL_CHALLENGES` array in `AppContext.tsx` and local-only join/leave state.
- **Gaps & Flaws**:
  1. No shared backend persistence — community state is isolated to the local browser.
  2. No pollution incident reporting (garbage burning, construction dust, road dust, industrial smoke) with report status lifecycle (`Submitted`, `Under review`, `Verified`, `Resolved`, `Rejected`).

### G. Environmental Impact & Progress (`ProgressModule.tsx` & `SimulatorModule.tsx`)
- **Implemented**: `calculateTransportImpact` with ARAI/IPCC/CEA factors and interactive simulator sliders.
- **Gaps & Flaws**:
  1. `ProgressModule.tsx` has **hardcoded** values (`streakDays = 6`, `estimatedAvoidedCo2Kg = 42.5`).
  2. No real activity logger (transport trips, household electricity/clean-cooking actions) with daily/weekly/monthly analytics or downloadable reports.

### H. Multilingual (i18n) & Accessibility (WCAG 2.2 AA)
- **Implemented**: `preferredLanguage: 'en' | 'hi'` type field exists, and `CPCB_BANDS` has `hindiLabel`.
- **Gaps & Flaws**:
  1. UI is 100% English-only; Hindi, Telugu, and Kannada are not implemented.
  2. Missing skip-to-content link, `aria-live` status regions, non-color-only AQI pattern/icon badges, and `prefers-reduced-motion` safeguards.

### I. GenAI Assistant & Privacy (`/api/assistant/route.ts`)
- **Implemented**: Gemini 2.0 Flash server-side proxy + deterministic fallback.
- **Gaps & Flaws**:
  1. No explicit user consent flow before sending household profile context to external Gemini API.
  2. No prompt-injection sanitization or API rate limiting.

### J. Performance & Storage Architecture
- **Gaps & Flaws**:
  1. `src/app/page.tsx` statically imports all 10 modules at once, bloating the initial JS bundle instead of using `next/dynamic` code splitting.
  2. `localStorage` lacks versioned schema validation and safe migration logic.
