import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Toast } from '@/components/common/Toast';

export const metadata: Metadata = {
  title: 'BreatheWise — Your Family\'s Intelligent Clean-Air Companion',
  description: 'GenAI-powered family & community air pollution intelligence platform navigating winter smog with personalized routines, indoor audits, and sustainable choices.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-emerald-500 selection:text-white">
        <AppProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <div className="flex-1 flex">
              <Sidebar />
              <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                {children}
              </main>
            </div>
            <Toast />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
