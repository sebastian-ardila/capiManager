'use client';

import { useEffect } from 'react';
import { MainView } from '@/components/MainView';
import '@/lib/i18n';

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <MainView />
      </main>
    </div>
  );
}
