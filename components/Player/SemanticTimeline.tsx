
import React from 'react';
import { Concept } from '../../types';

interface SemanticTimelineProps {
  duration: number;
  currentTime: number;
  concepts: Concept[];
  onSeek: (time: number) => void;
}

export const SemanticTimeline: React.FC<SemanticTimelineProps> = ({ duration, currentTime, concepts, onSeek }) => {
  const getWidth = (c: Concept) => ((c.endTime - c.startTime) / duration) * 100;
  const getLeft = (c: Concept) => (c.startTime / duration) * 100;

  return (
    <div className="relative h-14 w-full group select-none">
      {/* Structural Track */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-white/10 rounded-full" />
      
      {/* Active Progression */}
      <div 
        className="absolute inset-y-0 top-1/2 -translate-y-1/2 h-0.5 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)] rounded-full transition-all duration-300 ease-out" 
        style={{ width: `${(currentTime / duration) * 100}%` }}
      />

      {/* Semantic Modules */}
      <div className="absolute inset-0 flex items-center">
        {concepts.map((concept) => {
          const isActive = currentTime >= concept.startTime && currentTime <= concept.endTime;
          return (
            <button
              key={concept.id}
              onClick={() => onSeek(concept.startTime)}
              className={`absolute h-8 transition-all duration-500 flex flex-col items-center justify-center
                ${isActive ? 'scale-105 z-10' : 'opacity-40 hover:opacity-100 hover:scale-105'}
              `}
              style={{
                left: `${getLeft(concept)}%`,
                width: `${getWidth(concept)}%`,
              }}
            >
              <div className={`h-full w-full border-x-[1px] border-black bg-gradient-to-b from-white/10 to-transparent flex items-center justify-center overflow-hidden px-2 rounded-md
                ${isActive ? 'border-indigo-500/50 bg-indigo-500/10' : ''}
              `}>
                <span className={`text-[9px] truncate font-bold uppercase tracking-tighter transition-colors ${isActive ? 'text-indigo-400' : 'text-white/40'}`}>
                  {concept.label}
                </span>
              </div>
              {isActive && (
                <div className="absolute -bottom-5 w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,1)]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
