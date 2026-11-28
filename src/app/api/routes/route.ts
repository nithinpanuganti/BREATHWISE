import { NextRequest, NextResponse } from 'next/server';
import { fetchLiveOpenMeteoAirQuality, haversineDistanceKm, searchLocations } from '@/services/providers/air-quality-service';
import { calculateTransportImpact } from '@/lib/environmental/emission-factors';
import type { RouteComparisonOption } from '@/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { origin, destination, demoMode } = body as {
      origin: string;
      destination: string;
      demoMode?: boolean;
    };

    if (!origin?.trim() || !destination?.trim()) {
      return NextResponse.json(
        { error: 'Please provide both a starting point and destination.' },
        { status: 400 }
      );
    }

    // 1. Geocode origin & destination using Open-Meteo Geocoding
    const [originResults, destResults] = await Promise.all([
      searchLocations(origin.trim()),
      searchLocations(destination.trim()),
    ]);

    if (originResults.length === 0 || destResults.length === 0) {
      return NextResponse.json(
        {
          error:
            originResults.length === 0
              ? `Could not locate "${origin}". Try a recognized city or major locality name.`
              : `Could not locate "${destination}". Try a recognized city or major locality name.`,
        },
        { status: 404 }
      );
    }

    const startPt = originResults[0];
    const endPt = destResults[0];

    // 2. Query OSRM open routing service for real road distance & duration
    let roadDistanceKm = haversineDistanceKm(startPt.lat, startPt.lon, endPt.lat, endPt.lon) * 1.25;
    let drivingDurationMin = Math.max(5, Math.round((roadDistanceKm / 26) * 60));
    let routingProvider = 'Haversine Road Factor (OSRM Unavailable)';

    try {
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${startPt.lon},${startPt.lat};${endPt.lon},${endPt.lat}?overview=false`;
      const controller = new AbortController();
      const tid = setTimeout(() => controller.abort(), 5000);
      const osrmRes = await fetch(osrmUrl, { signal: controller.signal });
      clearTimeout(tid);

      if (osrmRes.ok) {
        const osrmJson = await osrmRes.json();
        if (osrmJson.routes && osrmJson.routes[0]) {
          roadDistanceKm = Number((osrmJson.routes[0].distance / 1000).toFixed(1));
          drivingDurationMin = Math.max(4, Math.round(osrmJson.routes[0].duration / 60));
          routingProvider = 'OpenStreetMap OSRM';
        }
      }
    } catch {
      // Fall back gracefully to Haversine factor if OSRM times out
    }

    roadDistanceKm = Math.max(0.5, roadDistanceKm);

    // 3. Sample Air Quality at Origin, Midpoint, Destination
    const midLat = (startPt.lat + endPt.lat) / 2;
    const midLon = (startPt.lon + endPt.lon) / 2;

    let avgAqi = 165;
    let aqiSource = 'Indicative Model Fallback';

    if (!demoMode) {
      const midReading = await fetchLiveOpenMeteoAirQuality(midLat, midLon, `${startPt.name} → ${endPt.name}`);
      if (midReading) {
        avgAqi = midReading.aqi;
        aqiSource = 'Open-Meteo Atmospheric Grid';
      }
    } else {
      avgAqi = 195;
      aqiSource = 'Simulated Demonstration Baseline';
    }

    // 4. Compute Mode Comparisons (Distinguishing tailpipe emissions from personal inhalation dose!)
    // Exposure Score = (AQI * duration_hours * inhalation_multiplier * cabin_penetration_factor)
    const walkDuration = Math.round((roadDistanceKm / 4.8) * 60);
    const cycleDuration = Math.round((roadDistanceKm / 15) * 60);
    const transitDuration = Math.round(drivingDurationMin * 1.15 + 8); // Includes wait/walk

    const options: RouteComparisonOption[] = [
      {
        mode: 'walk',
        label: 'Walking',
        distanceKm: roadDistanceKm,
        durationMinutes: walkDuration,
        estimatedAvgAqi: avgAqi,
        estimatedRelativeExposureScore: Math.round(avgAqi * (walkDuration / 60) * 1.8),
        estimatedCo2Kg: 0,
        elevatedZonesCount: avgAqi > 200 ? 2 : 0,
        recommendation:
          roadDistanceKm > 4
            ? 'Distance exceeds practical walking range; elevated roadside exertion.'
            : avgAqi > 200
            ? 'High AQI: Wear a snug N95 mask or choose enclosed transit.'
            : 'Healthy zero-emission option for short distance.',
        isEstimated: true,
        routingProvider,
      },
      {
        mode: 'cycle',
        label: 'Cycling',
        distanceKm: roadDistanceKm,
        durationMinutes: cycleDuration,
        estimatedAvgAqi: avgAqi,
        estimatedRelativeExposureScore: Math.round(avgAqi * (cycleDuration / 60) * 2.3),
        estimatedCo2Kg: 0,
        elevatedZonesCount: avgAqi > 200 ? 2 : 1,
        recommendation:
          avgAqi > 200
            ? 'High pulmonary ventilation rate increases inhaled PM2.5 dose near traffic. Use N95.'
            : 'Low carbon & fast for short-medium corridors.',
        isEstimated: true,
        routingProvider,
      },
      {
        mode: 'public_transit',
        label: 'Public Transit (Metro / AC Bus)',
        distanceKm: roadDistanceKm,
        durationMinutes: transitDuration,
        estimatedAvgAqi: Math.round(avgAqi * 0.7),
        estimatedRelativeExposureScore: Math.round(avgAqi * (transitDuration / 60) * 0.55),
        estimatedCo2Kg: Number((roadDistanceKm * 0.02).toFixed(2)),
        elevatedZonesCount: 1,
        recommendation:
          'Optimal balance: Lowest combined personal particulate exposure and low per-passenger emissions.',
        isEstimated: true,
        routingProvider,
      },
      {
        mode: 'private_car',
        label: 'Private Car (AC Recirculate)',
        distanceKm: roadDistanceKm,
        durationMinutes: drivingDurationMin,
        estimatedAvgAqi: Math.round(avgAqi * 0.75),
        estimatedRelativeExposureScore: Math.round(avgAqi * (drivingDurationMin / 60) * 0.65),
        estimatedCo2Kg: calculateTransportImpact('car_petrol', 'metro_rail', roadDistanceKm, 1, 1).baselineCo2KgDaily / 2,
        elevatedZonesCount: 1,
        recommendation:
          'Keep cabin AC on Recirculate mode in congestion; highest per-capita emissions.',
        isEstimated: true,
        routingProvider,
      },
    ];

    return NextResponse.json({
      origin: startPt,
      destination: endPt,
      roadDistanceKm,
      aqiSource,
      options,
      disclaimer:
        'Travel exposure scores are modeled estimates combining routing duration, Open-Meteo grid AQI, and standard pulmonary ventilation factors — not direct personal sensor measurements.',
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Route analysis failed';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
