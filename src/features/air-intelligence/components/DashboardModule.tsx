'use client';

import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { SpatialUrbanCorridor } from '@/features/air-intelligence/components/SpatialUrbanCorridor';
import { AnalyticsTrio } from '@/features/air-intelligence/components/AnalyticsTrio';
import { HyperlocalIntelligencePanel } from '@/features/air-intelligence/components/HyperlocalIntelligencePanel';
import {
  Wind,
  ShieldCheck,
  AlertTriangle,
  Clock,
  Sparkles,
  CalendarCheck,
  Home,
  CheckCircle2,
  HelpCircle,
  TrendingDown,
  Activity,
  Droplets,
  Thermometer,
  Layers,
  ChevronRight,
} from 'lucide-react';

export function DashboardModule() {
  const { reading, profile, setActiveTab, tasks, toggleTask } = useApp();

  const nextTask = tasks.find((t) => !t.completed);
  const completedCount = tasks.filter((t) => t.completed).length;

  const hasHighRisk = reading.aqi > 200;
  const hasVulnerable = profile.composition.hasVulnerableMembers || profile.composition.elderly > 0 || profile.composition.children > 0;

  // Pollutant benchmarks (Indian CPCB 24-hr standards)
  const benchmarks: Record<string, { std: number; unit: string; desc: string }> = {
    pm25: { std: 60, unit: 'µg/m³', desc: 'Fine respirable particulates that reach deep lung alveoli' },
    pm10: { std: 100, unit: 'µg/m³', desc: 'Coarse dust and road particulates' },
    no2: { std: 80, unit: 'µg/m³', desc: 'Vehicular exhaust gas causing airway inflammation' },
    o3: { std: 100, unit: 'µg/m³', desc: 'Ground-level photochemical smog pollutant' },
    so2: { std: 80, unit: 'µg/m³', desc: 'Industrial combustion & heavy diesel sulfur emissions' },
    co: { std: 4, unit: 'mg/m³', desc: 'Carbon monoxide from incomplete fuel burning' },
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 3D Spatial Urban Corridor with Floating Data Orbs */}
      <SpatialUrbanCorridor />

      {/* Hyperlocal Location Search, Geolocation, Nearby Stations & Historical Analytics */}
      <HyperlocalIntelligencePanel />

      {/* Analytics Trio: Segmented AQI Chart + Pollution Sources + Wind Compass Rose */}
      <AnalyticsTrio />

      {reading.aqiInsufficientData && reading.dataSufficiencyNote && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>Data Sufficiency Notice:</strong> {reading.dataSufficiencyNote}
          </span>
        </div>
      )}

      {/* Provenance & Health Advisory Banner */}
      <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white shadow-xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -right-16 -top-16 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
                {reading.provider}
              </span>
              <span className="text-xs text-slate-300 flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                Updated {reading.observationTime} ({reading.freshnessMinutesAgo}m ago)
              </span>
              <span className="text-xs text-slate-300">
                Confidence: <strong className="text-emerald-300">{reading.confidence}</strong>
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {reading.locationName}, {reading.state}
            </h2>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Station: {reading.stationName} | {reading.isModelledOrForecast ? 'Modelled Atmospheric Reanalysis' : 'Continuous Ambient Station (CAAQMS)'}
            </p>
          </div>

          {/* AQI Indicator Card */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/15 self-start lg:self-auto">
            <div className="text-right">
              <span className="text-xs uppercase tracking-wider text-slate-300 font-semibold block">
                Indian CPCB AQI
              </span>
              <div className="text-4xl sm:text-5xl font-black tracking-tight" style={{ color: reading.band.color }}>
                {reading.aqi}
              </div>
            </div>
            <div className="border-l border-white/20 pl-4">
              <span
                className="inline-block text-xs font-bold px-2.5 py-1 rounded-md text-white shadow-sm"
                style={{ backgroundColor: reading.band.color }}
              >
                {reading.band.label}
              </span>
              <span className="block text-xs text-slate-300 mt-1 font-medium">
                {reading.band.hindiLabel}
              </span>
              <span className="block text-[11px] text-slate-400 mt-0.5">
                Dominant: <strong className="text-white uppercase">{reading.dominantPollutant}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Health Advisory Snippet */}
        <div className="mt-5 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="leading-relaxed">
            <strong className="text-white">CPCB Health Advisory:</strong> {reading.band.healthAdvisory}
          </p>
          <button
            onClick={() => setActiveTab('assistant')}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition"
          >
            <Sparkles className="h-3.5 w-3.5" /> Ask AI What To Do
          </button>
        </div>
      </div>

      {/* Grid: Family Protection Card + Today's Priority Routine */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Family Protection Status */}
        <div className="glass-panel p-6 rounded-3xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Family Vulnerability Assessment
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Profile: {profile.name} ({profile.composition.adults} Adults, {profile.composition.children} Kids, {profile.composition.elderly} Seniors)
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('profile')}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Edit Profile
            </button>
          </div>

          <div
            className={`p-4 rounded-2xl border text-xs leading-relaxed ${
              hasHighRisk && hasVulnerable
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-200'
            }`}
          >
            <div className="font-bold flex items-center gap-1.5 mb-1.5">
              {hasHighRisk && hasVulnerable ? (
                <AlertTriangle className="h-4 w-4 text-rose-600" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
              )}
              {hasHighRisk && hasVulnerable ? 'Elevated Smog Vulnerability Alert' : 'Standard Protection Protocol Active'}
            </div>
            <p>
              {profile.composition.hasVulnerableMembers
                ? `Vulnerabilities tracked: ${profile.composition.vulnerableConditions.join(', ')}. Keep rescue inhalers accessible. Suspend outdoor aerobic playtime.`
                : 'No chronic respiratory illnesses reported. Maintain standard indoor air ventilation protocol.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs pt-1">
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Outdoor Exercise</span>
              <strong className={reading.aqi > 200 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}>
                {reading.aqi > 200 ? 'Prohibited (Indoor Only)' : 'Safe Today'}
              </strong>
            </div>

            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Mask Guidance</span>
              <strong className={reading.aqi > 200 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-slate-300'}>
                {reading.aqi > 300 ? 'N95 Essential' : reading.aqi > 200 ? 'N95 Recommended' : 'Cloth / Optional'}
              </strong>
            </div>

            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Best Air Renewal Window</span>
              <strong className="text-emerald-600 dark:text-emerald-400">1:30 PM - 3:30 PM</strong>
            </div>

            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Purifier Mode</span>
              <strong className="text-slate-700 dark:text-slate-300">
                {profile.home.airPurifiersCount > 0 ? (reading.aqi > 250 ? 'Turbo / Continuous' : 'Auto Mode') : 'Wet Mop & Seal Doors'}
              </strong>
            </div>
          </div>
        </div>

        {/* Card 2: Next Recommended Routine Item */}
        <div className="glass-panel p-6 rounded-3xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Today&apos;s Personalized Air Routine
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {completedCount} of {tasks.length} clean-air actions completed
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('planner')}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                View Full Day <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {nextTask ? (
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                    {nextTask.timeLabel} ({nextTask.timeSlot})
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                    {nextTask.costTier}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {nextTask.activityTitle}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {nextTask.suggestedAction}
                </p>

                {nextTask.exposureWarning && (
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 text-xs">
                    <strong>Exposure Alert:</strong> {nextTask.exposureWarning}
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => toggleTask(nextTask.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Mark Completed
                  </button>
                  <span className="text-[11px] text-slate-500">
                    Why: {nextTask.reason.slice(0, 60)}...
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-6 text-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  All Today&apos;s Actions Completed!
                </h4>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">
                  You have proactively protected your family and minimized personal pollution exposure today.
                </p>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
            <span>Dynamic CPCB-calibrated hourly planner</span>
            <button
              onClick={() => setActiveTab('planner')}
              className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
            >
              Open Planner ({tasks.length} tasks)
            </button>
          </div>
        </div>
      </div>

      {/* 24-Hour Diurnal Forecast & Meteorological Trend */}
      <div className="glass-panel p-6 rounded-3xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="h-5 w-5 text-emerald-600" />
              24-Hour Atmospheric Inversion & AQI Forecast
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Meteorological diurnal boundary layer cycle (trapped smog at dawn/night vs solar dispersion in afternoon)
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Clean Window (1-4 PM)
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" /> Smog Peak (4-9 AM)
            </span>
          </div>
        </div>

        {/* Diurnal Bar Chart Visualizer */}
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[680px] grid grid-cols-12 gap-2 pt-4">
            {reading.hourlyForecast.slice(0, 12).map((pt, idx) => {
              const isCleanest = pt.hour >= 13 && pt.hour <= 16;
              const isPeak = (pt.hour >= 4 && pt.hour <= 8) || pt.hour >= 21;
              const heightPct = Math.min(100, Math.max(20, Math.round((pt.aqi / 500) * 100)));

              return (
                <div key={idx} className="flex flex-col items-center gap-2 text-center group">
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">
                    {pt.aqi}
                  </span>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-lg h-28 flex items-end p-1 relative">
                    <div
                      className={`w-full rounded-md transition-all duration-300 ${
                        isCleanest
                          ? 'bg-emerald-500 hover:bg-emerald-400'
                          : isPeak
                          ? 'bg-rose-500 hover:bg-rose-400'
                          : 'bg-amber-500 hover:bg-amber-400'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                    {isCleanest && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-1 rounded font-bold">
                        Open
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">
                    {pt.time}
                  </span>
                  <span className="text-[9px] text-slate-400">
                    {pt.pm25} µg
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid of Individual Pollutants */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="h-5 w-5 text-emerald-600" />
            Monitored Pollutants & Official Standards
          </h3>
          <span className="text-xs text-slate-500">
            CPCB 24-Hour Permissible Limits (NAAQS)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {(Object.keys(reading.pollutants) as (keyof typeof reading.pollutants)[]).map((key) => {
            const val = reading.pollutants[key];
            if (val === undefined) return null;
            const meta = benchmarks[key] || { std: 50, unit: 'µg/m³', desc: '' };
            const ratio = (val / meta.std).toFixed(1);
            const isExceeded = val > meta.std;

            return (
              <div
                key={key}
                className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-slate-700 dark:text-slate-300">
                    {key}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      isExceeded
                        ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300'
                        : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {ratio}x Std
                  </span>
                </div>

                <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {val} <span className="text-xs font-normal text-slate-500">{meta.unit}</span>
                </div>

                <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">
                  Safe: ≤ {meta.std} {meta.unit}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Navigation Cards to Other Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <button
          onClick={() => setActiveTab('indoor')}
          className="glass-panel p-5 rounded-2xl text-left hover:border-emerald-500 dark:hover:border-emerald-500 transition group"
        >
          <div className="p-2.5 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 w-fit mb-3">
            <Home className="h-5 w-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
            Room-by-Room Indoor Audit
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Evaluate kitchen exhaust, bedroom seals, and avoid harmful indoor smoke.
          </p>
        </button>

        <button
          onClick={() => setActiveTab('simulator')}
          className="glass-panel p-5 rounded-2xl text-left hover:border-emerald-500 dark:hover:border-emerald-500 transition group"
        >
          <div className="p-2.5 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 w-fit mb-3">
            <TrendingDown className="h-5 w-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
            What-If Emissions Simulator
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Calculate your weekly CO2e savings switching from car to Metro or carpool.
          </p>
        </button>

        <button
          onClick={() => setActiveTab('community')}
          className="glass-panel p-5 rounded-2xl text-left hover:border-emerald-500 dark:hover:border-emerald-500 transition group"
        >
          <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 w-fit mb-3">
            <Sparkles className="h-5 w-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
            Community Clean-Air Challenges
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Join 5-day no-idling and shared mobility collective neighborhood campaigns.
          </p>
        </button>
      </div>
    </div>
  );
}
