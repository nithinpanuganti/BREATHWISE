import { NextRequest, NextResponse } from 'next/server';
import {
  fetchLiveOpenMeteoAirQuality,
  getSimulatedReading,
  MONITORED_CITIES,
  searchLocations,
} from '@/services/providers/air-quality-service';
import { AirQualityReading } from '@/types';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const searchQuery = searchParams.get('search');

    if (searchQuery !== null) {
      const results = await searchLocations(searchQuery);
      return NextResponse.json({ results });
    }

    const city = searchParams.get('city') || 'delhi';
    const mode = searchParams.get('mode') || 'auto'; // 'auto' | 'demo' | 'live'
    const latStr = searchParams.get('lat');
    const lonStr = searchParams.get('lon');
    const customName = searchParams.get('name');
    const customState = searchParams.get('state');
    const customCountry = searchParams.get('country');

    const cityLower = city.toLowerCase();
    const cityConfig = MONITORED_CITIES[cityLower] || MONITORED_CITIES.delhi;

    const lat = latStr && !isNaN(parseFloat(latStr)) ? parseFloat(latStr) : cityConfig.lat;
    const lon = lonStr && !isNaN(parseFloat(lonStr)) ? parseFloat(lonStr) : cityConfig.lon;
    const resolvedName = customName || cityConfig.city;
    const resolvedState = customState || cityConfig.state;
    const resolvedCountry = customCountry || cityConfig.country;

    let reading: AirQualityReading | null = null;

    if (mode === 'live' || (mode === 'auto' && process.env.NEXT_PUBLIC_DEMO_MODE !== 'true')) {
      reading = await fetchLiveOpenMeteoAirQuality(lat, lon, resolvedName, resolvedState, resolvedCountry);
    }

    // Fall back to simulated demonstration reading if live failed or demo mode is active
    if (!reading) {
      reading = getSimulatedReading(cityLower);
      if (customName) {
        reading = {
          ...reading,
          locationName: resolvedName,
          state: resolvedState,
          country: resolvedCountry,
          coordinates: { lat, lon },
        };
      }
    }

    return NextResponse.json(reading);
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Failed to retrieve air quality data';
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
