'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  CalendarClock,
  Sun,
  Sunset,
  Moon,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Info,
  ShieldCheck,
  ChevronRight,
  Filter,
} from 'lucide-react';

export function PlannerModule() {
  const { tasks, toggleTask, reading, profile, regenerateTasks, setActiveTab } = useApp();
  const [filterSlot, setFilterSlot] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');

  const filteredTasks = filterSlot === 'all' ? tasks : tasks.filter((t) => t.timeSlot === filterSlot);

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              <CalendarClock className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Personalized Daily Clean-Air Routine
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Calibrated for {profile.name} living in {reading.locationName} (AQI {reading.aqi}, {reading.band.label})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={regenerateTasks}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition"
            >
              <RotateCcw className="h-3.5 w-3.5 text-emerald-600" />
              Recalculate Routine
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Ask AI to Customize
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="pt-2">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Daily Clean-Air Completion: {completedCount} of {tasks.length} actions ({progressPercent}%)
            </span>
            <span className="text-slate-500 text-[11px]">
              {progressPercent === 100 ? 'All protections implemented!' : 'Stay disciplined during smog peak hours'}
            </span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Core Principle Alert */}
        <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
          <Info className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Exposure-First Rule:</strong> We do NOT automatically recommend outdoor jogging or cycling merely because they are zero-emission activities. During poor ambient air quality (AQI &gt; 200), deep lung exposure to ambient toxic particulates poses acute pulmonary hazards. Your health safety comes first.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setFilterSlot('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
            filterSlot === 'all'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          All Day ({tasks.length})
        </button>
        <button
          onClick={() => setFilterSlot('morning')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            filterSlot === 'morning'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <Sun className="h-3.5 w-3.5 text-amber-500" /> Morning ({tasks.filter((t) => t.timeSlot === 'morning').length})
        </button>
        <button
          onClick={() => setFilterSlot('afternoon')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            filterSlot === 'afternoon'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <Sunset className="h-3.5 w-3.5 text-orange-500" /> Afternoon ({tasks.filter((t) => t.timeSlot === 'afternoon').length})
        </button>
        <button
          onClick={() => setFilterSlot('evening')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            filterSlot === 'evening'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <Moon className="h-3.5 w-3.5 text-blue-500" /> Evening ({tasks.filter((t) => t.timeSlot === 'evening').length})
        </button>
      </div>

      {/* Task Cards List */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`glass-panel p-5 sm:p-6 rounded-3xl border transition-all ${
              task.completed
                ? 'opacity-70 border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/10'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              {/* Left Column: Checkbox + Action */}
              <div className="flex items-start gap-3.5 flex-1">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`mt-1 h-6 w-6 rounded-lg border flex items-center justify-center shrink-0 transition ${
                    task.completed
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 dark:border-slate-600 hover:border-emerald-500'
                  }`}
                  aria-label="Toggle completed"
                >
                  {task.completed && <CheckCircle2 className="h-4 w-4" />}
                </button>

                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                      {task.timeLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">
                      Category: {task.category.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      Cost: {task.costTier}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold text-slate-900 dark:text-white ${task.completed ? 'line-through text-slate-500' : ''}`}>
                    {task.activityTitle}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {task.suggestedAction}
                  </p>

                  {/* Exposure Warning Box if applicable */}
                  {task.exposureWarning && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
                      <span><strong>Smog Exposure Warning:</strong> {task.exposureWarning}</span>
                    </div>
                  )}

                  {/* Supporting Context & Reason */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1 text-slate-600 dark:text-slate-400">
                    <div>
                      <strong className="text-slate-900 dark:text-white block font-semibold mb-0.5">
                        Scientific Reason:
                      </strong>
                      <p>{task.reason}</p>
                    </div>

                    <div>
                      <strong className="text-slate-900 dark:text-white block font-semibold mb-0.5">
                        Supporting Air Context:
                      </strong>
                      <p>{task.aqiContext}</p>
                    </div>
                  </div>

                  {/* Alternative & Benefit */}
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500">
                      <strong>Alternative:</strong> {task.alternative}
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                      ✓ {task.practicalBenefit}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
