
import React from 'react';
import { AppRoute, VideoAsset } from '../types';
import { DUMMY_VIDEOS } from '../constants';

interface DiscoverProps {
  onSelectVideo: (v: VideoAsset) => void;
  setRoute: (r: AppRoute) => void;
}

export const Discover: React.FC<DiscoverProps> = ({ onSelectVideo, setRoute }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <h1 className="text-5xl font-serif">Knowledge Archive</h1>
          <p className="text-gray-400 font-light">Filtered by semantic density and verified insight.</p>
        </div>
        <div className="w-full md:w-96">
          <input 
            type="text" 
            placeholder="Search concepts, speakers, or intent..."
            className="w-full bg-gray-50 border-none rounded-none border-b border-gray-200 py-3 text-sm focus:border-black transition-all outline-none"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {DUMMY_VIDEOS.map((video) => (
          <div 
            key={video.id} 
            className="group cursor-pointer space-y-4"
            onClick={() => {
              onSelectVideo(video);
              setRoute(AppRoute.WATCH);
            }}
          >
            <div className="relative aspect-video bg-gray-200 overflow-hidden">
              <img 
                src={video.thumbnail} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                alt={video.title}
              />
              <div className="absolute bottom-4 right-4 bg-black/80 text-white text-[10px] px-2 py-1 tracking-widest font-mono">
                {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs uppercase tracking-widest text-gray-400">{video.creator}</div>
              <h3 className="text-xl font-serif leading-tight group-hover:underline underline-offset-4">{video.title}</h3>
              <div className="flex gap-2 flex-wrap pt-2">
                {video.concepts.slice(0, 3).map(c => (
                  <span key={c.id} className="text-[9px] border border-gray-100 px-1.5 py-0.5 text-gray-400 uppercase tracking-tighter">
                    {c.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
