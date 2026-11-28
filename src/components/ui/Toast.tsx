'use client';

import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { CheckCircle2, X } from 'lucide-react';

export function Toast() {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-16 md:bottom-6 right-4 z-50 max-w-sm animate-bounce duration-300">
      <div className="flex items-center gap-3 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-4 py-3 rounded-xl shadow-xl text-xs font-medium border border-slate-700 dark:border-slate-300">
        <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
        <span className="flex-1">{toastMessage}</span>
      </div>
    </div>
  );
}
