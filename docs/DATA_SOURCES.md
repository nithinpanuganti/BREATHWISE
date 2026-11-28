# BREATHWISE — Data Sources & Scientific Methodology

## 1. Environmental Data Providers
- **Open-Meteo Air Quality API**: Provides current and hourly forecasted concentrations for PM2.5, PM10, NO₂, O₃, SO₂, and CO, plus up to 7 days of reanalysis history (`past_days=7`). Classified as `Indicative Model` (`0.1°` ECMWF/CAMS atmospheric grid).
- **Open-Meteo Weather Forecast API**: Provides real-time & hourly temperature (`temperature_2m`), relative humidity (`relative_humidity_2m`), wind speed (`wind_speed_10m`), wind direction (`wind_direction_10m`), and precipitation.
- **Open-Meteo Geocoding API**: Resolves city and locality searches into latitude/longitude coordinates.
- **OpenStreetMap OSRM**: Computes real road driving distance and duration for route comparisons in `/api/routes`, falling back to a Haversine road factor (`1.25×`) if unreachable.
- **Simulated Demonstration Provider**: Deterministic winter smog profiles clearly badged as `Simulated Demonstration` for offline/demo evaluation.

## 2. CPCB National Air Quality Index (NAQI)
- Implemented in `src/lib/environmental/cpcb-aqi.ts`.
- Uses continuous piecewise linear sub-index interpolation across official CPCB 6-band breakpoints (`Good`, `Satisfactory`, `Moderate`, `Poor`, `Very Poor`, `Severe`).
- Enforces minimum data sufficiency: flags `aqiInsufficientData: true` if fewer than 3 valid pollutants are present or if both PM2.5 and PM10 are missing.

## 3. Emissions & Carbon Accounting
- Implemented in `src/lib/environmental/emission-factors.ts`.
- Sources: ARAI 2023 vehicle emission benchmarks, IPCC GHG inventory factors, and CEA India power grid baseline (`0.71 kg CO₂/kWh`).
- All CO₂e savings are explicitly presented as modeled estimates based on documented formulas and assumptions.
