
import React, { useState, useEffect } from 'react';
import { VideoAsset, Concept } from '../types';
import { SemanticTimeline } from '../components/Player/SemanticTimeline';
import { AICopilot } from '../components/Player/AICopilot';

interface WatchProps {
  video: VideoAsset;
}

export const Watch: React.FC<WatchProps> = ({ video }) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(t => (t < video.duration ? t + 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, video.duration]);

  const activeConcept = video.concepts.find(c => currentTime >= c.startTime && currentTime <= c.endTime);

  return (
    <div className="flex flex-col lg:flex-row gap-12 animate-in fade-in duration-1000">
      {/* Primary Intelligence Stream */}
      <div className="flex-grow space-y-10 lg:max-w-[68%]">
        <div className="relative aspect-video bg-black rounded-[3rem] overflow-hidden shadow-2xl border border-white/5 group">
          <img 
            src={video.thumbnail} 
            className={`w-full h-full object-cover transition-all duration-1500 ${isPlaying ? 'opacity-20 scale-110 blur-sm' : 'opacity-70 scale-100'}`}
            alt="Intelligence Stream"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="absolute inset-0 flex flex-col justify-between p-12">
            <div className="flex justify-between items-start">
               <div className="bg-indigo-500/70 backdrop-blur-xl px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-3 border border-white/10 shadow-2xl">
                 <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                 Neural Verification Active
               </div>
               <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-all">◪</button>
                  <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-all">⚙</button>
               </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-8">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)} 
                  className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl flex items-center justify-center transition-all border border-white/10 shadow-2xl scale-110"
                >
                  <span className="text-2xl ml-1">{isPlaying ? 'Ⅱ' : '▶'}</span>
                </button>
                <div className="flex-grow pt-2">
                  <SemanticTimeline 
                    duration={video.duration}
                    currentTime={currentTime}
                    concepts={video.concepts}
                    onSeek={setCurrentTime}
                  />
                </div>
                <div className="text-[11px] font-mono text-white/50 w-24 text-right tracking-widest">
                  {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Semantic Identity & Description */}
        <div className="space-y-8 px-4">
          <div className="flex justify-between items-start gap-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-serif font-bold leading-tight max-w-3xl tracking-tight">{video.title}</h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-xs font-bold text-indigo-400">T</div>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50">{video.creator}</span>
                </div>
                <div className="h-5 w-px bg-white/10" />
                <span className="text-[10px] font-mono text-white/20">ASSET_REF: {video.id}</span>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all border border-white/5">Export Index</button>
              <button onClick={() => setIsCopilotOpen(true)} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all shadow-xl shadow-indigo-600/20">Invoke Copilot</button>
            </div>
          </div>

          <div className="p-10 bg-white/[0.03] border border-white/5 rounded-[3rem] space-y-6 shadow-2xl backdrop-blur-sm">
             <div className="flex justify-between items-center border-b border-white/5 pb-4">
               <span className="text-[10px] uppercase tracking-[0.3em] text-indigo-400 font-bold">Semantic Snapshot</span>
               <span className="text-[10px] font-mono text-white/20">STRENGTH: {video.semanticDensity}%</span>
             </div>
             <h2 className="text-3xl font-serif italic text-white/90 leading-none">{activeConcept?.label || 'General Context'}</h2>
             <p className="text-lg text-white/40 leading-relaxed font-light max-w-4xl">
               {activeConcept?.description || 'Metric platform is currently parsing multimodal input to generate real-time semantic embeddings. This segment acts as the architectural foundation for the current knowledge node.'}
             </p>
          </div>
        </div>
      </div>

      {/* Side Intelligence Column */}
      <div className="lg:w-[32%] space-y-10 flex flex-col h-full">
        {/* Real-time Knowledge Feed */}
        <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-10 flex flex-col flex-grow min-h-[500px] shadow-2xl">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] text-white/40">Knowledge Feed</h3>
            <div className="flex gap-1.5">
              <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-mono text-white/20 uppercase">Synched</span>
            </div>
          </div>

          <div className="flex-grow space-y-8 overflow-y-auto no-scrollbar pr-4">
            {[
              { type: 'insight', label: 'SEMANTIC_HIT', msg: 'Verified relationship: "Regulation" → "Semantic Rights" at node level.' },
              { type: 'system', label: 'OPTIM_SYNC', msg: 'Local relay node in US-EAST-4 has optimized buffering for 4K streams.' },
              { type: 'query', label: 'GRAPH_UPDATE', msg: 'New knowledge branch detected in cross-creator discovery module.' },
              { type: 'insight', label: 'METRIC_AI', msg: 'Dr. Thorne updated segment 04:50 (Infrastructure Refactor v3.2).' },
              { type: 'system', label: 'SECURITY', msg: 'End-to-end truth model verified by platform governance.' }
            ].map((feed, i) => (
              <div key={i} className="space-y-3 group border-l border-white/5 pl-4 hover:border-indigo-500 transition-colors">
                <div className="text-[9px] font-mono text-indigo-400/50 group-hover:text-indigo-400 transition-colors">#{feed.label}</div>
                <p className="text-xs text-white/60 leading-relaxed font-light">{feed.msg}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-white/5">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Ask follow-up logic..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-xs outline-none focus:ring-1 focus:ring-indigo-500/50 group-hover:border-white/20 transition-all placeholder:text-white/10"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400 text-lg hover:scale-125 transition-transform">◬</button>
            </div>
          </div>
        </div>

        {/* Related Semantic Modules */}
        <div className="space-y-6 px-4">
          <div className="flex justify-between items-end">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] text-white/40">Relational Nodes</h3>
            <span className="text-[10px] text-white/20 hover:text-white cursor-pointer transition-colors">Explore All</span>
          </div>
          <div className="space-y-4">
             {video.concepts.filter(c => c.id !== activeConcept?.id).slice(0, 3).map(c => (
               <div key={c.id} className="p-5 rounded-3xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-indigo-500/20 cursor-pointer transition-all group" onClick={() => setCurrentTime(c.startTime)}>
                 <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] uppercase tracking-widest text-indigo-400 font-bold group-hover:italic transition-all">Node: {c.depth}</span>
                    <span className="text-[9px] font-mono text-white/10">{c.startTime}s</span>
                 </div>
                 <div className="text-sm font-serif font-bold group-hover:text-indigo-300 transition-colors">{c.label}</div>
               </div>
             ))}
          </div>
        </div>
      </div>

      <AICopilot 
        isOpen={isCopilotOpen} 
        onClose={() => setIsCopilotOpen(false)} 
        concepts={video.concepts}
        onSeek={setCurrentTime}
      />
    </div>
  );
};
