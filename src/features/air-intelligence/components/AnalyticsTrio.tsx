'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import {
  Car,
  HardHat,
  Factory,
  Home,
  Box,
  Compass,
  MoreHorizontal,
  Info,
  ArrowUpRight,
  TrendingDown,
} from 'lucide-react';

export function AnalyticsTrio() {
  const { reading } = useApp();
  const [activeTimeframe, setActiveTimeframe] = useState<'hourly' | 'daily' | 'monthly'>('hourly');

  // Source distribution modeled after verified winter source apportionment in Indian metros (NEERI / IIT Kanpur)
  const sources = [
    { label: 'Vehicular Traffic', pct: 48, icon: Car },
    { label: 'Construction & Road Dust', pct: 24, icon: HardHat },
    { label: 'Industrial Emissions', pct: 14, icon: Factory },
    { label: 'Residential & Biomass', pct: 9, icon: Home },
    { label: 'Secondary Aerosols & Others', pct: 5, icon: Box },
  ];

  // Wind metrics
  const windSpeedKmh = reading.hourlyForecast[0]?.windSpeedKmh ?? 7.5;
  const windSpeedMs = Number((windSpeedKmh / 3.6).toFixed(1));
  const isWindFavorable = windSpeedKmh >= 6;

  // Selected 9 hours for the segmented bar chart
  const forecastSlice = reading.hourlyForecast.slice(0, 9);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 w-full">
      {/* CARD 1: Air Quality Index Segmented Chart (5 cols) */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-[0_15px_35px_rgba(0,0,0,0.04)] flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Air Quality Index
              </h3>
              <p className="text-[11px] text-slate-400">
                Overall air quality status
              </p>
            </div>

            {/* Timeframe Pills */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              <button
                onClick={() => setActiveTimeframe('hourly')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  activeTimeframe === 'hourly'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm font-bold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Hourly
              </button>
              <button
                onClick={() => setActiveTimeframe('daily')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  activeTimeframe === 'daily'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm font-bold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Daily
              </button>
              <button
                onClick={() => setActiveTimeframe('monthly')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  activeTimeframe === 'monthly'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm font-bold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-500 mb-4">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> Good
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" /> Moderate
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" /> Unhealthy
            </span>
          </div>

          {/* Segmented Chart Canvas */}
          <div className="relative pt-4 pb-2">
            {/* Horizontal guideline levels */}
            <div className="absolute inset-x-0 top-3 border-b border-dashed border-rose-300/60 dark:border-rose-900/40 pointer-events-none" />
            <div className="absolute inset-x-0 top-14 border-b border-dashed border-amber-300/60 dark:border-amber-900/40 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-8 border-b border-dashed border-emerald-300/60 dark:border-emerald-900/40 pointer-events-none" />

            <div className="grid grid-cols-9 gap-1.5 sm:gap-2 items-end h-36">
              {forecastSlice.map((pt, idx) => {
                const totalH = Math.min(100, Math.max(25, Math.round((pt.aqi / 400) * 100)));
                const isCleanHour = pt.hour >= 13 && pt.hour <= 16;
                const isPeak = pt.hour >= 4 && pt.hour <= 8;

                return (
                  <div key={idx} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                    {/* Segmented bar */}
                    <div className="w-full max-w-[14px] flex flex-col justify-end gap-0.5 rounded-full overflow-hidden h-28 bg-slate-100 dark:bg-slate-800">
                      {/* Top tier (red / severe) */}
                      {pt.aqi > 200 && (
                        <div
                          className="w-full bg-rose-500 transition-all rounded-t-full"
                          style={{ height: `${Math.min(45, (pt.aqi - 200) / 2)}%` }}
                        />
                      )}
                      {/* Mid tier (amber / moderate) */}
                      {pt.aqi > 100 && (
                        <div
                          className="w-full bg-amber-400 transition-all"
                          style={{ height: `${Math.min(35, (pt.aqi - 100) / 2)}%` }}
                        />
                      )}
                      {/* Base tier (green / good) */}
                      <div
                        className="w-full bg-emerald-500 transition-all rounded-b-full"
                        style={{ height: '35%' }}
                      />
                    </div>

                    {/* Hour label */}
                    <span
                      className={`text-[9px] font-bold ${
                        isCleanHour
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {pt.time.replace(':00', '')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer status tip */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Boundary layer diurnal dispersion</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            Cleanest: 1:30–3:30 PM
          </span>
        </div>
      </div>

      {/* CARD 2: Pollution Sources (4 cols) */}
      <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-[0_15px_35px_rgba(0,0,0,0.04)] flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Pollution Sources
              </h3>
              <p className="text-[11px] text-slate-400">
                Primary sources contributing to air pollution
              </p>
            </div>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>

          {/* Sources List */}
          <div className="space-y-3 pt-1">
            {sources.map((src, i) => {
              const Icon = src.icon;
              return (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                      <Icon className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      {src.label}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white text-xs">
                      {src.pct}%
                    </span>
                  </div>
                  {/* Progress track */}
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-700"
                      style={{ width: `${src.pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-[10px] text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
          Source: CPCB & IIT-K Urban Winter Emission Apportionment
        </p>
      </div>

      {/* CARD 3: Wind Status & Compass Rose (3 cols) */}
      <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-[0_15px_35px_rgba(0,0,0,0.04)] flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Wind Status
              </h3>
              <p className="text-[11px] text-slate-400">
                Wind speed and direction
              </p>
            </div>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>

          {/* Speed & Compass Dial */}
          <div className="flex items-center justify-between gap-4 py-2">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {windSpeedKmh} <span className="text-xs font-semibold text-slate-400">km/h</span>
              </div>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-0.5 mt-0.5">
                <ArrowUpRight className="h-3 w-3" /> +10%
                <span className="text-slate-400 font-normal">Than last hour</span>
              </span>
            </div>

            {/* SVG Compass Rose Dial */}
            <div className="relative h-20 w-20 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full text-slate-300 dark:text-slate-700">
                {/* Outer ring */}
                <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" />

                {/* Cardinal markers */}
                <text x="50" y="14" textAnchor="middle" className="text-[9px] font-bold fill-rose-500">N</text>
                <text x="89" y="53" textAnchor="middle" className="text-[8px] font-bold fill-slate-400">E</text>
                <text x="50" y="93" textAnchor="middle" className="text-[8px] font-bold fill-slate-400">S</text>
                <text x="12" y="53" textAnchor="middle" className="text-[8px] font-bold fill-slate-400">W</text>

                {/* Compass Needle (Pointing North-West typical of IGP winter winds) */}
                <g transform="rotate(-35 50 50)">
                  <polygon points="50,18 45,50 55,50" className="fill-rose-500" />
                  <polygon points="50,82 45,50 55,50" className="fill-sky-500" />
                  <circle cx="50" cy="50" r="4" className="fill-white dark:fill-slate-900 stroke-slate-400" strokeWidth="1" />
                </g>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-[10px] font-black text-slate-800 dark:text-slate-100 bg-white/80 dark:bg-slate-800/80 px-1 rounded">
                  {windSpeedMs} m/s
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Condition Footer */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 flex items-start gap-1.5 leading-snug">
          <Info className="h-3 w-3 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            {isWindFavorable
              ? 'Wind Condition: Surface winds helping disperse local fine particulates.'
              : 'Stagnant Inversion: Calm winds trapping vehicular smoke at street level.'}
          </span>
        </div>
      </div>
    </div>
  );
}
