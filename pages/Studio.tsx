
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PERSONAL_ASSETS } from '../constants';
import { VideoAsset, StudioView } from '../types';
import { Watch } from './Watch';

const STATS = [
  { label: 'Verified Nodes', value: '1,248', change: '+12%', trend: 'up' },
  { label: 'Semantic Density', value: '92.4%', change: '+0.4%', trend: 'up' },
  { label: 'Time-to-Insight', value: '42s', change: '-4s', trend: 'down' },
];

export const Studio: React.FC = () => {
  const [activeView, setActiveView] = useState<StudioView>(StudioView.ANALYTICS);
  const [selectedAsset, setSelectedAsset] = useState<VideoAsset>(PERSONAL_ASSETS[0]);

  const navItems = [
    { id: StudioView.ANALYTICS, label: 'Workspace', icon: '◈' },
    { id: StudioView.NODES, label: 'Asset Repository', icon: '☰' },
    { id: StudioView.PLAYER, label: 'Intelligence Lab', icon: '◬' },
    { id: StudioView.GRAPH, label: 'Graph Settings', icon: '⚙' },
  ];

  const handleAssetSelect = (v: VideoAsset) => {
    setSelectedAsset(v);
    setActiveView(StudioView.PLAYER);
  };

  return (
    <div className="flex h-screen bg-[#0a0a0f] text-white">
      {/* Sidebar Navigation */}
      <aside className="w-20 lg:w-64 border-r border-white/5 bg-[#0a0a0f] flex flex-col py-8">
        <div className="px-6 mb-12 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-bold shadow-[0_0_20px_rgba(99,102,241,0.3)]">M</div>
          <span className="font-serif font-bold tracking-tight hidden lg:block">STUDIO</span>
        </div>

        <nav className="flex-grow space-y-2 px-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all
                ${activeView === item.id 
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                  : 'text-white/30 hover:text-white/60 hover:bg-white/5'}
              `}
            >
              <span className="text-lg font-mono">{item.icon}</span>
              <span className="text-[10px] uppercase tracking-widest font-bold hidden lg:block">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-6 mt-auto">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hidden lg:block">
            <div className="text-[9px] uppercase tracking-widest text-white/30 mb-2">Node Efficiency</div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 w-[84%]" />
            </div>
            <div className="text-[10px] text-white/50 mt-2">v3.0.4 Stable</div>
          </div>
          <div className="mt-8 flex items-center gap-3">
             <div className="w-10 h-10 rounded-full border-2 border-indigo-500 p-0.5">
               <img src="https://i.pravatar.cc/150?u=user" className="w-full h-full rounded-full object-cover" />
             </div>
             <div className="hidden lg:block">
               <div className="text-xs font-bold">Root User</div>
               <div className="text-[9px] text-white/30 uppercase font-mono">NODE_8821_X</div>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-[#0a0a0f]/50 backdrop-blur-xl">
          <div className="flex items-center gap-8">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-white/30">
              System: <span className="text-white">Active</span>
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="relative w-80">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20 text-xs">🔍</span>
              <input 
                type="text" 
                placeholder="Query semantic graph..." 
                className="w-full bg-white/5 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <button className="bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-xl text-[10px] uppercase tracking-widest font-bold transition-all shadow-lg shadow-indigo-600/20">
              Deploy Module
            </button>
          </div>
        </header>

        {/* View Switcher */}
        <main className="flex-grow overflow-y-auto no-scrollbar p-10 bg-gradient-to-br from-[#0a0a0f] to-[#0d0d15]">
          <div className="max-w-6xl mx-auto space-y-12">
            
            {activeView === StudioView.ANALYTICS && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="space-y-1">
                  <h1 className="text-4xl font-serif">Workspace Intelligence</h1>
                  <p className="text-sm text-white/30 font-light italic">Continuous monitoring of deployed knowledge nodes.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {STATS.map((s, i) => (
                    <div key={i} className="p-8 bg-white/5 border border-white/5 rounded-3xl space-y-3 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">◈</div>
                      <div className="text-[10px] uppercase tracking-widest text-white/40">{s.label}</div>
                      <div className="flex items-baseline gap-3">
                        <span className="text-4xl font-serif">{s.value}</span>
                        <span className={`text-[10px] font-bold ${s.trend === 'up' ? 'text-green-500' : 'text-rose-500'}`}>{s.change}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="p-8 bg-white/5 border border-white/5 rounded-3xl space-y-8">
                    <h3 className="text-lg font-serif">Graph Propagation</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { n: 'Sem', v: 85 }, { n: 'Mod', v: 92 }, { n: 'Syn', v: 45 }, { n: 'Log', v: 68 }, { n: 'Dep', v: 77 }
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

                  <div className="p-8 bg-white/5 border border-white/5 rounded-3xl space-y-6">
                    <h3 className="text-lg font-serif italic">Recent Node Activity</h3>
                    <div className="space-y-4">
                      {PERSONAL_ASSETS.slice(0, 2).map(a => (
                        <div key={a.id} className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all cursor-pointer" onClick={() => handleAssetSelect(a)}>
                          <div className="w-16 aspect-video rounded-lg overflow-hidden flex-shrink-0 opacity-50">
                            <img src={a.thumbnail} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow space-y-1">
                            <div className="text-xs font-bold truncate">{a.title}</div>
                            <div className="text-[9px] uppercase tracking-tighter text-white/30">Update: {a.lastUpdate}</div>
                          </div>
                          <div className="text-[9px] font-mono text-indigo-400 self-center">READY</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeView === StudioView.NODES && (
              <div className="space-y-12 animate-in fade-in duration-500">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <h1 className="text-4xl font-serif">Asset Repository</h1>
                    <p className="text-sm text-white/30">Personal knowledge nodes managed on-node.</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {PERSONAL_ASSETS.map(asset => (
                    <div 
                      key={asset.id} 
                      className="group bg-white/5 border border-white/5 rounded-[2rem] p-5 hover:border-indigo-500/30 transition-all cursor-pointer"
                      onClick={() => handleAssetSelect(asset)}
                    >
                      <div className="relative aspect-video rounded-2xl overflow-hidden mb-5 bg-black">
                        <img src={asset.thumbnail} className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                        <div className="absolute top-3 left-3 flex gap-2">
                           <span className="bg-black/80 text-[8px] font-mono px-2 py-1 rounded-md border border-white/10 uppercase">{asset.status}</span>
                        </div>
                        <div className="absolute bottom-3 right-3 bg-indigo-500 text-white text-[9px] font-bold px-2 py-1 rounded-md">{asset.semanticDensity}% Density</div>
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-lg font-serif leading-tight group-hover:text-indigo-300 transition-colors">{asset.title}</h3>
                        <div className="flex gap-2 flex-wrap">
                          {asset.concepts.slice(0, 2).map(c => (
                            <span key={c.id} className="text-[8px] uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md text-white/40 border border-white/5">{c.label}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === StudioView.PLAYER && (
              <div className="animate-in zoom-in-95 duration-500 h-full">
                <Watch video={selectedAsset} />
              </div>
            )}

            {activeView === StudioView.GRAPH && (
              <div className="flex flex-col items-center justify-center py-40 space-y-6 opacity-20 italic">
                <div className="text-6xl">⚙</div>
                <div className="uppercase tracking-[0.5em] text-xs">Infrastructure Settings Encrypted</div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
