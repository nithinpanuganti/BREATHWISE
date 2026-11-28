'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { calculateTransportImpact, TRANSPORT_FACTORS } from '@/lib/environmental/emission-factors';
import {
  Calculator,
  TrendingDown,
  TreePine,
  ShieldAlert,
  Info,
  Car,
  Train,
  Users,
  Leaf,
  Layers,
  ArrowRight,
} from 'lucide-react';

export function SimulatorModule() {
  const { profile } = useApp();

  const [baselineMode, setBaselineMode] = useState<string>('car_petrol');
  const [altMode, setAltMode] = useState<string>('metro_rail');
  const [distanceKm, setDistanceKm] = useState<number>(profile.lifestyle.averageCommuteKm || 18);
  const [passengers, setPassengers] = useState<number>(1);
  const [weeklyDays, setWeeklyDays] = useState<number>(5);

  const result = calculateTransportImpact(baselineMode, altMode, distanceKm, passengers, weeklyDays);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
            <Calculator className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              What-If Environmental Impact Simulator
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Calculate verified CO2e greenhouse gas reductions based on ARAI, BEE & IPCC lifecycle factors
            </p>
          </div>
        </div>

        {/* Vital Scientific Distinction Banner */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
            <ShieldAlert className="h-4 w-4" />
            Crucial Scientific Principle: Three Distinct Concepts
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            <div className="p-2.5 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-amber-200 dark:border-amber-900/40">
              <strong className="block text-slate-900 dark:text-white font-bold mb-0.5">
                1. Avoided Emissions
              </strong>
              <span>Grams of CO2e prevented from entering the atmosphere through cleaner fuel/mobility.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-amber-200 dark:border-amber-900/40">
              <strong className="block text-slate-900 dark:text-white font-bold mb-0.5">
                2. Personal Exposure
              </strong>
              <span>Micrograms of ambient toxic PM2.5 your lungs inhale while traveling along road corridors.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-amber-200 dark:border-amber-900/40">
              <strong className="block text-slate-900 dark:text-white font-bold mb-0.5">
                3. Ambient City AQI
              </strong>
              <span>Regional air quality driven by millions of industrial, vehicular, and meteorological factors.</span>
            </div>
          </div>
          <p className="text-[11px] opacity-80 pt-1">
            *One family&apos;s choice avoids measurable carbon emissions and lowers personal exposure, but does not claim an instantaneous citywide AQI change.
          </p>
        </div>
      </div>

      {/* Simulator Inputs & Interactive Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-600" /> Scenario Parameters
          </h3>

          {/* Baseline Mode */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Current / Baseline Choice:
            </label>
            <select
              value={baselineMode}
              onChange={(e) => setBaselineMode(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              {Object.entries(TRANSPORT_FACTORS).map(([key, factor]) => (
                <option key={key} value={key}>
                  {factor.label} ({(factor.co2KgPerKmPerPax * 1000).toFixed(0)} g/km)
                </option>
              ))}
            </select>
          </div>

          {/* Alternative Mode */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Proposed Low-Emission Alternative:
            </label>
            <select
              value={altMode}
              onChange={(e) => setAltMode(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-xs font-medium text-emerald-900 dark:text-emerald-200 focus:outline-none"
            >
              {Object.entries(TRANSPORT_FACTORS).map(([key, factor]) => (
                <option key={key} value={key}>
                  {factor.label} ({(factor.co2KgPerKmPerPax * 1000).toFixed(0)} g/km)
                </option>
              ))}
            </select>
          </div>

          {/* Commute Distance Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                One-Way Distance:
              </span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {distanceKm} km ({distanceKm * 2} km round trip)
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="60"
              step="1"
              value={distanceKm}
              onChange={(e) => setDistanceKm(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>2 km</span>
              <span>30 km</span>
              <span>60 km</span>
            </div>
          </div>

          {/* Commute Days Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Commute Frequency:
              </span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {weeklyDays} days per week
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="7"
              step="1"
              value={weeklyDays}
              onChange={(e) => setWeeklyDays(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          {/* Quick Scenario Presets */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">
              Quick Test Scenarios:
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => {
                  setBaselineMode('car_petrol');
                  setAltMode('metro_rail');
                  setDistanceKm(18);
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
              >
                Car vs Metro (18km)
              </button>
              <button
                onClick={() => {
                  setBaselineMode('car_petrol');
                  setAltMode('carpool_3pax');
                  setDistanceKm(24);
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
              >
                Solo Car vs Carpooling
              </button>
              <button
                onClick={() => {
                  setBaselineMode('car_diesel');
                  setAltMode('bus_cng_transit');
                  setDistanceKm(12);
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
              >
                Diesel Car vs City Bus
              </button>
            </div>
          </div>
        </div>

        {/* Results & Calculations Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Output Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                Weekly Avoided CO2e
              </span>
              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                {result.avoidedCo2KgWeekly} <span className="text-sm font-normal text-slate-500">kg</span>
              </div>
              <span className="text-[11px] text-slate-400">
                {result.avoidedCo2KgDaily} kg saved daily
              </span>
            </div>

            <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                Monthly Avoided CO2e
              </span>
              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                {result.avoidedCo2KgMonthly} <span className="text-sm font-normal text-slate-500">kg</span>
              </div>
              <span className="text-[11px] text-slate-400">
                Equivalent to ~{(result.avoidedCo2KgMonthly / 2.3).toFixed(0)} liters petrol
              </span>
            </div>

            <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-1 bg-gradient-to-br from-emerald-500/10 to-teal-500/10">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block flex items-center gap-1">
                <TreePine className="h-3.5 w-3.5 text-emerald-600" /> Annual Tree Equivalent
              </span>
              <div className="text-3xl font-black text-emerald-700 dark:text-emerald-300">
                {result.treesEquivalentYearly} <span className="text-sm font-normal text-slate-500">trees</span>
              </div>
              <span className="text-[11px] text-slate-400">
                {result.avoidedCo2KgYearly} kg CO2e / year
              </span>
            </div>
          </div>

          {/* Exposure Trade-Off Notice */}
          {result.exposureTradeOffAlert && (
            <div className="p-4 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
              <strong className="block font-bold text-amber-900 dark:text-amber-300 mb-1">
                Personal Smog Exposure Evaluation:
              </strong>
              {result.exposureTradeOffAlert}
            </div>
          )}

          {/* Mathematical Methodology & Transparent Source Citations */}
          <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3 text-xs text-slate-600 dark:text-slate-400">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Info className="h-4 w-4 text-emerald-600" /> Transparent Methodology & Emission Factors
            </h4>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 font-mono text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
              <div>• {result.baselineMode}: {(TRANSPORT_FACTORS[baselineMode]?.co2KgPerKmPerPax * 1000).toFixed(0)} g CO2e / pax-km</div>
              <div>• {result.alternativeMode}: {(TRANSPORT_FACTORS[altMode]?.co2KgPerKmPerPax * 1000).toFixed(0)} g CO2e / pax-km</div>
              <div>• Total Round Trip: {distanceKm * 2} km × {weeklyDays} days/wk</div>
              <div>• Formula: Avoided = (Base Factor − Alt Factor) × RoundTripKm × DaysPerWk</div>
            </div>

            <div className="text-[11px] space-y-1 text-slate-500">
              <p><strong>Factor Sources:</strong> {result.sourceAttribution}</p>
              <p><strong>Tree Equivalent Standard:</strong> 1 mature urban tree absorbs ~21.77 kg CO2 annually (US EPA / Indian Forestry Guidelines).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
