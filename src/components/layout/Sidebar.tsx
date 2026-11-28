'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  CalendarClock,
  Sparkles,
  Home,
  Leaf,
  Calculator,
  Award,
  Users,
  BookOpen,
  UserCog,
  ShieldCheck,
  AlertTriangle,
  Info,
  ChevronLeft,
  ChevronRight,
  Bell,
  Settings,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  badge?: string;
  icon: React.ElementType;
}

export function Sidebar() {
  const { activeTab, setActiveTab, profile, reading } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Air Intelligence', icon: LayoutDashboard },
    { id: 'planner', label: 'Daily Air Plan', icon: CalendarClock, badge: 'Smart' },
    { id: 'assistant', label: 'BreatheWise AI', icon: Sparkles, badge: 'GenAI' },
    { id: 'indoor', label: 'Indoor Air Audit', icon: Home },
    { id: 'sustainable', label: 'Sustainable Choices', icon: Leaf },
    { id: 'simulator', label: 'Impact Simulator', icon: Calculator },
    { id: 'progress', label: 'Family Progress', icon: Award },
    { id: 'community', label: 'Community Hub', icon: Users, badge: 'Active' },
    { id: 'learn', label: 'Learning Centre', icon: BookOpen },
    { id: 'profile', label: 'Family Profile', icon: UserCog },
  ];

  const hasHighRisk = reading.aqi > 200;
  const hasVulnerable = profile.composition.hasVulnerableMembers || profile.composition.elderly > 0 || profile.composition.children > 0;

  return (
    <aside
      className={`hidden md:flex flex-col shrink-0 h-[calc(100vh-65px)] sticky top-[65px] bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-r border-slate-200/80 dark:border-slate-800/80 p-3 transition-all duration-300 overflow-y-auto ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Collapse Toggle */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 dark:border-slate-800">
        {!collapsed && (
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
            Navigation
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition ${
            collapsed ? 'mx-auto' : ''
          }`}
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation List */}
      <nav className="space-y-1.5 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center rounded-2xl transition-all group ${
                collapsed ? 'justify-center p-3' : 'justify-between px-3.5 py-2.5 text-xs font-semibold'
              } ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive
                      ? 'text-white dark:text-slate-900'
                      : 'text-slate-400 dark:text-slate-500 group-hover:text-emerald-600'
                  }`}
                />
                {!collapsed && <span>{item.label}</span>}
              </div>

              {!collapsed && item.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-md font-extrabold uppercase ${
                    isActive
                      ? 'bg-white/20 dark:bg-slate-900/20 text-white dark:text-slate-900'
                      : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Family Protection Status Box (Expanded) or Status Orb (Collapsed) */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
        {!collapsed ? (
          <div
            className={`p-3.5 rounded-2xl border text-xs ${
              hasHighRisk && hasVulnerable
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200'
                : hasHighRisk
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-200'
            }`}
          >
            <div className="flex items-center gap-2 font-bold mb-1">
              {hasHighRisk && hasVulnerable ? (
                <AlertTriangle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
              <span className="truncate">Family: {profile.name.split(' ')[0]}</span>
            </div>

            <p className="text-[11px] leading-relaxed opacity-90 line-clamp-2">
              {hasHighRisk && hasVulnerable
                ? `High Smog Alert: Keep sensitive members indoors.`
                : hasHighRisk
                ? 'Poor ambient air: Restrict prolonged outdoor cardio.'
                : 'Safe baseline: Normal outdoor routines permitted.'}
            </p>

            <button
              onClick={() => setActiveTab('planner')}
              className="mt-2.5 w-full py-1.5 px-2 bg-white dark:bg-slate-800 rounded-xl font-semibold text-[11px] shadow-sm text-center block text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              Open Routine →
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => setActiveTab('planner')}
              className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 transition"
              title="Open Daily Routine"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </button>
          </div>
        )}

        {/* Disclaimer */}
        {!collapsed && (
          <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2.5 text-center px-2 flex items-center justify-center gap-1">
            <Info className="h-3 w-3 shrink-0" />
            CPCB / WHO Air Standards
          </p>
        )}
      </div>
    </aside>
  );
}
