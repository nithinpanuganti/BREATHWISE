'use client';

import React from 'react';
import { useApp } from '@/contexts/AppContext';
import {
  LayoutDashboard,
  CalendarClock,
  Sparkles,
  Home,
  Menu,
} from 'lucide-react';

export function MobileNav({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { activeTab, setActiveTab } = useApp();

  const tabs = [
    { id: 'dashboard', label: 'Air AQI', icon: LayoutDashboard },
    { id: 'planner', label: 'Routine', icon: CalendarClock },
    { id: 'assistant', label: 'AI Help', icon: Sparkles },
    { id: 'indoor', label: 'Indoor', icon: Home },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-around shadow-lg">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition ${
              isActive
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-lg ${isActive ? 'bg-emerald-50 dark:bg-emerald-950/60' : ''}`}>
              <Icon className="h-5 w-5" />
            </div>
            <span>{tab.label}</span>
          </button>
        );
      })}

      {/* Menu Drawer Toggle */}
      <button
        onClick={onOpenMenu}
        className="flex flex-col items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400"
      >
        <div className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
          <Menu className="h-5 w-5" />
        </div>
        <span>More</span>
      </button>
    </div>
  );
}
