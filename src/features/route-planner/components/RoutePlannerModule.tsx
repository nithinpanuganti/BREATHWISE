'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import type { RouteComparisonOption } from '@/types';
import {
  Navigation,
  MapPin,
  Footprints,
  Bike,
  TrainFront,
  Car,
  AlertTriangle,
  Info,
  Clock,
  Wind,
  Leaf,
  Loader2,
} from 'lucide-react';

interface RouteApiResponse {
  origin: { name: string; country: string; lat: number; lon: number };
  destination: { name: string; country: string; lat: number; lon: number };
  roadDistanceKm: number;
  aqiSource: string;
  options: RouteComparisonOption[];
  disclaimer: string;
}

export function RoutePlannerModule() {
  const { demoMode, reading, showToast } = useApp();
  const [origin, setOrigin] = useState('Anand Vihar, Delhi');
  const [destination, setDestination] = useState('Connaught Place, Delhi');
  const [travelTime, setTravelTime] = useState('08:30');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RouteApiResponse | null>(null);

  const handleAnalyzeRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin.trim() || !destination.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/routes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin, destination, travelTime, demoMode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not analyze route.');
        return;
      }
      setResult(data);
      showToast(`Analyzed ${data.roadDistanceKm} km route across 4 travel modes`);
    } catch {
      setError('Network error while contacting routing service.');
    } finally {
      setLoading(false);
    }
  };

  const getModeIcon = (mode: RouteComparisonOption['mode']) => {
    switch (mode) {
      case 'walk':
        return Footprints;
      case 'cycle':
        return Bike;
      case 'public_transit':
        return TrainFront;
      case 'private_car':
        return Car;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header & Search Form */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
              <Navigation className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Low-Pollution Route & Exposure Planner
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Compare travel distance, duration, carbon emissions & estimated personal lung exposure
              </p>
            </div>
          </div>

          <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
            Current Area AQI: {reading.aqi} ({reading.band.label})
          </span>
        </div>

        <form onSubmit={handleAnalyzeRoute} className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <label htmlFor="route-origin" className="text-[11px] font-semibold text-slate-500 block mb-1">
              Starting Point
            </label>
            <div className="relative">
              <MapPin className="h-4 w-4 text-emerald-600 absolute left-3 top-2.5" />
              <input
                id="route-origin"
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="e.g. Indiranagar, Bengaluru"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="route-dest" className="text-[11px] font-semibold text-slate-500 block mb-1">
              Destination
            </label>
            <div className="relative">
              <MapPin className="h-4 w-4 text-rose-500 absolute left-3 top-2.5" />
              <input
                id="route-dest"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Whitefield, Bengaluru"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="route-time" className="text-[11px] font-semibold text-slate-500 block mb-1">
              Departure Time
            </label>
            <input
              id="route-time"
              type="time"
              value={travelTime}
              onChange={(e) => setTravelTime(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
            />
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Navigation className="h-4 w-4" />}
              Compare
            </button>
          </div>
        </form>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Results Comparison */}
      {result && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {result.origin.name} → {result.destination.name} • Road Distance: {result.roadDistanceKm} km
            </div>
            <div className="text-[11px] text-slate-500">
              Air Quality Source: <strong>{result.aqiSource}</strong> (Estimated Exposure)
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.options.map((opt) => {
              const Icon = getModeIcon(opt.mode);
              const isBestBalance = opt.mode === 'public_transit';
              return (
                <div
                  key={opt.mode}
                  className={`glass-panel p-5 rounded-3xl border space-y-3 ${
                    isBestBalance
                      ? 'border-emerald-400 dark:border-emerald-700 ring-1 ring-emerald-500/20'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {opt.label}
                        </h3>
                        <span className="text-[10px] text-slate-400">
                          Routing: {opt.routingProvider}
                        </span>
                      </div>
                    </div>
                    {isBestBalance && (
                      <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        Lowest Exposure
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Duration
                      </span>
                      <div className="text-sm font-black text-slate-900 dark:text-white">
                        {opt.durationMinutes} min
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Wind className="h-3 w-3" /> Est. Exposure
                      </span>
                      <div className="text-sm font-black text-amber-600 dark:text-amber-400">
                        {opt.estimatedRelativeExposureScore} idx
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Leaf className="h-3 w-3" /> CO₂e
                      </span>
                      <div className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                        {opt.estimatedCo2Kg} kg
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {opt.recommendation}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 text-xs text-blue-900 dark:text-blue-200 flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-blue-600 mt-0.5" />
            <p>{result.disclaimer}</p>
          </div>
        </div>
      )}
    </div>
  );
}
