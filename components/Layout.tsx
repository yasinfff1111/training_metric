
import React from 'react';
import { AppRoute } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentRoute, setRoute }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            className="text-2xl font-serif tracking-tight cursor-pointer hover:opacity-70 transition-opacity"
            onClick={() => setRoute(AppRoute.LANDING)}
          >
            METRIC
          </div>
          <div className="flex gap-8 text-sm font-medium text-gray-500 uppercase tracking-widest">
            {[
              { id: AppRoute.DISCOVER, label: 'Knowledge' },
              { id: AppRoute.STUDIO, label: 'Studio' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setRoute(item.id)}
                className={`hover:text-black transition-colors ${currentRoute === item.id ? 'text-black border-b-2 border-black -mb-[2px] pb-1' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200" />
          </div>
        </div>
      </nav>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="border-t border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <div className="font-serif text-xl">METRIC</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-gray-900 mb-2">Platform</span>
              <a href="#">Semantic Engine</a>
              <a href="#">Infrastructure</a>
              <a href="#">API</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-gray-900 mb-2">Corporate</span>
              <a href="#">PRD v3.0</a>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-gray-900 mb-2">Contact</span>
              <a href="#">Intelligence Team</a>
              <a href="#">Support</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-50 text-xs text-gray-400">
          © 2026 Metric Infrastructure. Built for the Intelligence Era.
        </div>
      </footer>
    </div>
  );
};
