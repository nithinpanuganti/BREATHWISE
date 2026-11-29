'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import {
  calculateTransportImpact,
  calcInhaledDoseUg,
  calcCigaretteEquivalence,
} from '@/lib/environmental/emission-factors';
import type { ImpactActivityLog } from '@/types';
import {
  Award,
  Flame,
  Download,
  Plus,
  Trash2,
  Info,
  Heart,
  Leaf,
} from 'lucide-react';

export function ProgressModule() {
  const { tasks, taskHistory, profile, reading, impactLogs, addImpactLog, removeImpactLog, showToast } = useApp();

  // EPA Inhaled Dose & Berkeley Earth Cigarette Equivalence (60 min brisk walk @ 15 L/min)
  const unmaskedDoseUg = calcInhaledDoseUg(reading.pollutants.pm25, 15, 60, 0);
  const n95DoseUg = calcInhaledDoseUg(reading.pollutants.pm25, 15, 60, 0.95);
  const doseSavedUg = Math.max(0, Number((unmaskedDoseUg - n95DoseUg).toFixed(2)));
  const cigarettesAvoided = calcCigaretteEquivalence(doseSavedUg);

  const [actType, setActType] = useState<'transport' | 'household'>('transport');
  const [actCategory, setActCategory] = useState('metro_rail');
  const [actQty, setActQty] = useState(12);
  const [actLabel, setActLabel] = useState('');

  const todayStr = new Date().toISOString().slice(0, 10);
  const weekAgoMs = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const monthAgoMs = Date.now() - 30 * 24 * 60 * 60 * 1000;

  const dailyCo2 = impactLogs
    .filter((l) => l.date === todayStr)
    .reduce((acc, l) => acc + l.estimatedCo2SavedKg, 0);
  const weeklyCo2 = impactLogs
    .filter((l) => new Date(l.date).getTime() >= weekAgoMs)
    .reduce((acc, l) => acc + l.estimatedCo2SavedKg, 0);
  const monthlyCo2 = impactLogs
    .filter((l) => new Date(l.date).getTime() >= monthAgoMs)
    .reduce((acc, l) => acc + l.estimatedCo2SavedKg, 0);
  const totalCo2 = impactLogs.reduce((acc, l) => acc + l.estimatedCo2SavedKg, 0);

  const completedToday = tasks.filter((t) => t.completed).length;
  const streakDays = Math.max(
    completedToday > 0 ? 1 : 0,
    taskHistory.filter((d) => d.completedCount > 0).length
  );

  const handleLogActivity = (e: React.FormEvent) => {
    e.preventDefault();
    let savedKg = 0;
    let formula = '';
    let source = '';
    let assumptions = '';
    let unit = 'km';
    let label = actLabel.trim();

    if (actType === 'transport') {
      const calc = calculateTransportImpact(profile.lifestyle.primaryTransport, actCategory, actQty, 1, 1);
      savedKg = calc.avoidedCo2KgDaily;
      formula = calc.methodologyNotes;
      source = calc.sourceAttribution;
      assumptions = `Round-trip shift from ${calc.baselineMode} to ${calc.alternativeMode}.`;
      if (!label) label = `${calc.alternativeMode} (${actQty} km one-way)`;
    } else {
      unit = 'days';
      if (actCategory === 'induction_cooking') {
        savedKg = Number((actQty * 0.46).toFixed(2));
        formula = '0.46 kg CO2e saved/day replacing 2 LPG meals with electric induction';
        source = 'CEA India Grid Emission Factor (0.71 kg/kWh) & LPG IPCC factor';
        assumptions = 'Estimated energy equivalence; not directly metered.';
        if (!label) label = `Electric induction cooking (${actQty} days)`;
      } else {
        savedKg = Number((actQty * 1.1).toFixed(2));
        formula = '1.10 kg CO2e saved/day (~1.5 kWh AC/appliance optimization)';
        source = 'CEA India CO2 Baseline Database v20.0';
        assumptions = 'Assumes ~1.5 kWh daily electricity reduction.';
        if (!label) label = `Home electricity conservation (${actQty} days)`;
      }
    }

    const newLog: ImpactActivityLog = {
      id: `imp_${Date.now()}`,
      date: todayStr,
      type: actType,
      category: actCategory,
      label,
      quantity: actQty,
      unit,
      estimatedCo2SavedKg: savedKg,
      formulaUsed: formula,
      emissionFactorSource: source,
      assumptions,
    };
    addImpactLog(newLog);
    setActLabel('');
    showToast(`Logged ${savedKg} kg estimated CO2e saved`);
  };

  const handleDownloadCsv = () => {
    const headers = ['Date', 'Type', 'Activity', 'Quantity', 'Unit', 'Est_CO2e_Saved_kg', 'Formula', 'Source'];
    const rows = impactLogs.map((l) => [
      l.date,
      l.type,
      `"${l.label.replace(/"/g, '""')}"`,
      l.quantity,
      l.unit,
      l.estimatedCo2SavedKg,
      `"${l.formulaUsed.replace(/"/g, '""')}"`,
      `"${l.emissionFactorSource.replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `breathewise-impact-report-${todayStr}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded impact report CSV');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Personal Environmental Impact & Progress Tracker
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real logged sustainability actions for {profile.name} (transparent formulas & assumptions)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs shadow-sm">
              <Flame className="h-4 w-4" />
              <span>{streakDays}-Day Streak</span>
            </div>
            <button
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV Report
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-950 dark:text-emerald-200 flex items-start gap-2.5">
          <Heart className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            <strong>Methodology Transparency:</strong> Figures below represent <strong>estimated</strong> greenhouse gas reductions derived from documented ARAI, IPCC, and CEA emission factors — not directly metered tailpipe or grid measurements.
          </p>
        </div>
      </div>

      {/* Daily / Weekly / Monthly / Total Analytics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Today's Est. Savings", val: `${dailyCo2.toFixed(2)} kg` },
          { label: 'Weekly Est. Savings', val: `${weeklyCo2.toFixed(2)} kg` },
          { label: 'Monthly Est. Savings', val: `${monthlyCo2.toFixed(2)} kg` },
          { label: `Total Logged (${impactLogs.length} actions)`, val: `${totalCo2.toFixed(2)} kg` },
        ].map((card) => (
          <div key={card.label} className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800">
            <span className="text-[11px] font-semibold text-slate-500 block">{card.label}</span>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
              {card.val} <span className="text-xs font-normal text-slate-400">CO₂e</span>
            </div>
          </div>
        ))}
      </div>

      {/* EPA Inhaled Dose & Berkeley Earth Cigarette Equivalence */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            Personal Lung Exposure Model
          </span>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
            60-Min Outdoor Commute ({reading.locationName})
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">
            EPA formula: D = C × V_E × t × (1 − η) at PM2.5 {reading.pollutants.pm25} µg/m³.
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 block">Unmasked vs Well-Fitted N95</span>
          <div className="text-lg font-black text-slate-900 dark:text-white">
            {unmaskedDoseUg} µg → <span className="text-emerald-600">{n95DoseUg} µg</span>
          </div>
          <span className="text-[10px] text-slate-400">{doseSavedUg} µg PM2.5 blocked</span>
        </div>
        <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
          <span className="text-[11px] text-amber-800 dark:text-amber-300 block font-semibold">
            Berkeley Earth Cigarette Equivalence
          </span>
          <div className="text-lg font-black text-amber-700 dark:text-amber-300">
            ~{cigarettesAvoided} cigarettes avoided
          </div>
          <span className="text-[10px] text-amber-700/80 dark:text-amber-400/80">
            Based on 330 µg PM2.5 = 1 cigarette
          </span>
        </div>
      </div>

      {/* Log New Activity Form */}
      <form
        onSubmit={handleLogActivity}
        className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3"
      >
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Leaf className="h-4 w-4 text-emerald-600" /> Log Sustainable Transport or Household Action
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <select
            value={actType}
            onChange={(e) => {
              const val = e.target.value as 'transport' | 'household';
              setActType(val);
              setActCategory(val === 'transport' ? 'metro_rail' : 'induction_cooking');
            }}
            className="md:col-span-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="transport">Transport Shift</option>
            <option value="household">Household Energy</option>
          </select>

          <select
            value={actCategory}
            onChange={(e) => setActCategory(e.target.value)}
            className="md:col-span-3 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
          >
            {actType === 'transport' ? (
              <>
                <option value="metro_rail">Metro Rail / Electric Train</option>
                <option value="bus_cng_transit">Public CNG/EV Bus</option>
                <option value="carpool_3pax">Carpool (3 Passengers)</option>
                <option value="active_walk_cycle">Walking / Cycling</option>
              </>
            ) : (
              <>
                <option value="induction_cooking">Electric Induction Cooking</option>
                <option value="electricity_saving">AC / Appliance Energy Saving</option>
              </>
            )}
          </select>

          <input
            type="number"
            min={1}
            max={200}
            value={actQty}
            onChange={(e) => setActQty(Number(e.target.value))}
            className="md:col-span-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
            title={actType === 'transport' ? 'One-way km' : 'Days'}
          />

          <input
            type="text"
            value={actLabel}
            onChange={(e) => setActLabel(e.target.value)}
            placeholder="Optional description"
            className="md:col-span-3 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
          />

          <button
            type="submit"
            className="md:col-span-2 py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1"
          >
            <Plus className="h-4 w-4" /> Log Action
          </button>
        </div>
      </form>

      {/* Activity Ledger */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Logged Impact Ledger & Formula Audit
        </h3>
        <div className="space-y-2.5">
          {impactLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400">{log.date}</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{log.label}</span>
                </div>
                <div className="text-[10px] text-slate-500 flex items-center gap-1">
                  <Info className="h-3 w-3 shrink-0" />
                  <span>
                    Formula: {log.formulaUsed} | Source: {log.emissionFactorSource}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                  +{log.estimatedCo2SavedKg} kg CO₂e
                </span>
                <button
                  onClick={() => removeImpactLog(log.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600"
                  title="Delete entry"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
