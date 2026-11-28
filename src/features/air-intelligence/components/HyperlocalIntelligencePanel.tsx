'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import type { SavedLocation } from '@/types';
import {
  Search,
  LocateFixed,
  Bookmark,
  X,
  Radio,
  BarChart3,
  MapPin,
  Info,
  AlertCircle,
} from 'lucide-react';

interface GeoSearchItem {
  id: string;
  name: string;
  admin1?: string;
  country: string;
  lat: number;
  lon: number;
}

export function HyperlocalIntelligencePanel() {
  const {
    reading,
    savedLocations,
    addSavedLocation,
    removeSavedLocation,
    selectLocation,
    requestBrowserGeolocation,
    setDemoMode,
    t,
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<GeoSearchItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [historyTab, setHistoryTab] = useState<'24h' | '7d' | '30d'>('7d');

  // Debounced geocoding search
  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (trimmed.length < 2) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/air-quality?search=${encodeURIComponent(trimmed)}`);
        if (res.ok) {
          const data = await res.json();
          setSearchResults(data.results || []);
        }
      } catch {
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSelectSearch = (item: GeoSearchItem) => {
    const loc: SavedLocation = {
      id: item.id,
      name: item.name,
      city: item.name,
      state: item.admin1 || 'Region',
      country: item.country,
      lat: item.lat,
      lon: item.lon,
    };
    setDemoMode(false); // Switch to live grid telemetry for custom searched locations
    addSavedLocation(loc);
    selectLocation(loc);
    setSearchTerm('');
    setSearchResults([]);
  };

  const history24h = reading.historical24h || [];
  const history7d = reading.historical7d || [];
  const history30d = reading.historical30d || [];
  const activeHistory = historyTab === '24h' ? history24h : historyTab === '7d' ? history7d : history30d;

  return (
    <div className="space-y-6">
      {/* 1. Hyperlocal Search, Geolocation & Saved Locations */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" aria-hidden="true" />
            <label htmlFor="hyperlocal-search-input" className="sr-only">
              {t.dashboard.searchPlaceholder}
            </label>
            <input
              id="hyperlocal-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.dashboard.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100"
            />

            {/* Dropdown Results */}
            {(searchResults.length > 0 || isSearching) && (
              <div className="absolute left-0 right-0 top-11 z-30 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden">
                {isSearching && (
                  <div className="px-4 py-2.5 text-xs text-slate-400">Searching localities...</div>
                )}
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSearch(item)}
                    className="w-full text-left px-4 py-2.5 text-xs hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                  >
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {item.name}
                      {item.admin1 ? `, ${item.admin1}` : ''} ({item.country})
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {item.lat.toFixed(2)}, {item.lon.toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={requestBrowserGeolocation}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shrink-0 min-h-[40px]"
          >
            <LocateFixed className="h-4 w-4" aria-hidden="true" />
            {t.dashboard.useMyLocation}
          </button>
        </div>

        {/* Saved Locations Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 mr-1">
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" /> {t.dashboard.savedLocations}:
          </span>
          {savedLocations.map((loc) => {
            const isActive = reading.locationName.toLowerCase() === loc.city.toLowerCase() || reading.locationName.toLowerCase() === loc.name.toLowerCase();
            return (
              <div
                key={loc.id}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition ${
                  isActive
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectLocation(loc)}
                  className="hover:underline"
                >
                  {loc.name}
                </button>
                {savedLocations.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSavedLocation(loc.id)}
                    aria-label={`Remove saved location ${loc.name}`}
                    className="opacity-60 hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Nearby Monitoring Stations & Historical Trends Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Nearby Station & Hotspot Comparison (5 cols) */}
        <div className="lg:col-span-5 glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Radio className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {t.dashboard.nearbyStations}
            </h3>
            <span className="text-[10px] font-semibold text-slate-400">Haversine Distance</span>
          </div>

          <div className="space-y-2.5">
            {(reading.nearbyStations || []).map((st) => (
              <div
                key={st.id}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    {st.name}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {st.distanceKm} km away • {st.provider}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  {st.aqi !== null ? (
                    <>
                      <span className="text-sm font-black text-slate-900 dark:text-white">
                        AQI {st.aqi}
                      </span>
                      <span className="block text-[10px] text-slate-400">
                        PM2.5: {st.pm25} µg/m³
                      </span>
                    </>
                  ) : (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      Station Key Req.
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Analytics (24h / 7d / 30d) (7 cols) */}
        <div className="lg:col-span-7 glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-sky-600" aria-hidden="true" />
                {t.dashboard.historyTitle}
              </h3>
              <p className="text-[11px] text-slate-400">
                Real measured/reanalysis history (never fabricated)
              </p>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-[11px] font-semibold">
              {(['24h', '7d', '30d'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setHistoryTab(tab)}
                  className={`px-2.5 py-1 rounded-lg uppercase transition ${
                    historyTab === tab
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm font-bold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeHistory.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
              <AlertCircle className="h-6 w-6 text-slate-400 mx-auto" />
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {historyTab.toUpperCase()} Historical Series Unavailable
              </div>
              <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                {reading.provider === 'Simulated Demonstration'
                  ? 'Switch to Live Data mode in the header to load real 24-hour and 7-day Open-Meteo atmospheric reanalysis history.'
                  : '30-day archive requires a configured CPCB/OpenAQ historical API endpoint. 24h and 7d Open-Meteo trends are available above.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Bar Visualization */}
              <div className="grid grid-flow-col auto-cols-fr gap-1.5 items-end h-36 pt-4 px-1">
                {activeHistory.map((pt, idx) => {
                  const pct = Math.max(10, Math.min(100, Math.round((pt.avgAqi / 400) * 100)));
                  const barColor =
                    pt.avgAqi > 300
                      ? 'bg-rose-600'
                      : pt.avgAqi > 200
                      ? 'bg-orange-500'
                      : pt.avgAqi > 100
                      ? 'bg-amber-400'
                      : 'bg-emerald-500';
                  return (
                    <div key={idx} className="flex flex-col items-center justify-end h-full group">
                      <span className="text-[9px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition mb-1">
                        {pt.avgAqi}
                      </span>
                      <div
                        className={`w-full max-w-[26px] rounded-t-lg transition-all ${barColor}`}
                        style={{ height: `${pct}%` }}
                        title={`${pt.dateLabel}: Avg AQI ${pt.avgAqi} (Max ${pt.maxAqi} / Min ${pt.minAqi})`}
                      />
                      <span className="text-[9px] text-slate-400 mt-1.5 truncate max-w-full">
                        {pt.dateLabel}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Max / Min Summary */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500">
                <span>
                  Peak AQI: <strong>{Math.max(...activeHistory.map((h) => h.maxAqi))}</strong>
                </span>
                <span>
                  Lowest AQI: <strong>{Math.min(...activeHistory.map((h) => h.minAqi))}</strong>
                </span>
                <span className="flex items-center gap-1">
                  <Info className="h-3.5 w-3.5" /> Source: {reading.provider}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
