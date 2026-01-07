
import React from 'react';
import { AppRoute } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentRoute, setRoute }) => {
  // Studio has its own integrated navigation for performance and immersion
  if (currentRoute === AppRoute.STUDIO) {
    return <div className="h-screen w-screen overflow-hidden bg-[#0a0a0f]">{children}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfdfc] text-[#1a1a1a]">
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div 
            className="text-2xl font-serif tracking-tighter cursor-pointer flex items-center gap-3 group"
            onClick={() => setRoute(AppRoute.LANDING)}
          >
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <span className="font-bold">METRIC</span>
          </div>
          
          <div className="flex gap-10 text-[11px] font-bold text-gray-400 uppercase tracking-[0.3em]">
            <button
              onClick={() => setRoute(AppRoute.LANDING)}
              className={`hover:text-black transition-colors ${currentRoute === AppRoute.LANDING ? 'text-black' : ''}`}
            >
              The Vision
            </button>
            <button
              onClick={() => setRoute(AppRoute.STUDIO)}
              className="hover:text-black transition-colors px-6 py-2 border border-black/10 rounded-full hover:bg-black hover:text-white"
            >
              Enter Studio
            </button>
          </div>
        </div>
      </nav>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-white border-t border-gray-100 py-20 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 opacity-60">
          <div className="space-y-6">
            <div className="font-serif text-2xl font-bold">METRIC</div>
            <p className="text-sm leading-relaxed max-w-xs">The platform layer for intelligent media infrastructure.</p>
          </div>
          <div className="flex flex-col gap-4 text-sm">
            <span className="font-bold text-black uppercase tracking-widest text-[10px]">Infrastructure</span>
            <a href="#" className="hover:text-black">Semantic Engine</a>
            <a href="#" className="hover:text-black">Node Distribution</a>
            <a href="#" className="hover:text-black">Knowledge Graph</a>
          </div>
          <div className="flex flex-col gap-4 text-sm">
            <span className="font-bold text-black uppercase tracking-widest text-[10px]">Platform</span>
            <a href="#" className="hover:text-black">Creator Rights</a>
            <a href="#" className="hover:text-black">Enterprise API</a>
            <a href="#" className="hover:text-black">PRD v3.0</a>
          </div>
          <div className="flex flex-col gap-4 text-sm">
            <span className="font-bold text-black uppercase tracking-widest text-[10px]">Protocol</span>
            <a href="#" className="hover:text-black">Governance</a>
            <a href="#" className="hover:text-black">Security</a>
            <a href="#" className="hover:text-black">Trust Model</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
