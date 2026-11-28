'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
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
  ChevronLeft,
  ChevronRight,
  Bell,
  Navigation,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  badge?: string;
  icon: React.ElementType;
}

export function Sidebar() {
  const { activeTab, setActiveTab, t, alerts } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  const unreadAlerts = alerts.filter((a) => !a.read).length;

  const groups: { title: string; items: NavItem[] }[] = [
    {
      title: t.groups.intelligence,
      items: [
        { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
        { id: 'routes', label: t.nav.routes, badge: 'New', icon: Navigation },
        {
          id: 'alerts',
          label: t.nav.alerts,
          badge: unreadAlerts > 0 ? String(unreadAlerts) : undefined,
          icon: Bell,
        },
      ],
    },
    {
      title: t.groups.protection,
      items: [
        { id: 'planner', label: t.nav.planner, badge: 'Smart', icon: CalendarClock },
        { id: 'assistant', label: t.nav.assistant, badge: 'GenAI', icon: Sparkles },
        { id: 'indoor', label: t.nav.indoor, icon: Home },
      ],
    },
    {
      title: t.groups.action,
      items: [
        { id: 'sustainable', label: t.nav.sustainable, icon: Leaf },
        { id: 'simulator', label: t.nav.simulator, icon: Calculator },
        { id: 'progress', label: t.nav.progress, icon: Award },
        { id: 'community', label: t.nav.community, icon: Users },
      ],
    },
    {
      title: t.groups.settings,
      items: [
        { id: 'learn', label: t.nav.learn, icon: BookOpen },
        { id: 'profile', label: t.nav.profile, icon: UserCog },
      ],
    },
  ];

  return (
    <aside
      aria-label="Primary Sidebar Navigation"
      className={`hidden md:flex flex-col shrink-0 h-[calc(100vh-65px)] sticky top-[65px] bg-white/75 dark:bg-slate-900/75 backdrop-blur-md border-r border-slate-200/80 dark:border-slate-800/80 p-3 transition-all duration-300 overflow-y-auto ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 dark:border-slate-800">
        {!collapsed && (
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
            BreatheWise
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          className={`p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition ${
            collapsed ? 'mx-auto' : ''
          }`}
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      <nav className="space-y-4 flex-1">
        {groups.map((grp) => (
          <div key={grp.title} className="space-y-1">
            {!collapsed && (
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {grp.title}
              </div>
            )}
            {grp.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center rounded-2xl transition-all group min-h-[40px] ${
                    collapsed ? 'justify-center p-2.5' : 'justify-between px-3.5 py-2 text-xs font-semibold'
                  } ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 ${
                        isActive
                          ? 'text-white dark:text-slate-900'
                          : 'text-slate-400 dark:text-slate-500 group-hover:text-emerald-600'
                      }`}
                    />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>

                  {!collapsed && item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded-md font-extrabold uppercase ${
                        isActive
                          ? 'bg-white/20 dark:bg-slate-900/20 text-white dark:text-slate-900'
                          : item.id === 'alerts'
                          ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                          : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
