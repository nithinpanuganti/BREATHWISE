'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { DashboardModule } from '@/components/modules/DashboardModule';
import { PlannerModule } from '@/components/modules/PlannerModule';
import { AssistantModule } from '@/components/modules/AssistantModule';
import { IndoorModule } from '@/components/modules/IndoorModule';
import { SustainableModule } from '@/components/modules/SustainableModule';
import { SimulatorModule } from '@/components/modules/SimulatorModule';
import { ProgressModule } from '@/components/modules/ProgressModule';
import { CommunityModule } from '@/components/modules/CommunityModule';
import { LearnModule } from '@/components/modules/LearnModule';
import { ProfileModule } from '@/components/modules/ProfileModule';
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
  X,
} from 'lucide-react';

export default function HomePage() {
  const { activeTab, setActiveTab } = useApp();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Air Intelligence', icon: LayoutDashboard },
    { id: 'planner', label: 'Daily Air Plan', icon: CalendarClock },
    { id: 'assistant', label: 'BreatheWise AI', icon: Sparkles },
    { id: 'indoor', label: 'Indoor Air Audit', icon: Home },
    { id: 'sustainable', label: 'Sustainable Choices', icon: Leaf },
    { id: 'simulator', label: 'Impact Simulator', icon: Calculator },
    { id: 'progress', label: 'Family Progress', icon: Award },
    { id: 'community', label: 'Community Hub', icon: Users },
    { id: 'learn', label: 'Learning Centre', icon: BookOpen },
    { id: 'profile', label: 'Family Profile', icon: UserCog },
  ];

  const renderModule = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardModule />;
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
    <div className="relative min-h-[calc(100vh-140px)]">
      {renderModule()}

      {/* Mobile Bottom Navigation */}
      <MobileNav onOpenMenu={() => setMobileDrawerOpen(true)} />

      {/* Mobile Drawer Modal for all modules */}
      {mobileDrawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-72 bg-white dark:bg-slate-900 h-full p-5 space-y-4 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  All Modules
                </span>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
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
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 text-center">
              BreatheWise v1.0 • PromptWars Edition
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
