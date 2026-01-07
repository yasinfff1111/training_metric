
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
    <div className="relative h-12 w-full group">
      {/* Background Track */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-gray-100 rounded-full" />
      
      {/* Progress Track */}
      <div 
        className="absolute inset-y-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-500 rounded-full transition-all duration-300" 
        style={{ width: `${(currentTime / duration) * 100}%` }}
      />

      {/* Concept Blocks */}
      <div className="absolute inset-0 flex items-center">
        {concepts.map((concept) => {
          const isActive = currentTime >= concept.startTime && currentTime <= concept.endTime;
          return (
            <button
              key={concept.id}
              onClick={() => onSeek(concept.startTime)}
              className={`absolute h-8 transition-all flex flex-col items-center justify-center
                ${isActive ? 'opacity-100' : 'opacity-30 group-hover:opacity-60'}
              `}
              style={{
                left: `${getLeft(concept)}%`,
                width: `${getWidth(concept)}%`,
              }}
            >
              <div className={`h-full w-full border-x-2 border-white bg-gray-900 rounded-sm flex items-center justify-center overflow-hidden px-1`}>
                <span className="text-[10px] text-white truncate font-medium uppercase tracking-tighter">
                  {concept.label}
                </span>
              </div>
              {isActive && (
                <div className="absolute -bottom-4 w-1 h-1 bg-indigo-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
