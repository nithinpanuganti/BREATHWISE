'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useApp } from '@/contexts/AppContext';
import { DashboardModule } from '@/features/air-intelligence/components/DashboardModule';
import { MobileNav } from '@/components/layout/MobileNav';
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
  Navigation,
  Bell,
  X,
} from 'lucide-react';

// Code-split secondary modules via next/dynamic for fast initial bundle loading
const ModuleLoader = () => (
  <div className="max-w-5xl mx-auto p-12 text-center text-xs font-semibold text-slate-400 animate-pulse">
    Loading BreatheWise module...
  </div>
);

const PlannerModule = dynamic(
  () => import('@/features/exposure-planner/components/PlannerModule').then((m) => m.PlannerModule),
  { loading: ModuleLoader }
);
const AssistantModule = dynamic(
  () => import('@/features/ai-assistant/components/AssistantModule').then((m) => m.AssistantModule),
  { loading: ModuleLoader }
);
const IndoorModule = dynamic(
  () => import('@/features/indoor-air/components/IndoorModule').then((m) => m.IndoorModule),
  { loading: ModuleLoader }
);
const RoutePlannerModule = dynamic(
  () => import('@/features/route-planner/components/RoutePlannerModule').then((m) => m.RoutePlannerModule),
  { loading: ModuleLoader }
);
const AlertsModule = dynamic(
  () => import('@/features/pollution-alerts/components/AlertsModule').then((m) => m.AlertsModule),
  { loading: ModuleLoader }
);
const SustainableModule = dynamic(
  () => import('@/features/impact-tracker/components/SustainableModule').then((m) => m.SustainableModule),
  { loading: ModuleLoader }
);
const SimulatorModule = dynamic(
  () => import('@/features/impact-tracker/components/SimulatorModule').then((m) => m.SimulatorModule),
  { loading: ModuleLoader }
);
const ProgressModule = dynamic(
  () => import('@/features/impact-tracker/components/ProgressModule').then((m) => m.ProgressModule),
  { loading: ModuleLoader }
);
const CommunityModule = dynamic(
  () => import('@/features/community/components/CommunityModule').then((m) => m.CommunityModule),
  { loading: ModuleLoader }
);
const LearnModule = dynamic(
  () => import('@/features/learning-centre/components/LearnModule').then((m) => m.LearnModule),
  { loading: ModuleLoader }
);
const ProfileModule = dynamic(
  () => import('@/features/family-profile/components/ProfileModule').then((m) => m.ProfileModule),
  { loading: ModuleLoader }
);

export default function HomePage() {
  const { activeTab, setActiveTab, t } = useApp();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'routes', label: t.nav.routes, icon: Navigation },
    { id: 'alerts', label: t.nav.alerts, icon: Bell },
    { id: 'planner', label: t.nav.planner, icon: CalendarClock },
    { id: 'assistant', label: t.nav.assistant, icon: Sparkles },
    { id: 'indoor', label: t.nav.indoor, icon: Home },
    { id: 'sustainable', label: t.nav.sustainable, icon: Leaf },
    { id: 'simulator', label: t.nav.simulator, icon: Calculator },
    { id: 'progress', label: t.nav.progress, icon: Award },
    { id: 'community', label: t.nav.community, icon: Users },
    { id: 'learn', label: t.nav.learn, icon: BookOpen },
    { id: 'profile', label: t.nav.profile, icon: UserCog },
  ];

  const renderModule = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardModule />;
      case 'routes':
        return <RoutePlannerModule />;
      case 'alerts':
        return <AlertsModule />;
      case 'planner':
        return <PlannerModule />;
      case 'assistant':
        return <AssistantModule />;
      case 'indoor':
        return <IndoorModule />;
      case 'sustainable':
        return <SustainableModule />;
      case 'simulator':
        return <SimulatorModule />;
      case 'progress':
        return <ProgressModule />;
      case 'community':
        return <CommunityModule />;
      case 'learn':
        return <LearnModule />;
      case 'profile':
        return <ProfileModule />;
      default:
        return <DashboardModule />;
    }
  };

  return (
    <main id="main-content" className="relative min-h-[calc(100vh-140px)]" aria-live="polite">
      {renderModule()}

      <MobileNav onOpenMenu={() => setMobileDrawerOpen(true)} />

      {mobileDrawerOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className="w-72 bg-white dark:bg-slate-900 h-full p-5 space-y-4 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  All Modules
                </span>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close Navigation Menu"
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-1 mt-4">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileDrawerOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                        isActive
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400">
              BreatheWise — Clean-Air Intelligence
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
