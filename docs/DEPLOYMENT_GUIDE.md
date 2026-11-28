# BREATHWISE — Deployment & Configuration Guide

## 1. Prerequisites
- **Node.js**: v18.18+ or v20+
- **npm**: v9+

## 2. Environment Variables (`.env.local`)
Copy `.env.example` to `.env.local` and configure as needed:

```env
# Optional: Google Gemini API Key (server-side only; never exposed to client)
# If omitted, BreatheWise automatically uses the Deterministic Safety Rules Engine.
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.0-flash

# Optional: Set to 'true' to default to Simulated Demonstration Mode on initial load
NEXT_PUBLIC_DEMO_MODE=false
```

## 3. Local Development & Production Commands
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run 30-point automated QA test suite
npm test

# Build optimized production bundle
npm run build

# Start production server
npm start
```

## 4. Windows One-Click Launchers
- Double-click `start.bat` to verify Node.js, provision `.env.local`, install dependencies if needed, and launch the local server.
- Double-click `test.bat` to execute the 30-point QA verification suite.

## 5. External Service Notes & Graceful Fallbacks
- **Open-Meteo Air Quality, Weather & Geocoding**: Free, open-access REST APIs requiring no API key. Cached for 5 minutes in memory.
- **OpenStreetMap OSRM Routing**: Used by `/api/routes` for real road distances and durations, falling back to Haversine road factor if unreachable.
- **CPCB / State PCB Direct Station Feeds**: Direct government station tokens are not bundled; nearby stations show honest unavailable/demo badges unless configured.
- **Community Persistence (`/api/community`)**: Persists to `.data/community-store.json` locally and falls back cleanly to in-memory storage on read-only serverless filesystems (e.g., Vercel). For multi-instance production cloud hosting, connect a managed database (PostgreSQL / Supabase / Redis).
