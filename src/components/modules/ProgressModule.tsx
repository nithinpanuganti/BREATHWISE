'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  Award,
  Flame,
  CheckCircle2,
  Users,
  TrendingUp,
  Sparkles,
  TreePine,
  ShieldCheck,
  Heart,
} from 'lucide-react';

export function ProgressModule() {
  const { tasks, profile } = useApp();

  const completedCount = tasks.filter((t) => t.completed).length;
  const streakDays = 6;
  const estimatedAvoidedCo2Kg = 42.5;

  const familyRoles = [
    {
      role: 'Parents / Working Adults',
      name: `${profile.composition.adults} Adults`,
      assignedDuty: 'Turn off car engine during idling > 20s, activate AC recirculation in traffic, run kitchen exhaust during cooking.',
      completedStatus: true,
    },
    {
      role: 'Children & School Commuters',
      name: profile.composition.children > 0 ? `${profile.composition.children} Children` : 'Kids / Youth',
      assignedDuty: 'Keep snug N95 mask in school backpack; shift physical recess indoors during Very Poor AQI alerts.',
      completedStatus: profile.composition.children > 0 ? true : false,
    },
    {
      role: 'Seniors & Sensitive Members',
      name: profile.composition.elderly > 0 ? `${profile.composition.elderly} Senior Members` : 'Vulnerable Members',
      assignedDuty: 'Conduct morning walks indoors in a clean room; maintain prescribed inhalers at bedside table.',
      completedStatus: true,
    },
    {
      role: 'Household Clean-Air Champion',
      name: 'Entire Family',
      assignedDuty: 'Execute the 2:00 PM afternoon 15-minute cross-ventilation flush and conduct evening damp mopping.',
      completedStatus: completedCount >= 2,
    },
  ];

  const milestones = [
    { title: 'Sanctuary Builder', desc: 'Completed 10 room indoor air checks', unlocked: true },
    { title: 'Zero Idling Pioneer', desc: 'Cut engine idling for 5 consecutive days', unlocked: true },
    { title: 'Clean Commuter', desc: 'Avoided 25 kg CO2e through carpooling / Metro', unlocked: true },
    { title: 'Smog Sentinel', desc: 'Protected vulnerable family members during severe inversion peak', unlocked: true },
  ];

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
                Family Clean-Air Progress Tracker
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Encouraging, inclusive milestone tracking for {profile.name}
              </p>
            </div>
          </div>

          {/* Clean Streak Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs shadow-md self-start sm:self-auto">
            <Flame className="h-4 w-4 fill-white" />
            <span>{streakDays}-Day Clean Action Streak!</span>
          </div>
        </div>

        {/* Non-judgmental philosophy message */}
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-950 dark:text-emerald-200 flex items-start gap-2.5">
          <Heart className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Positive, Inclusive Guidance:</strong> BreatheWise celebrates every small practical choice — from simply closing doors during cooking to taking the Metro. We prioritize zero-cost and budget-friendly actions so every household can protect their lungs without financial guilt.
          </p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            Actions Completed Today
          </span>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {completedCount} <span className="text-sm font-normal text-slate-400">/ {tasks.length}</span>
          </div>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
            {tasks.length > 0 && Math.round((completedCount / tasks.length) * 100)}% of daily protections active
          </span>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            Cumulative CO2e Avoided
          </span>
          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
            {estimatedAvoidedCo2Kg} <span className="text-sm font-normal text-slate-500">kg</span>
          </div>
          <span className="text-[11px] text-slate-400">
            Across transport and household habits
          </span>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            Vulnerability Safeguard Score
          </span>
          <div className="text-3xl font-black text-teal-600 dark:text-teal-400">
            94%
          </div>
          <span className="text-[11px] text-slate-400">
            Exposure minimized during peak morning smog
          </span>
        </div>
      </div>

      {/* Family Member Roles & Shared Accountability */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Users className="h-5 w-5 text-emerald-600" />
          Family Role Participation
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Tailored daily clean-air responsibilities for each member of {profile.name}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {familyRoles.map((fam, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    {fam.role}
                  </span>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                    {fam.name}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                    fam.completedStatus
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                  }`}
                >
                  <CheckCircle2 className="h-3 w-3" /> {fam.completedStatus ? 'Active' : 'Pending'}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {fam.assignedDuty}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Unlocked Achievement Badges */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" />
          Clean-Air Milestones & Badges
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-200 dark:border-emerald-800/60 space-y-1.5"
            >
              <div className="h-8 w-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xs font-black shadow-sm">
                ✓
              </div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                {m.title}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
