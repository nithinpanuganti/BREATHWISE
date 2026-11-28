import type {
  AirQualityReading,
  HistoricalDataPoint,
  HourlyForecastPoint,
  NearbyStation,
  PollutantValues,
} from '@/types';
import { calculateCpcbOverallAqi, getCpcbBand } from '@/lib/environmental/cpcb-aqi';

export interface LocationCoordinates {
  id: string;
  lat: number;
  lon: number;
  city: string;
  state: string;
  country: string;
  neighbourhood?: string;
}

export const MONITORED_CITIES: Record<string, LocationCoordinates> = {
  delhi: {
    id: 'delhi',
    city: 'Delhi NCR',
    state: 'Delhi',
    country: 'India',
    neighbourhood: 'Anand Vihar CAAQMS',
    lat: 28.6469,
    lon: 77.3164,
  },
  gurugram: {
    id: 'gurugram',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    neighbourhood: 'Vikas Sadan Sector 11',
    lat: 28.4595,
    lon: 77.0266,
  },
  noida: {
    id: 'noida',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    neighbourhood: 'Sector 62 IMD/CPCB',
    lat: 28.6279,
    lon: 77.3649,
  },
  kolkata: {
    id: 'kolkata',
    city: 'Kolkata',
    state: 'West Bengal',
    country: 'India',
    neighbourhood: 'Victoria Memorial / Rabindra Bharati',
    lat: 22.5867,
    lon: 88.4178,
  },
  kanpur: {
    id: 'kanpur',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    country: 'India',
    neighbourhood: 'Nehru Nagar CAAQMS',
    lat: 26.4499,
    lon: 80.3319,
  },
  patna: {
    id: 'patna',
    city: 'Patna',
    state: 'Bihar',
    country: 'India',
    neighbourhood: 'Muradpur / IGIMS',
    lat: 25.5941,
    lon: 85.1376,
  },
  mumbai: {
    id: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    neighbourhood: 'Bandra Kurla Complex (BKC)',
    lat: 19.0607,
    lon: 72.8662,
  },
  bengaluru: {
    id: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    neighbourhood: 'BTM Layout / Silk Board',
    lat: 12.9716,
    lon: 77.5946,
  },
  hyderabad: {
    id: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    country: 'India',
    neighbourhood: 'Sanathnagar / Zoo Park',
    lat: 17.4567,
    lon: 78.4437,
  },
};

// In-memory TTL Cache (5 minutes) + In-flight Deduplication
const CACHE_TTL_MS = 5 * 60 * 1000;
const readingCache = new Map<string, { data: AirQualityReading; expiresAt: number }>();
const inflightRequests = new Map<string, Promise<AirQualityReading | null>>();

export function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Number((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1));
}

function getWeatherConditionLabel(code?: number): string {
  if (code === undefined) return 'Haze / Clear';
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code === 45 || code === 48) return 'Winter Fog / Mist';
  if (code >= 51 && code <= 67) return 'Light Drizzle / Rain';
  if (code >= 80) return 'Showers';
  return 'Hazy';
}

// Simulated Diurnal Demonstration Forecast (Only for Demo Mode)
export function generateDiurnalForecast(basePm25: number, baseAqi: number): HourlyForecastPoint[] {
  const points: HourlyForecastPoint[] = [];
  const currentHour = new Date().getHours();

  for (let i = 0; i < 24; i++) {
    const h = (currentHour + i) % 24;
    let diurnalMultiplier = 1.0;
    if (h >= 3 && h <= 8) diurnalMultiplier = 1.35;
    else if (h >= 9 && h <= 12) diurnalMultiplier = 1.05;
    else if (h >= 13 && h <= 16) diurnalMultiplier = 0.65;
    else if (h >= 17 && h <= 21) diurnalMultiplier = 1.15;
    else diurnalMultiplier = 1.25;

    const estimatedPm25 = Math.max(12, Math.round(basePm25 * diurnalMultiplier));
    const estimatedAqi = Math.max(25, Math.min(485, Math.round(baseAqi * diurnalMultiplier)));

    const period = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;

    points.push({
      time: `${displayH}:00 ${period}`,
      hour: h,
      aqi: estimatedAqi,
      pm25: estimatedPm25,
      temperatureC: h >= 13 && h <= 16 ? 24 : h >= 4 && h <= 7 ? 12 : 18,
      humidity: h < 9 ? 84 : 48,
      windSpeedKmh: h >= 12 && h <= 17 ? 9 : 3,
      windDirectionDeg: 295,
      weatherLabel: h < 9 ? 'Morning Inversion Haze' : 'Simulated Diurnal',
      isForecast: i > 0,
    });
  }

  return points;
}

