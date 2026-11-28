# BREATHWISE — Phased Transformation Implementation Plan

## Execution Strategy
Execute systematically across 14 phases without breaking existing functionality, running `npm test` and `npm run build` at major checkpoints.

1. **Phase 1 — Audit & Documentation**: Inspect entire repository, document findings in `docs/PROJECT_AUDIT.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/ARCHITECTURE.md`, and `docs/FEATURE_STATUS.md`.
2. **Phase 2 — Environmental Data Reliability & CPCB Engine**:
   - Upgrade `cpcb-aqi.ts` with continuous CPCB breakpoints, negative/invalid concentration validation, data sufficiency checks (minimum pollutant rule), and explicit AQI provenance classification (`Official Station`, `Calculated CPCB`, `Indicative Model`, `Simulated Demo`).
   - Upgrade `air-quality-service.ts` to separate air-quality, weather (`temperature_2m`, `relative_humidity_2m`, `wind_speed_10m`, `wind_direction_10m`), geocoding search, and historical data (`past_days=7` / `30`) via Open-Meteo APIs with in-memory TTL caching and deduplication.
3. **Phase 3 — Hyperlocal Location Intelligence & Hotspot Map**:
   - Add saved locations management, browser geolocation with explicit consent, debounced locality search, nearby station comparison, 24h/7d/30d historical charts (with honest unavailable states), and an interactive SVG/coordinate Station & Hotspot Map.
4. **Phase 4 — Smart Personal Exposure Planner**:
   - Fix task persistence bug in `AppContext.tsx` so completed tasks are preserved across data refreshes.
   - Add custom tasks, missed/completed tracking, 7-day history, streaks, and rule-triggered explanations (what, why, trigger, members affected, urgency).
5. **Phase 5 — Advanced Indoor Air Intelligence**:
   - Add dynamic room creation/editing (dimensions, occupancy, ventilation), CADR/ACH Air Purifier Calculator, filter maintenance tracker & reminders, and transparent questionnaire-based Indoor Clean-Air Score.
6. **Phase 6 — Smart Pollution Alert System**:
   - Create `AlertsModule.tsx` & alert engine in `AppContext`: configurable AQI thresholds, deteriorating trends, stale-data alerts, quiet hours, read/unread history, and real Browser Notification API permission handling.
7. **Phase 7 — Low-Pollution Route Planner**:
   - Create `RoutePlannerModule.tsx` & `/api/routes` using OSRM open routing + Open-Meteo AQI sampling along route midpoints to compare Walking, Cycling, Public Transit, and Private Vehicle (distinguishing estimated vs measured exposure).
8. **Phase 8 — Real Community Clean-Air Network**:
   - Create `/api/community` backend route with persistent JSON file store (`.data/community-store.json` with safe fallback) for shared communities, challenges, and environmental pollution reports (`Submitted`, `Under review`, `Verified`, `Resolved`, `Rejected`), keeping unverified reports strictly separate from official sensor data.
9. **Phase 9 — Personal Environmental Impact Tracker**:
   - Upgrade `ProgressModule.tsx` & `SimulatorModule.tsx` with persistent activity logging (transport + household actions), real calculated daily/weekly/monthly CO2e savings, documented formulas/sources/assumptions, and downloadable JSON/CSV impact reports.
10. **Phase 10 — Regional Languages (EN/HI/TE/KN) & WCAG 2.2 AA Accessibility**:
    - Implement modular i18n dictionary (`src/lib/i18n.ts`) supporting English, Hindi, Telugu, and Kannada.
    - Add skip link, `aria-live` announcements, non-color-only AQI badges, keyboard navigation, focus rings, and `prefers-reduced-motion` CSS.
11. **Phase 11 — AI Assistant Hardening & Privacy**:
    - Add explicit AI data-sharing consent toggle & disclosure modal, prompt-injection sanitization, input length limits, server-side rate limiting, timeout handling, and strict JSON schema validation.
12. **Phase 12 — Performance Optimization & Storage Migration**:
    - Convert `src/app/page.tsx` secondary modules to `next/dynamic` lazy-loaded chunks.
    - Add versioned `localStorage` schema validation & migration (`src/lib/storage.ts`).
13. **Phase 13 — Security Validation & Expanded QA Suite**:
    - Expand `test-suite.ts` to cover CPCB edge cases, CADR calculator, storage migrations, alert triggers, i18n keys, route/impact formulas, and AI sanitization.
14. **Phase 14 — Final Validation & Documentation**:
    - Verify build, lint, tests, and produce `docs/FINAL_AUDIT.md`, `docs/TESTING_REPORT.md`, `docs/DEPLOYMENT_GUIDE.md`, and updated `README.md` & `.env.example`.
