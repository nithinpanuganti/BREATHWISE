# BREATHWISE — Security & Privacy Architecture

## 1. Credential & Secret Protection
- `GEMINI_API_KEY` is read strictly on the server inside `src/app/api/assistant/route.ts`.
- No private keys are prefixed with `NEXT_PUBLIC_` or bundled into client JavaScript.
- `.env.example` contains placeholder values only.

## 2. AI Privacy & Safety Guardrails
- **Explicit Consent**: External Gemini API calls require `aiExternalSharingConsent: true` (default `false`). When disabled or when `forceDeterministic` is toggled on, zero data leaves the local server.
- **Data Minimization**: Exact names, residential addresses, and personal notes are stripped before constructing the Gemini prompt.
- **Prompt-Injection Sanitization**: `sanitizeUserMessage` strips control characters and instruction-override phrases and caps input at 600 characters.
- **Rate Limiting**: Per-IP sliding-window limiter (`20 requests / 60s`) returns HTTP `429` on abuse.

## 3. Input & Upload Validation
- `/api/community` validates optional pollution report images (`PNG`, `JPEG`, `WEBP` data URIs only, `< 400 KB`) and truncates text fields.
- `/api/air-quality` and `cpcb-aqi.ts` reject `NaN`, `Infinity`, and negative pollutant concentrations.

## 4. Location & Local Storage Privacy
- Browser geolocation is requested only upon explicit user click (`Use My Location`).
- `localStorage` uses versioned schema migration (`v2` in `src/services/storage/local-storage.ts`) and never stores credentials.