export function getNearbyStationsForCoordinates(
  lat: number,
  lon: number,
  isDemoMode: boolean
): NearbyStation[] {
  const stations = Object.values(MONITORED_CITIES).map((loc) => {
    const dist = haversineDistanceKm(lat, lon, loc.lat, loc.lon);
    if (isDemoMode) {
      const sim = getSimulatedPollutantsForCity(loc.id);
      const calc = calculateCpcbOverallAqi(sim);
      return {
        id: loc.id,
        name: `${loc.city} (${loc.neighbourhood || 'CAAQMS'})`,
        distanceKm: dist,
        aqi: calc.aqi,
        pm25: sim.pm25,
        provider: 'Simulated Demonstration',
        provenance: 'Simulated Demonstration' as const,
        lastUpdated: 'Demo Baseline',
        lat: loc.lat,
        lon: loc.lon,
        status: 'active' as const,
      };
    }
    return {
      id: loc.id,
      name: `${loc.city} (${loc.neighbourhood || 'CAAQMS'})`,
      distanceKm: dist,
      aqi: null,
      pm25: null,
      provider: 'CPCB CAAQMS (Requires Station Key)',
      provenance: 'Official Station' as const,
      lastUpdated: 'Live station telemetry unconfigured',
      lat: loc.lat,
      lon: loc.lon,
      status: 'unavailable' as const,
    };
  });

  return stations.sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 5);
}

function getSimulatedPollutantsForCity(locationKey: string): PollutantValues {
  switch (locationKey.toLowerCase()) {
    case 'delhi':
    case 'noida':
      return { pm25: 184, pm10: 298, no2: 68, o3: 32, so2: 18, co: 2.4 };
    case 'gurugram':
      return { pm25: 165, pm10: 262, no2: 54, o3: 38, so2: 15, co: 1.9 };
    case 'patna':
    case 'kanpur':
      return { pm25: 215, pm10: 340, no2: 74, o3: 28, so2: 22, co: 2.8 };
    case 'kolkata':
      return { pm25: 118, pm10: 185, no2: 52, o3: 41, so2: 14, co: 1.6 };
    case 'mumbai':
      return { pm25: 78, pm10: 124, no2: 44, o3: 48, so2: 12, co: 1.2 };
    case 'hyderabad':
      return { pm25: 62, pm10: 108, no2: 38, o3: 44, so2: 11, co: 1.0 };
    case 'bengaluru':
      return { pm25: 38, pm10: 64, no2: 28, o3: 35, so2: 8, co: 0.8 };
    default:
      return { pm25: 142, pm10: 220, no2: 55, o3: 36, so2: 16, co: 1.8 };
  }
}

