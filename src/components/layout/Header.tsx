'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { MONITORED_CITIES } from '@/lib/air-quality-service';
import { PRESET_PROFILES } from '@/lib/profiles-preset';
import { Wind, Moon, Sun, RefreshCw, UserCheck, ShieldAlert, Sparkles, MapPin } from 'lucide-react';

export function Header() {
  const {
    reading,
    activeCity,
    setActiveCity,
    theme,
    toggleTheme,
    demoMode,
    setDemoMode,
    loadPresetProfile,
    profile,
    isLoading,
    refreshAirQuality,
  } = useApp();

  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 py-3 transition-colors">
      <div className="flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center shadow-md shadow-emerald-900/20 text-white">
            <Wind className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Breathe<span className="text-emerald-600 dark:text-emerald-400">Wise</span>
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                <Sparkles className="h-3 w-3" /> GenAI Clean-Air
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">
              Your Family&apos;s Intelligent Clean-Air Companion
            </p>
          </div>
        </div>

        {/* Mid section: City & AQI Quick Pill */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* City Selector */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-xs font-medium">
            <MapPin className="h-3.5 w-3.5 text-slate-500" />
            <select
              value={activeCity}
              onChange={(e) => setActiveCity(e.target.value)}
              className="bg-transparent border-none text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer pr-1"
            >
              {Object.entries(MONITORED_CITIES).map(([key, loc]) => (
                <option key={key} value={key} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                  {loc.city} ({loc.state})
                </option>
              ))}
            </select>
          </div>

          {/* Current AQI Badge */}
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold shadow-sm transition-all ${reading.band.bgColor} ${reading.band.borderColor} ${reading.band.textColor}`}
            title={`CPCB AQI: ${reading.aqi} (${reading.band.label} / ${reading.band.hindiLabel})`}
          >
            <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: reading.band.color }} />
            <span>AQI {reading.aqi}</span>
            <span className="hidden md:inline font-normal">| {reading.band.label}</span>
          </div>

          {/* Quick Refresh Button */}
          <button
            onClick={refreshAirQuality}
            disabled={isLoading}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Refresh air quality readings"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin text-emerald-600' : ''}`} />
          </button>
        </div>

        {/* Right Section: Persona Preset, Demo Toggle, Theme */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Profile Preset Loader for Demo & Judges */}
          <div className="hidden lg:flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-xs">
            <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span className="text-slate-500 text-[11px]">Preset:</span>
            <select
              value={profile.id}
              onChange={(e) => loadPresetProfile(e.target.value)}
              className="bg-transparent border-none text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer font-medium max-w-[150px] truncate"
            >
              <option value="profile_a" className="bg-white dark:bg-slate-900">Profile A: Kids (Delhi)</option>
              <option value="profile_b" className="bg-white dark:bg-slate-900">Profile B: Car Commuter</option>
              <option value="profile_c" className="bg-white dark:bg-slate-900">Profile C: Elderly (Asthma)</option>
              <option value="profile_d" className="bg-white dark:bg-slate-900">Profile D: Budget / No Purifier</option>
              <option value="profile_e" className="bg-white dark:bg-slate-900">Profile E: Outdoor Worker</option>
            </select>
          </div>

          {/* Demo Mode Toggle */}
          <button
            onClick={() => setDemoMode(!demoMode)}
            className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition ${
              demoMode
                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
            }`}
            title="Toggle between Simulated Winter Smog Demo and Live API reading"
          >
            {demoMode ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Demo Smog
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Feed
              </>
            )}
          </button>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
          </button>
        </div>
      </div>
    </header>
  );
}
