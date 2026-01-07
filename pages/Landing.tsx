
import React from 'react';
import { AppRoute } from '../types';

export const Landing: React.FC<{ setRoute: (r: AppRoute) => void }> = ({ setRoute }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-32">
      {/* Hero */}
      <section className="max-w-4xl space-y-8">
        <h1 className="text-6xl md:text-8xl leading-none font-serif tracking-tight">
          Video is no longer static. It is <span className="italic">intelligent.</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 font-light leading-relaxed">
          Metric transforms video into a living, upgradeable knowledge system. 
          Move beyond attention-seeking feeds into a protocol for clarity and permanence.
        </p>
        <div className="pt-8">
          <button 
            onClick={() => setRoute(AppRoute.DISCOVER)}
            className="px-8 py-4 bg-black text-white text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition-all"
          >
            Explore the Platform
          </button>
        </div>
      </section>

      {/* Philosophy Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-24 py-12 border-t border-gray-100">
        <div className="space-y-4">
          <h2 className="text-3xl font-serif">Understanding over Engagement</h2>
          <p className="text-gray-500 leading-relaxed">
            Legacy platforms optimize for watch time. Metric optimizes for Time-to-Insight. 
            Our semantic engine indexes every concept at the timestamp level, allowing for sub-2s jumps to meaning.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-serif">Creator Governance</h2>
          <p className="text-gray-500 leading-relaxed">
            Video shouldn't decay. Metric allows creators to update segments of long-form assets 
            without re-uploading, maintaining a persistent knowledge graph of their work.
          </p>
        </div>
      </section>

      {/* Visual Teaser */}
      <section className="relative aspect-[21/9] bg-gray-100 overflow-hidden group">
        <img 
          src="https://picsum.photos/seed/platform/1600/685" 
          className="w-full h-full object-cover opacity-80 grayscale group-hover:grayscale-0 transition-all duration-1000"
          alt="Metric Interface Teaser"
        />
        <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
          <div className="text-white text-center space-y-2">
            <div className="text-[10px] uppercase tracking-[0.3em] font-medium">The Operating System for Media</div>
            <div className="text-4xl font-serif italic">Metric OS v3.0</div>
          </div>
        </div>
      </section>
    </div>
  );
};
