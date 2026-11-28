'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { SustainableChoiceItem } from '@/types';
import {
  Leaf,
  Car,
  Home,
  ShoppingBag,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  TrendingDown,
  Sparkles,
} from 'lucide-react';

export function SustainableModule() {
  const { reading, profile, setActiveTab } = useApp();
  const [selectedCat, setSelectedCat] = useState<'all' | 'transport' | 'household' | 'habits'>('all');

  const choices: SustainableChoiceItem[] = [
    {
      id: 's_metro',
      category: 'transport',
      currentActivity: 'Solo driving a petrol car on highway daily (26 km round trip)',
      suggestedAlternative: 'Switch to Metro Rail with feeder e-rickshaw for 3 days a week',
      practicalAdvantages: 'Bypasses traffic jams, saves ~₹2,800/month in petrol, productive reading time in transit.',
      tradeOffOrExposureNotice: 'Metro cabins have filtered air conditioning, reducing roadside PM2.5 inhalation compared to highway vehicle jams.',
      estimatedCost: 'Low (saves money)',
      environmentalBenefit: 'Avoids ~6.8 kg CO2e per day (~136 kg CO2e monthly).',
      convenienceLevel: 'High',
      weeklyAvoidedCo2Kg: 20.4,
      suitabilityScore: 95,
    },
    {
      id: 's_carpool',
      category: 'transport',
      currentActivity: 'Colleagues driving separate private vehicles to the same business district',
      suggestedAlternative: 'Form a 3-person workplace carpool rotating driving duties weekly',
      practicalAdvantages: 'Cuts fuel and parking costs by 66%; reduces urban road congestion.',
      tradeOffOrExposureNotice: 'Keep vehicle AC on Recirculation mode to prevent pulling tailpipe exhaust from vehicles ahead.',
      estimatedCost: 'Free (Saves money)',
      environmentalBenefit: 'Removes 2 passenger vehicles from peak rush hour congestion.',
      convenienceLevel: 'Medium',
      weeklyAvoidedCo2Kg: 18.2,
      suitabilityScore: 90,
    },
    {
      id: 's_induction',
      category: 'household',
      currentActivity: 'Cooking entirely with unvented gas burners or occasional biomass',
      suggestedAlternative: 'Use a portable induction cooktop for boiling water, tea, and stews',
      practicalAdvantages: 'Heats twice as fast as LPG; emits zero nitrogen dioxide (NO2) or carbon monoxide into the kitchen.',
      tradeOffOrExposureNotice: 'Significantly improves indoor air quality, protecting children from childhood asthma triggers.',
      estimatedCost: 'Moderate (One-time ₹1,800-₹2,500 investment)',
      environmentalBenefit: 'Cuts domestic fossil gas consumption by ~40%.',
      convenienceLevel: 'High',
      weeklyAvoidedCo2Kg: 4.5,
      suitabilityScore: 88,
    },
    {
      id: 's_errands',
      category: 'habits',
      currentActivity: 'Taking 3-4 short single-purpose vehicle trips across the weekend',
      suggestedAlternative: 'Consolidate multiple errands into a single circular trip or walk to local neighborhood stores during clean hours',
      practicalAdvantages: 'Saves 45 minutes of driving and parking hassles; reduces cold-start engine inefficiency.',
      tradeOffOrExposureNotice: 'Conduct walking errands only during afternoon hours (1:30-3:30 PM) when winter smog is lowest.',
      estimatedCost: 'Free',
      environmentalBenefit: 'Avoids vehicle cold-start emissions, which emit 3x higher VOCs in the first 2 kilometers.',
      convenienceLevel: 'High',
      weeklyAvoidedCo2Kg: 3.2,
      suitabilityScore: 92,
    },
    {
      id: 's_incense',
      category: 'household',
      currentActivity: 'Burning 4-6 chemical incense sticks (agarbatti) in closed living room daily',
      suggestedAlternative: 'Switch to non-combustible essential oil reed diffusers or flameless LED diya lights',
      practicalAdvantages: 'Eliminates carcinogenic polycyclic aromatic hydrocarbons (PAHs) and respirable soot in home.',
      tradeOffOrExposureNotice: 'Burning 1 incense stick emits fine particulate matter comparable to 1-2 cigarettes.',
      estimatedCost: 'Low',
      environmentalBenefit: 'Eliminates household indoor carbon emissions and volatile organic emissions.',
      convenienceLevel: 'High',
      weeklyAvoidedCo2Kg: 0.8,
      suitabilityScore: 96,
    },
    {
      id: 's_idling',
      category: 'transport',
      currentActivity: 'Leaving engine idling with AC on while waiting at school pickup or traffic signals > 30s',
      suggestedAlternative: 'Turn off ignition whenever stationary for over 20 seconds',
      practicalAdvantages: 'Saves ~0.8-1.2 liters of fuel per hour of idling; lowers engine wear.',
      tradeOffOrExposureNotice: 'Prevents toxic tailpipe exhaust from concentrating directly at children’s breathing height at school gates.',
      estimatedCost: 'Free',
      environmentalBenefit: 'Avoids ~2.3 kg CO2 per hour of unnecessary vehicle idling.',
      convenienceLevel: 'High',
      weeklyAvoidedCo2Kg: 2.5,
      suitabilityScore: 98,
    },
  ];

  const filtered = selectedCat === 'all' ? choices : choices.filter((c) => c.category === selectedCat);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Smart Sustainable Lifestyle Recommendations
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Low-emission alternatives analyzed with personal exposure trade-off awareness
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('simulator')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-sm self-start sm:self-auto"
          >
            <TrendingDown className="h-4 w-4" /> Open Impact Calculator
          </button>
        </div>

        {/* Exposure Trade-off Guidance */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
          <strong className="block font-bold text-emerald-800 dark:text-emerald-300">
            Smart Balancing Principle:
          </strong>
          <p className="leading-relaxed">
            Sustainability recommendations must not blindly endanger personal lung health during high-smog periods. For instance, cycling along arterial roads eliminates vehicle emissions, but heavily increases pulmonary soot intake if ambient AQI is Very Poor. We provide balanced, exposure-aware alternatives.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedCat('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            selectedCat === 'all'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          All Recommendations ({choices.length})
        </button>
        <button
          onClick={() => setSelectedCat('transport')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            selectedCat === 'transport'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <Car className="h-3.5 w-3.5 text-blue-500" /> Transportation
        </button>
        <button
          onClick={() => setSelectedCat('household')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            selectedCat === 'household'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <Home className="h-3.5 w-3.5 text-emerald-500" /> Household
        </button>
        <button
          onClick={() => setSelectedCat('habits')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            selectedCat === 'habits'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5 text-purple-500" /> Daily Habits
        </button>
      </div>

      {/* Cards List */}
      <div className="space-y-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 hover:border-emerald-500/50 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {item.category}
                </span>
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {item.suitabilityScore}% Match for {profile.name}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Cost: <strong>{item.estimatedCost}</strong></span>
                <span>•</span>
                <span>Convenience: <strong>{item.convenienceLevel}</strong></span>
              </div>
            </div>

            {/* Current vs Alternative */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Current Activity:
                </span>
                <span className="text-slate-700 dark:text-slate-200 font-medium">
                  {item.currentActivity}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/60">
                <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                  Suggested Cleaner Alternative:
                </span>
                <span className="text-emerald-950 dark:text-emerald-100 font-bold">
                  {item.suggestedAlternative}
                </span>
              </div>
            </div>

            {/* Exposure Trade-off Alert */}
            <div className="p-3 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
              <span><strong>Exposure & Health Trade-off:</strong> {item.tradeOffOrExposureNotice}</span>
            </div>

            {/* Bottom details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-slate-600 dark:text-slate-400">
                <strong>Practical Advantage:</strong> {item.practicalAdvantages}
              </span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold shrink-0">
                ✓ {item.environmentalBenefit}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
