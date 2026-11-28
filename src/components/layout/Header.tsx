'use client';

import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { MONITORED_CITIES } from '@/services/providers/air-quality-service';
import type { SupportedLanguage } from '@/types';
import {
  Wind,
  Moon,
  Sun,
  RefreshCw,
  UserCheck,
  Sparkles,
  MapPin,
  Bell,
  Globe,
} from 'lucide-react';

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
    alerts,
    setActiveTab,
    language,
    setLanguage,
    t,
  } = useApp();

  const unreadAlertsCount = alerts.filter((a) => !a.read).length;

  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 py-3 transition-colors">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center shadow-md shadow-emerald-900/20 text-white shrink-0">
            <Wind className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Breathe<span className="text-emerald-600 dark:text-emerald-400">Wise</span>
              </h1>
              <span className="hidden xl:inline-flex items-center gap-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                <Sparkles className="h-3 w-3" aria-hidden="true" /> {reading.provenance}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">
              {t.appTagline}
            </p>
          </div>
        </div>

        {/* Mid section: City & AQI Quick Pill */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-xs font-medium">
            <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <label htmlFor="header-city-select" className="sr-only">
              Select monitored city
            </label>
            <select
              id="header-city-select"
              value={activeCity}
              onChange={(e) => setActiveCity(e.target.value)}
              className="bg-transparent border-none text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer pr-1 max-w-[130px] sm:max-w-none"
            >
              {Object.entries(MONITORED_CITIES).map(([key, loc]) => (
                <option key={key} value={key} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                  {loc.city} ({loc.state})
                </option>
              ))}
            </select>
          </div>

          {/* Non-color-only Current AQI Badge */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold shadow-sm transition-all ${reading.band.bgColor} ${reading.band.borderColor} ${reading.band.textColor}`}
            role="status"
            aria-label={`Current CPCB AQI ${reading.aqi}, category ${reading.band.label}`}
            title={`CPCB AQI: ${reading.aqi} (${reading.band.label} / ${reading.band.hindiLabel})`}
          >
            <span aria-hidden="true">{reading.band.patternHint}</span>
            <span>AQI {reading.aqi}</span>
            <span className="hidden md:inline font-normal">| {reading.band.label}</span>
          </div>

          {/* Quick Refresh Button */}
          <button
            onClick={refreshAirQuality}
            disabled={isLoading}
            aria-label={t.common.refresh}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition min-h-[36px] min-w-[36px] flex items-center justify-center"
            title={t.common.refresh}
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin text-emerald-600' : ''}`} aria-hidden="true" />
          </button>
        </div>

        {/* Right Section: Language, Alerts Bell, Preset, Demo Toggle, Theme */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg px-2 py-1.5 border border-slate-200 dark:border-slate-700 text-xs">
            <Globe className="h-3.5 w-3.5 text-slate-500 shrink-0" aria-hidden="true" />
            <label htmlFor="header-lang-select" className="sr-only">
              Select Language
            </label>
            <select
              id="header-lang-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
              className="bg-transparent border-none text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer font-semibold text-xs"
            >
              <option value="en" className="bg-white dark:bg-slate-900">EN</option>
              <option value="hi" className="bg-white dark:bg-slate-900">हिन्दी</option>
              <option value="te" className="bg-white dark:bg-slate-900">తెలుగు</option>
              <option value="kn" className="bg-white dark:bg-slate-900">ಕನ್ನಡ</option>
            </select>
          </div>

          {/* Alerts Bell Button */}
          <button
            onClick={() => setActiveTab('alerts')}
            aria-label={`View pollution alerts (${unreadAlertsCount} unread)`}
            className="relative p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition min-h-[36px] min-w-[36px] flex items-center justify-center"
            title="Smart Pollution Alerts"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {/* Quick Profile Preset Loader */}
          <div className="hidden xl:flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-xs">
            <UserCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <label htmlFor="header-preset-select" className="sr-only">
              Load Demo Persona Preset
            </label>
            <select
              id="header-preset-select"
              value={profile.id}
              onChange={(e) => loadPresetProfile(e.target.value)}
              className="bg-transparent border-none text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer font-medium max-w-[140px] truncate"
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
            aria-pressed={demoMode}
            className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition min-h-[36px] ${
              demoMode
                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
            }`}
            title="Toggle between Simulated Demonstration Mode and Live API Telemetry"
          >
            <span
              className={`h-2 w-2 rounded-full ${demoMode ? 'bg-amber-500' : 'bg-emerald-500'}`}
              aria-hidden="true"
            />
            {demoMode ? t.common.demoMode : t.common.liveMode}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
          </button>
        </div>
      </div>
    </header>
  );
}
