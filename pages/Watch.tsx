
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

  // Simple player simulation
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
    <div className="bg-[#fcfcfc] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row gap-12">
        {/* Main Content */}
        <div className="flex-grow space-y-8">
          {/* Video Mock */}
          <div className="relative aspect-video bg-black overflow-hidden shadow-sm group">
            <img 
              src={video.thumbnail} 
              className={`w-full h-full object-cover transition-opacity duration-500 ${isPlaying ? 'opacity-40' : 'opacity-80'}`}
              alt="Video Content"
            />
            
            {/* Play/Pause Overlay */}
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 flex items-center justify-center text-white/50 hover:text-white transition-all"
            >
              {isPlaying ? (
                <div className="text-xs uppercase tracking-[0.5em] font-light">Playing Intelligence Stream</div>
              ) : (
                <div className="w-20 h-20 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <span className="ml-2 border-l-[16px] border-l-white border-y-[10px] border-y-transparent"></span>
                </div>
              )}
            </button>
            
            {/* Status Bar */}
            <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-black/40 to-transparent p-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="text-[10px] text-white uppercase tracking-[0.2em]">Stream: {video.id} // Encrypted</div>
              <div className="flex gap-4">
                <div className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Semantic Timeline */}
          <div className="space-y-4">
            <SemanticTimeline 
              duration={video.duration}
              currentTime={currentTime}
              concepts={video.concepts}
              onSeek={setCurrentTime}
            />
            <div className="flex justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest font-mono">
              <span>{Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}</span>
              <span>{Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>

          {/* Concept Detail */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-8 border-t border-gray-100">
            <div className="md:col-span-3 space-y-6">
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-widest text-gray-400">{video.creator}</div>
                <h1 className="text-4xl font-serif">{video.title}</h1>
              </div>
              
              <div className="p-8 bg-white border border-gray-50 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                  <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold">Active Concept</span>
                  <span className="text-[10px] font-mono text-gray-300">#SEMANTIC_ID: {activeConcept?.id || 'GLOBAL'}</span>
                </div>
                <h2 className="text-2xl font-serif italic">{activeConcept?.label || 'General Context'}</h2>
                <p className="text-gray-500 leading-relaxed max-w-2xl">
                  {activeConcept?.description || 'This segment establishes the foundational environment for the upcoming semantic modules. Metric analyzes cross-entity relationships throughout the platform graph.'}
                </p>
                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={() => setIsCopilotOpen(true)}
                    className="text-[10px] uppercase tracking-[0.2em] font-medium text-indigo-500 flex items-center gap-2 hover:opacity-70"
                  >
                    <span>Invoke Intelligence Copilot</span>
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="text-[10px] uppercase tracking-widest text-gray-400">Related Nodes</div>
              <div className="space-y-4">
                {video.concepts.filter(c => c.id !== activeConcept?.id).slice(0, 3).map(c => (
                  <div key={c.id} className="p-3 border border-gray-100 hover:border-gray-200 cursor-pointer transition-colors" onClick={() => setCurrentTime(c.startTime)}>
                    <div className="text-[9px] uppercase tracking-tighter text-gray-400 mb-1">Concept Block</div>
                    <div className="text-sm font-serif">{c.label}</div>
                  </div>
                ))}
              </div>
            </div>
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