export function getSimulatedReading(locationKey: string = 'delhi'): AirQualityReading {
  const loc = MONITORED_CITIES[locationKey.toLowerCase()] || MONITORED_CITIES.delhi;
  const pollutants = getSimulatedPollutantsForCity(locationKey);
  const calc = calculateCpcbOverallAqi(pollutants);
  const band = getCpcbBand(calc.aqi);

  return {
    locationName: loc.city,
    state: loc.state,
    country: loc.country,
    coordinates: { lat: loc.lat, lon: loc.lon },
    aqi: calc.aqi,
    aqiInsufficientData: calc.insufficientData,
    dataSufficiencyNote: calc.sufficiencyNote,
    band,
    dominantPollutant: calc.dominantPollutant,
    pollutants,
    subIndices: calc.subIndices,
    observationTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    forecastAvailable: true,
    isModelledOrForecast: false,
    provenance: 'Simulated Demonstration',
    stationName: `${loc.neighbourhood || 'Regional Central CAAQMS'} (Demo)`,
    stationDistanceKm: 1.8,
    provider: 'Simulated Demonstration',
    confidence: 'High',
    freshnessMinutesAgo: 12,
    weather: {
      temperatureC: 19,
      humidity: 76,
      windSpeedKmh: 7.5,
      windDirectionDeg: 295,
      precipitationMm: 0,
      condition: 'Winter Inversion Haze (Demo)',
    },
    hourlyForecast: generateDiurnalForecast(pollutants.pm25, calc.aqi),
    historical24h: [], // Honest empty state for fake historical charts unless real data exists
    historical7d: [],
    historical30d: [],
    nearbyStations: getNearbyStationsForCoordinates(loc.lat, loc.lon, true),
  };
}

