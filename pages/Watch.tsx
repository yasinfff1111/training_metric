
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
    <div className="flex flex-col lg:flex-row gap-10 animate-in fade-in duration-700 h-full">
      {/* Media Engine */}
      <div className="flex-grow space-y-8 lg:max-w-[65%]">
        <div className="relative aspect-video bg-[#000] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 group">
          <img 
            src={video.thumbnail} 
            className={`w-full h-full object-cover transition-all duration-1000 ${isPlaying ? 'opacity-20 scale-110' : 'opacity-60 scale-100'}`}
            alt="Intelligence Stream"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Controls Overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-8">
            <div className="flex justify-between items-start">
               <div className="bg-indigo-500/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
                 <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                 Neural Verification Active
               </div>
               <button className="text-white/20 hover:text-white transition-colors">◪ Fullscreen</button>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)} 
                  className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-all border border-white/10"
                >
                  {isPlaying ? 'Ⅱ' : '▶'}
                </button>
                <div className="flex-grow">
                  <SemanticTimeline 
                    duration={video.duration}
                    currentTime={currentTime}
                    concepts={video.concepts}
                    onSeek={setCurrentTime}
                  />
                </div>
                <div className="text-[10px] font-mono text-white/50 w-20 text-right">
                  {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metadata Details */}
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-4">
              <h1 className="text-4xl font-serif leading-tight max-w-2xl">{video.title}</h1>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-[8px] font-bold">A</div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{video.creator}</span>
                </div>
                <div className="h-4 w-px bg-white/5 self-center" />
                <span className="text-[10px] font-mono text-white/20 self-center">ID: {video.id}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">Export Segment</button>
              <button onClick={() => setIsCopilotOpen(true)} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">Invoke Copilot</button>
            </div>
          </div>

          <div className="p-8 bg-white/5 border border-white/5 rounded-3xl space-y-4">
             <div className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold">Semantic Snapshot</div>
             <h2 className="text-2xl font-serif italic text-white/90">{activeConcept?.label || 'General Environment'}</h2>
             <p className="text-sm text-white/40 leading-relaxed font-light">
               {activeConcept?.description || 'Establishing base-layer parameters for modular knowledge distribution. This segment contains high-density relational logic currently under verification by the local node.'}
             </p>
          </div>
        </div>
      </div>

      {/* Intelligence Sidebar */}
      <div className="lg:w-96 space-y-8 flex flex-col">
        {/* Logic Feed */}
        <div className="bg-white/[0.03] border border-white/5 rounded-[2.5rem] p-6 flex flex-col flex-grow min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Knowledge Feed</h3>
            <span className="text-[9px] font-mono text-green-500/50 uppercase">Synched</span>
          </div>

          <div className="flex-grow space-y-6 overflow-y-auto no-scrollbar pr-2">
            {[
              { type: 'insight', msg: 'Cross-entity verification successful for "Brussels Consensus".' },
              { type: 'system', msg: 'Local node performance optimized for 4K semantic streams.' },
              { type: 'query', msg: 'New relationship mapped: "Regulation" -> "Semantic Rights".' },
              { type: 'insight', msg: 'Creator "Dr. Thorne" updated segment 04:50 (v3.2).' }
            ].map((feed, i) => (
              <div key={i} className="space-y-2 group">
                <div className="text-[8px] uppercase tracking-tighter text-white/20 group-hover:text-indigo-400 transition-colors">#{feed.type}</div>
                <p className="text-xs text-white/60 leading-snug">{feed.msg}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ask follow-up..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-indigo-500/50"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-400 text-sm">◬</button>
            </div>
          </div>
        </div>

        {/* Related Nodes */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 px-4">Relational Nodes</h3>
          <div className="space-y-3">
             {video.concepts.filter(c => c.id !== activeConcept?.id).slice(0, 3).map(c => (
               <div key={c.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 cursor-pointer transition-all" onClick={() => setCurrentTime(c.startTime)}>
                 <div className="text-[8px] uppercase text-white/20 mb-1">{c.depth} Priority</div>
                 <div className="text-xs font-bold">{c.label}</div>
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
