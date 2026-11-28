# BREATHWISE — System Architecture Specification

## 1. Feature-Based Modular Architecture

```
src/
├── app/                # Next.js 15 App Router pages & Node.js API route handlers
├── components/         # Shared UI & layout chrome (Header, Sidebar, MobileNav, Toast)
├── contexts/           # Global AppContext state store
├── features/           # Domain-isolated feature modules (10 feature directories)
├── lib/
│   ├── constants/      # Multilingual dictionary (i18n) & preset personas
│   └── environmental/  # Pure calculation & deterministic rule engines
├── services/
│   ├── providers/      # Open-Meteo AQ, Weather & Geocoding adapters + TTL cache
│   └── storage/        # Versioned localStorage schema migration (v2)
└── types/              # Strict TypeScript interfaces
```

## 2. Data Provenance & Honesty Model
Every environmental reading carries explicit provenance metadata:
- `Official Station`: Direct CPCB / State PCB CAAQMS station data (when configured/available).
- `Calculated CPCB`: Independently computed from measured pollutant concentrations using continuous CPCB breakpoints.
- `Indicative Model`: Satellite/reanalysis atmospheric grid (Open-Meteo CAMS/ECMWF).
- `Simulated Demonstration`: Deterministic demo values clearly badged as simulated.
