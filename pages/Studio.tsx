
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { USER_KNOWLEDGE_BASE } from '../constants';
import { VideoAsset, StudioView } from '../types';
import { Watch } from './Watch';

export const Studio: React.FC = () => {
  const [currentView, setCurrentView] = useState<StudioView>(StudioView.WORKSPACE);
  const [selectedAsset, setSelectedAsset] = useState<VideoAsset>(USER_KNOWLEDGE_BASE[0]);

  const sidebarLinks = [
    { id: StudioView.WORKSPACE, label: 'Workspace', icon: '◈' },
    { id: StudioView.REPOSITORY, label: 'Repository', icon: '☰' },
    { id: StudioView.LAB, label: 'Intelligence Lab', icon: '◬' },
    { id: StudioView.INFRASTRUCTURE, label: 'Nodes', icon: '⚙' },
  ];

  const handleAssetSelect = (asset: VideoAsset) => {
    setSelectedAsset(asset);
    setCurrentView(StudioView.LAB);
  };

  const renderContent = () => {
    switch (currentView) {
      case StudioView.WORKSPACE:
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex justify-between items-end">
              <div className="space-y-1">
                <h1 className="text-4xl font-serif">Personal Command</h1>
                <p className="text-sm text-white/30 font-light italic">Orchestrating modular knowledge across {USER_KNOWLEDGE_BASE.length} active nodes.</p>
              </div>
              <div className="text-[10px] font-mono text-indigo-400 bg-indigo-400/10 px-3 py-1 rounded-full border border-indigo-500/20">
                STABLE_NODE_RELAY
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Ingested Concepts', value: '842', trend: '+12%' },
                { label: 'Semantic Density', value: '89.4%', trend: 'OPTIMAL' },
                { label: 'Discovery Range', value: '4.2k', trend: '+24%' },
              ].map((stat, i) => (
                <div key={i} className="p-8 bg-white/5 border border-white/5 rounded-[2rem] space-y-3 hover:bg-white/[0.07] transition-all group">
                  <div className="text-[10px] uppercase tracking-widest text-white/30 group-hover:text-indigo-400 transition-colors">{stat.label}</div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-serif font-bold">{stat.value}</span>
                    <span className="text-[10px] text-white/20 font-mono">{stat.trend}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 bg-white/5 border border-white/5 rounded-[2.5rem] space-y-8">
                <h3 className="text-xl font-serif font-bold">Resonance Activity</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { n: 'Jan', v: 45 }, { n: 'Feb', v: 52 }, { n: 'Mar', v: 88 }, { n: 'Apr', v: 65 }, { n: 'May', v: 77 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="n" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#666' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#666' }} />
                      <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #222', fontSize: '10px' }} />
                      <Bar dataKey="v" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-serif font-bold italic px-2">Active Intelligence</h3>
                <div className="space-y-4">
                  {USER_KNOWLEDGE_BASE.map(asset => (
                    <div 
                      key={asset.id} 
                      onClick={() => handleAssetSelect(asset)}
                      className="group flex gap-5 p-4 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/10 transition-all cursor-pointer"
                    >
                      <div className="w-20 aspect-video rounded-xl overflow-hidden grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                        <img src={asset.thumbnail} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow flex flex-col justify-center">
                        <div className="text-sm font-bold truncate group-hover:text-indigo-400 transition-colors">{asset.title}</div>
                        <div className="text-[10px] text-white/30 uppercase tracking-widest">{asset.concepts.length} semantic nodes</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case StudioView.REPOSITORY:
        return (
          <div className="space-y-12 animate-in fade-in duration-500">
            <header className="flex justify-between items-center">
              <h1 className="text-4xl font-serif">Personal Repository</h1>
              <button className="bg-indigo-600 px-6 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:scale-105 active:scale-95 transition-all">
                Ingest New Knowledge Asset
              </button>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {USER_KNOWLEDGE_BASE.map(asset => (
                <div 
                  key={asset.id} 
                  className="bg-white/5 border border-white/5 rounded-[2.5rem] p-6 group cursor-pointer hover:border-indigo-500/30 transition-all"
                  onClick={() => handleAssetSelect(asset)}
                >
                  <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 bg-black">
                    <img 
                      src={asset.thumbnail} 
                      className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" 
                    />
                    <div className="absolute bottom-4 right-4 bg-black/80 px-2 py-1 text-[9px] font-mono rounded-lg border border-white/10">
                      {asset.nodeLocation}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif font-bold leading-tight group-hover:text-indigo-300 transition-colors">{asset.title}</h3>
                    <div className="flex gap-2 flex-wrap">
                      {asset.concepts.slice(0, 2).map(c => (
                        <span key={c.id} className="text-[9px] font-bold uppercase tracking-widest bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded-md">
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
      case StudioView.LAB:
        return (
          <div className="animate-in zoom-in-95 duration-500">
            <Watch video={selectedAsset} />
          </div>
        );
      case StudioView.INFRASTRUCTURE:
        return (
          <div className="flex flex-col items-center justify-center py-40 space-y-8 opacity-20 italic">
            <div className="text-8xl">⚙</div>
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-serif uppercase tracking-[0.4em]">Infrastructure Management</h2>
              <p className="text-sm">Encryption module active. Administrative privileges required for node redistribution.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Personalized Navigation Sidebar */}
      <aside className="w-20 lg:w-72 border-r border-white/5 bg-[#0a0a0f] flex flex-col py-10 transition-all duration-500">
        <div 
          className="px-8 mb-16 flex items-center gap-4 cursor-pointer group"
          onClick={() => window.location.reload()}
        >
          <div className="w-10 h-10 bg-indigo-500 rounded-2xl flex items-center justify-center font-bold text-xl shadow-[0_0_25px_rgba(99,102,241,0.4)] transition-transform group-hover:scale-110">M</div>
          <span className="font-serif font-extrabold text-2xl tracking-tighter hidden lg:block group-hover:italic">STUDIO</span>
        </div>

        <nav className="flex-grow px-4 space-y-2">
          {sidebarLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-5 px-5 py-4 rounded-2xl transition-all group
                ${currentView === item.id 
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-xl' 
                  : 'text-white/30 hover:text-white/70 hover:bg-white/5'}
              `}
            >
              <span className={`text-xl font-mono ${currentView === item.id ? 'opacity-100' : 'opacity-40'}`}>{item.icon}</span>
              <span className="text-[11px] uppercase tracking-[0.3em] font-bold hidden lg:block">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto px-6 space-y-8">
          <div className="p-5 bg-white/5 rounded-[2rem] border border-white/5 hidden lg:block">
            <div className="text-[9px] uppercase tracking-widest text-white/30 mb-3">Modular Network Status</div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[92%]" />
            </div>
            <div className="flex justify-between mt-3 text-[10px] font-mono text-white/40">
              <span>Latency: 14ms</span>
              <span>Health: 99.8%</span>
            </div>
          </div>
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 rounded-full border-2 border-indigo-500/30 p-1 group-hover:border-indigo-500 transition-colors overflow-hidden shadow-lg">
              <img src="https://i.pravatar.cc/150?u=creator-user" className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" />
            </div>
            <div className="hidden lg:block space-y-0.5">
              <div className="text-xs font-bold">Personal Admin</div>
              <div className="text-[9px] text-white/30 uppercase font-mono tracking-tighter">NODE_8821_CANONICAL</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Primary Workspace Area */}
      <div className="flex-grow flex flex-col overflow-hidden bg-[#0a0a0f]">
        {/* Integrated Top Bar */}
        <header className="h-24 border-b border-white/5 flex items-center justify-between px-12 bg-black/40 backdrop-blur-3xl">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
              <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">System Relay: Active</div>
            </div>
            <div className="h-6 w-px bg-white/10 hidden md:block"></div>
            <div className="relative w-96 hidden md:block">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20 text-xs">🔍</span>
              <input 
                type="text" 
                placeholder="Query semantic graph..." 
                className="w-full bg-white/5 border border-white/5 rounded-2xl pl-12 pr-4 py-3 text-xs focus:ring-1 focus:ring-indigo-500/40 outline-none transition-all placeholder:text-white/10"
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer hover:scale-110 transition-transform">
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full shadow-lg" />
              <span className="text-xl opacity-30">🔔</span>
            </div>
            <button className="text-xs font-bold text-white/40 hover:text-white transition-colors">Help & Docs</button>
          </div>
        </header>

        {/* Dynamic Viewport */}
        <main className="flex-grow overflow-y-auto no-scrollbar p-12 bg-gradient-to-br from-[#0a0a0f] to-[#0d0d15]">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};