// Separate Weather Retrieval (Open-Meteo Weather Forecast API)
async function fetchLiveOpenMeteoWeather(lat: number, lon: number) {
  try {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,weather_code&timezone=auto&forecast_days=2`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5500);
    const res = await fetch(weatherUrl, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

// Live Provider Integration: Open-Meteo Air Quality + Weather + Past 7 Days History
export async function fetchLiveOpenMeteoAirQuality(
  lat: number,
  lon: number,
  cityName: string,
  stateName: string = 'Regional Grid',
  countryName: string = 'India'
): Promise<AirQualityReading | null> {
  const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;
  const cached = readingCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return { ...cached.data, locationName: cityName, state: stateName, country: countryName };
  }

  const existingInflight = inflightRequests.get(cacheKey);
  if (existingInflight) {
    return existingInflight;
  }

  const promise = (async (): Promise<AirQualityReading | null> => {
    try {
      const aqUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&hourly=pm10,pm2_5,nitrogen_dioxide,ozone&timezone=auto&past_days=7&forecast_days=2`;

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6500);

      const [aqRes, weatherData] = await Promise.all([
        fetch(aqUrl, { signal: controller.signal }),
        fetchLiveOpenMeteoWeather(lat, lon),
      ]);
      clearTimeout(timeoutId);

      if (!aqRes.ok) return null;

      const data = await aqRes.json();
      if (!data.current) return null;

      const pollutants: PollutantValues = {
        pm25: Math.round(data.current.pm2_5 ?? 0),
        pm10: Math.round(data.current.pm10 ?? 0),
        no2: Math.round(data.current.nitrogen_dioxide ?? 0),
        o3: Math.round(data.current.ozone ?? 0),
        so2: Math.round(data.current.sulphur_dioxide ?? 0),
        co:
          typeof data.current.carbon_monoxide === 'number'
            ? Number((data.current.carbon_monoxide / 1000).toFixed(2))
            : undefined,
      };

      const calc = calculateCpcbOverallAqi(pollutants);
      const band = getCpcbBand(calc.aqi);

      // Build real weather object
      const currentW = weatherData?.current;
      const weather = {
        temperatureC: Math.round(currentW?.temperature_2m ?? 22),
        humidity: Math.round(currentW?.relative_humidity_2m ?? 55),
        windSpeedKmh: Number((currentW?.wind_speed_10m ?? 7.0).toFixed(1)),
        windDirectionDeg: Math.round(currentW?.wind_direction_10m ?? 290),
        precipitationMm: Number((currentW?.precipitation ?? 0).toFixed(1)),
        condition: getWeatherConditionLabel(currentW?.weather_code),
      };

      // Parse hourly forecast & 7-day history from Open-Meteo
      const hourlyForecast: HourlyForecastPoint[] = [];
      const historical7dMap = new Map<string, { aqis: number[]; pm25s: number[]; pm10s: number[] }>();
      const historical24h: HistoricalDataPoint[] = [];

      if (data.hourly && Array.isArray(data.hourly.time)) {
        const times: string[] = data.hourly.time;
        const pm25Arr: (number | null)[] = data.hourly.pm2_5 || [];
        const pm10Arr: (number | null)[] = data.hourly.pm10 || [];
        const nowMs = Date.now();

        // Map weather hourly by ISO time string for alignment
        const weatherHourlyMap = new Map<
          string,
          { temp?: number; hum?: number; wind?: number; dir?: number; code?: number }
        >();
        if (weatherData?.hourly?.time) {
          weatherData.hourly.time.forEach((t: string, idx: number) => {
            weatherHourlyMap.set(t, {
              temp: weatherData.hourly.temperature_2m?.[idx],
              hum: weatherData.hourly.relative_humidity_2m?.[idx],
              wind: weatherData.hourly.wind_speed_10m?.[idx],
              dir: weatherData.hourly.wind_direction_10m?.[idx],
              code: weatherData.hourly.weather_code?.[idx],
            });
          });
        }

        for (let i = 0; i < times.length; i++) {
          const tStr = times[i];
          const tMs = new Date(tStr).getTime();
          const p25Val = pm25Arr[i];
          const p10Val = pm10Arr[i];
          if (p25Val === null || p25Val === undefined) continue;

          const subAqi = calculateCpcbOverallAqi({
            ...pollutants,
            pm25: Math.round(p25Val),
            pm10: p10Val ? Math.round(p10Val) : pollutants.pm10,
          }).aqi;

          // Aggregate past days into historical7d
          if (tMs <= nowMs) {
            const dateKey = tStr.slice(0, 10);
            if (!historical7dMap.has(dateKey)) {
              historical7dMap.set(dateKey, { aqis: [], pm25s: [], pm10s: [] });
            }
            const bucket = historical7dMap.get(dateKey)!;
            bucket.aqis.push(subAqi);
            bucket.pm25s.push(Math.round(p25Val));
            if (p10Val) bucket.pm10s.push(Math.round(p10Val));

            // Last 24h entries
            if (nowMs - tMs <= 24 * 60 * 60 * 1000 && historical24h.length < 24) {
              const d = new Date(tStr);
              const h = d.getHours();
              const period = h >= 12 ? 'PM' : 'AM';
              const displayH = h % 12 === 0 ? 12 : h % 12;
              historical24h.push({
                dateLabel: `${displayH}${period}`,
                isoDate: tStr,
                avgAqi: subAqi,
                maxAqi: subAqi,
                minAqi: subAqi,
                avgPm25: Math.round(p25Val),
                avgPm10: p10Val ? Math.round(p10Val) : undefined,
                dataAvailable: true,
              });
            }
          } else if (hourlyForecast.length < 24) {
            // Future 24h forecast
            const d = new Date(tStr);
            const h = d.getHours();
            const period = h >= 12 ? 'PM' : 'AM';
            const displayH = h % 12 === 0 ? 12 : h % 12;
            const wPt = weatherHourlyMap.get(tStr);
            hourlyForecast.push({
              time: `${displayH}:00 ${period}`,
              isoTime: tStr,
              hour: h,
              aqi: subAqi,
              pm25: Math.round(p25Val),
              pm10: p10Val ? Math.round(p10Val) : undefined,
              temperatureC: wPt?.temp !== undefined ? Math.round(wPt.temp) : weather.temperatureC,
              humidity: wPt?.hum !== undefined ? Math.round(wPt.hum) : weather.humidity,
              windSpeedKmh: wPt?.wind !== undefined ? Number(wPt.wind.toFixed(1)) : weather.windSpeedKmh,
              windDirectionDeg: wPt?.dir !== undefined ? Math.round(wPt.dir) : weather.windDirectionDeg,
              weatherLabel: getWeatherConditionLabel(wPt?.code),
              isForecast: true,
            });
          }
        }
      }

      const historical7d: HistoricalDataPoint[] = Array.from(historical7dMap.entries())
        .slice(-7)
        .map(([isoDate, vals]) => ({
          dateLabel: new Date(isoDate).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' }),
          isoDate,
          avgAqi: Math.round(vals.aqis.reduce((a, b) => a + b, 0) / vals.aqis.length),
          maxAqi: Math.max(...vals.aqis),
          minAqi: Math.min(...vals.aqis),
          avgPm25: Math.round(vals.pm25s.reduce((a, b) => a + b, 0) / vals.pm25s.length),
          avgPm10:
            vals.pm10s.length > 0
              ? Math.round(vals.pm10s.reduce((a, b) => a + b, 0) / vals.pm10s.length)
              : undefined,
          dataAvailable: true,
        }));

      const reading: AirQualityReading = {
        locationName: cityName,
        state: stateName,
        country: countryName,
        coordinates: { lat, lon },
        aqi: calc.aqi,
        aqiInsufficientData: calc.insufficientData,
        dataSufficiencyNote: calc.sufficiencyNote,
        band,
        dominantPollutant: calc.dominantPollutant,
        pollutants,
        subIndices: calc.subIndices,
        observationTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        forecastAvailable: hourlyForecast.length > 0,
        isModelledOrForecast: true,
        provenance: 'Indicative Model',
        stationName: 'Open-Meteo Atmospheric Grid (0.1° ECMWF/CAMS Reanalysis)',
        provider: 'Open-Meteo',
        confidence: 'Medium',
        freshnessMinutesAgo: 20,
        weather,
        hourlyForecast,
        historical24h,
        historical7d,
        historical30d: [], // Honest indicator: Open-Meteo free endpoint provides 7 days past_days cleanly
        nearbyStations: getNearbyStationsForCoordinates(lat, lon, false),
      };

      readingCache.set(cacheKey, { data: reading, expiresAt: Date.now() + CACHE_TTL_MS });
      return reading;
    } catch (err) {
      console.warn('Open-Meteo live air quality fetch failed:', err);
      return null;
    } finally {
      inflightRequests.delete(cacheKey);
    }
  })();

  inflightRequests.set(cacheKey, promise);
  return promise;
}

