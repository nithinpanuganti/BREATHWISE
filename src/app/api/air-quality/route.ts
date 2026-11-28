import { NextRequest, NextResponse } from 'next/server';
import { fetchLiveOpenMeteoAirQuality, getSimulatedReading, MONITORED_CITIES } from '@/lib/air-quality-service';
import { AirQualityReading } from '@/types';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get('city') || 'delhi';
    const mode = searchParams.get('mode') || 'auto'; // 'auto' | 'demo' | 'live'
    const latStr = searchParams.get('lat');
    const lonStr = searchParams.get('lon');

    const cityLower = city.toLowerCase();
    const cityConfig = MONITORED_CITIES[cityLower] || MONITORED_CITIES.delhi;

    const lat = latStr ? parseFloat(latStr) : cityConfig.lat;
    const lon = lonStr ? parseFloat(lonStr) : cityConfig.lon;

    let reading: AirQualityReading | null = null;

    if (mode === 'live' || (mode === 'auto' && process.env.NEXT_PUBLIC_DEMO_MODE !== 'true')) {
      reading = await fetchLiveOpenMeteoAirQuality(lat, lon, cityConfig.city);
    }

    // Fall back to simulated demonstration reading if live failed or demo mode is active
    if (!reading) {
      reading = getSimulatedReading(cityLower);
    }

    return NextResponse.json(reading);
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Failed to retrieve air quality data';
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
