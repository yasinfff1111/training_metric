
import React from 'react';
import { AppRoute } from '../types';

export const Landing: React.FC<{ setRoute: (r: AppRoute) => void }> = ({ setRoute }) => {
  return (
    <div className="max-w-7xl mx-auto px-8 py-32 space-y-48">
      {/* Hero Section */}
      <section className="max-w-5xl space-y-12">
        <div className="inline-flex items-center gap-4 border border-black/5 rounded-full pl-2 pr-6 py-2 text-[10px] uppercase tracking-widest font-bold">
          <span className="bg-indigo-500 text-white px-3 py-1 rounded-full">New</span>
          Metric Media Infrastructure v3.0 Is Now Canonical
        </div>
        
        <h1 className="text-8xl md:text-[10rem] leading-[0.85] font-serif tracking-tighter">
          Video as a <span className="italic font-light text-gray-400">living</span> system.
        </h1>
        
        <p className="text-2xl md:text-4xl text-gray-500 font-light leading-snug max-w-3xl">
          Move beyond attention loops. Build updateable, semantic, and intelligent video assets for the era of understanding.
        </p>

        <div className="pt-8 flex gap-6">
          <button 
            onClick={() => setRoute(AppRoute.STUDIO)}
            className="px-12 py-6 bg-black text-white text-xs uppercase tracking-[0.4em] font-bold hover:bg-gray-800 transition-all shadow-2xl hover:-translate-y-1"
          >
            Open Your Studio
          </button>
          <button className="px-12 py-6 border border-black/10 text-xs uppercase tracking-[0.4em] font-bold hover:bg-black hover:text-white transition-all">
            Read PRD 3.0
          </button>
        </div>
      </section>

      {/* Philosophy Split */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-24 py-24 border-t border-gray-100">
        <div className="space-y-6">
          <div className="text-[10px] font-mono text-indigo-500 uppercase tracking-widest">Principles // 01</div>
          <h2 className="text-5xl font-serif italic">Understanding over Engagement</h2>
          <p className="text-xl text-gray-500 leading-relaxed font-light">
            We don't optimize for watch time. We optimize for Time-to-Insight. Metric uses AI to parse every frame into a searchable knowledge node.
          </p>
        </div>
        <div className="space-y-6">
          <div className="text-[10px] font-mono text-indigo-500 uppercase tracking-widest">Principles // 02</div>
          <h2 className="text-5xl font-serif italic">Longevity over Virality</h2>
          <p className="text-xl text-gray-500 leading-relaxed font-light">
            Video shouldn't decay. Our infrastructure allows creators to update segments post-distribution, maintaining a persistent knowledge graph.
          </p>
        </div>
      </section>

      {/* Visual Quote */}
      <section className="py-32 bg-black -mx-8 px-8 flex flex-col items-center justify-center text-center space-y-12">
        <h3 className="text-4xl md:text-7xl font-serif text-white max-w-4xl italic leading-tight">
          "The goal isn't to watch more. <br/> It's to understand faster."
        </h3>
        <div className="h-px w-24 bg-white/20"></div>
        <div className="text-xs uppercase tracking-[0.5em] text-white/40 font-bold">Metric Architectural Core</div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-16 py-24 border-t border-gray-100">
        {[
          { title: "Neural Indexing", desc: "Every second indexed via multimodal embedding models for precise semantic recall." },
          { title: "Modular Revision", desc: "Swap video segments without re-uploading. Keep your audience's context intact." },
          { title: "Intelligence Copilot", desc: "A built-in AI assistant that queries the video's underlying graph, not just subtitles." }
        ].map((item, i) => (
          <div key={i} className="space-y-6 group cursor-default">
            <div className="text-3xl font-serif font-bold group-hover:italic transition-all">{item.title}</div>
            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};
