
import React from 'react';
import { AppRoute } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentRoute, setRoute }) => {
  const isStudio = currentRoute === AppRoute.STUDIO;

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-700 ${isStudio ? 'bg-[#0a0a0f] text-white' : 'bg-[#fdfdfc] text-[#1a1a1a]'}`}>
      {!isStudio && (
        <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
            <div 
              className="text-2xl font-serif tracking-tighter cursor-pointer flex items-center gap-3 group"
              onClick={() => setRoute(AppRoute.LANDING)}
            >
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              <span className="font-bold tracking-tight">METRIC</span>
            </div>
            
            <div className="flex gap-10 text-[11px] font-bold text-gray-400 uppercase tracking-[0.3em]">
              <button
                onClick={() => setRoute(AppRoute.LANDING)}
                className={`hover:text-black transition-colors ${currentRoute === AppRoute.LANDING ? 'text-black' : ''}`}
              >
                Vision
              </button>
              <button
                onClick={() => setRoute(AppRoute.STUDIO)}
                className="px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-all shadow-xl"
              >
                Enter Studio
              </button>
            </div>
          </div>
        </nav>
      )}
      
      <main className="flex-grow flex flex-col">
        {children}
      </main>

      {!isStudio && (
        <footer className="bg-white border-t border-gray-100 py-20 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 opacity-60 text-sm">
            <div className="space-y-6">
              <div className="font-serif text-2xl font-bold">METRIC</div>
              <p className="leading-relaxed text-gray-500">Video infrastructure for the intelligence era. Rebuilt from the semantic layer up.</p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-bold text-black uppercase tracking-widest text-[10px]">Infrastructure</span>
              <a href="#" className="hover:text-black transition-colors">Semantic Engine</a>
              <a href="#" className="hover:text-black transition-colors">Modular SDK</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-bold text-black uppercase tracking-widest text-[10px]">Platform</span>
              <a href="#" className="hover:text-black transition-colors">PRD v3.0</a>
              <a href="#" className="hover:text-black transition-colors">Creator Protocol</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-bold text-black uppercase tracking-widest text-[10px]">Governance</span>
              <a href="#" className="hover:text-black transition-colors">Truth Models</a>
              <a href="#" className="hover:text-black transition-colors">Privacy</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
