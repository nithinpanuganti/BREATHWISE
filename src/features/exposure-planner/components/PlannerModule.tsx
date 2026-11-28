'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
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
  Plus,
  XCircle,
  Flame,
} from 'lucide-react';

export function PlannerModule() {
  const {
    tasks,
    toggleTask,
    markTaskMissed,
    addCustomTask,
    taskHistory,
    reading,
    profile,
    regenerateTasks,
    setActiveTab,
  } = useApp();

  const [filterSlot, setFilterSlot] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customSlot, setCustomSlot] = useState<'morning' | 'afternoon' | 'evening'>('morning');
  const [customAction, setCustomAction] = useState('');

  const filteredTasks = filterSlot === 'all' ? tasks : tasks.filter((t) => t.timeSlot === filterSlot);
  const completedCount = tasks.filter((t) => t.completed).length;
  const missedCount = tasks.filter((t) => t.missed).length;
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const activeStreakDays = Math.max(
    completedCount > 0 ? 1 : 0,
    taskHistory.filter((d) => d.completedCount > 0).length
  );

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customAction.trim()) return;
    addCustomTask(customTitle.trim(), customSlot, customAction.trim());
    setCustomTitle('');
    setCustomAction('');
    setShowCustomForm(false);
  };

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
                Calibrated for {profile.name} in {reading.locationName} (AQI {reading.aqi} • {reading.band.label})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              <Flame className="h-3.5 w-3.5" /> {activeStreakDays}-Day Active Streak
            </span>
            <button
              onClick={() => setShowCustomForm(!showCustomForm)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 transition"
            >
              <Plus className="h-3.5 w-3.5" /> Add Custom Task
            </button>
            <button
              onClick={regenerateTasks}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition"
            >
              <RotateCcw className="h-3.5 w-3.5 text-emerald-600" />
              Refresh Rules
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5" /> Ask AI
            </button>
          </div>
        </div>

        {/* Custom Task Modal/Inline Form */}
        {showCustomForm && (
          <form
            onSubmit={handleCreateCustom}
            className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 grid grid-cols-1 md:grid-cols-12 gap-3"
          >
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="Task title (e.g. Check school bus mask)"
              className="md:col-span-4 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs"
              required
            />
            <select
              value={customSlot}
              onChange={(e) => setCustomSlot(e.target.value as 'morning' | 'afternoon' | 'evening')}
              className="md:col-span-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs"
            >
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
            </select>
            <input
              type="text"
              value={customAction}
              onChange={(e) => setCustomAction(e.target.value)}
              placeholder="Action detail (e.g. Pack spare N95 in bag)"
              className="md:col-span-4 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs"
              required
            />
            <button
              type="submit"
              className="md:col-span-2 py-2 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
            >
              Save Task
            </button>
          </form>
        )}

        {/* Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-300">
              Daily Protection Progress ({completedCount} done • {missedCount} missed / {tasks.length} total)
            </span>
            <span className="text-emerald-600 dark:text-emerald-400">{progressPercent}%</span>
          </div>
          <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'All Time Slots', icon: CalendarClock },
          { id: 'morning', label: 'Morning (Smog Peak)', icon: Sun },
          { id: 'afternoon', label: 'Afternoon (Dispersion Window)', icon: Sunset },
          { id: 'evening', label: 'Evening / Night', icon: Moon },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = filterSlot === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setFilterSlot(tab.id as 'all' | 'morning' | 'afternoon' | 'evening')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold transition border ${
                active
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Task Cards */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`glass-panel p-5 rounded-3xl border transition-all ${
              task.completed
                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20'
                : task.missed
                ? 'border-slate-300 dark:border-slate-700 opacity-70'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold font-mono px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {task.timeLabel}
                  </span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                    {task.costTier}
                  </span>
                  {task.urgency && (
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                        task.urgency === 'Urgent'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                      }`}
                    >
                      {task.urgency}
                    </span>
                  )}
                  <span className="text-[11px] text-slate-400">{task.aqiContext}</span>
                </div>

                <h3
                  className={`text-base font-bold ${
                    task.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {task.activityTitle}
                </h3>

                <p className="text-xs text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                  {task.suggestedAction}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex items-start gap-1.5">
                    <Info className="h-3.5 w-3.5 text-sky-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Why:</strong> {task.reason}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Alternative:</strong> {task.alternative}
                    </span>
                  </div>
                </div>

                {task.exposureWarning && (
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-300 flex items-center gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>{task.exposureWarning}</span>
                  </div>
                )}
              </div>

              <div className="flex sm:flex-col gap-2 shrink-0">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
                    task.completed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {task.completed ? 'Completed' : 'Mark Done'}
                </button>
                <button
                  onClick={() => markTaskMissed(task.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-600 transition"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  {task.missed ? 'Missed' : 'Skip'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