// Geocoding Search via Open-Meteo Geocoding API
export interface GeocodingResult {
  id: string;
  name: string;
  admin1?: string; // State
  country: string;
  lat: number;
  lon: number;
}

export async function searchLocations(query: string): Promise<GeocodingResult[]> {
  const clean = query.trim();
  if (clean.length < 2) return [];

  // Check local monitored cities first
  const localMatches: GeocodingResult[] = Object.values(MONITORED_CITIES)
    .filter(
      (c) =>
        c.city.toLowerCase().includes(clean.toLowerCase()) ||
        (c.neighbourhood && c.neighbourhood.toLowerCase().includes(clean.toLowerCase()))
    )
    .map((c) => ({
      id: `local_${c.id}`,
      name: c.city,
      admin1: c.state,
      country: c.country,
      lat: c.lat,
      lon: c.lon,
    }));

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(clean)}&count=6&language=en&format=json`;
    const controller = new AbortController();
    const tid = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(tid);
    if (!res.ok) return localMatches;
    const json = await res.json();
    const remote: GeocodingResult[] = (json.results || []).map(
      (r: { id: number; name: string; admin1?: string; country?: string; latitude: number; longitude: number }) => ({
        id: `geo_${r.id}`,
        name: r.name,
        admin1: r.admin1,
        country: r.country || 'India',
        lat: r.latitude,
        lon: r.longitude,
      })
    );
    // Deduplicate by name
    const seen = new Set(localMatches.map((m) => m.name.toLowerCase()));
    return [...localMatches, ...remote.filter((r) => !seen.has(r.name.toLowerCase()))].slice(0, 7);
  } catch {
    return localMatches;
  }
}
