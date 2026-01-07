
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DUMMY_VIDEOS } from '../constants';

const ANALYTICS_DATA = [
  { name: 'Historical Context', value: 85 },
  { name: 'Brussels Consensus', value: 92 },
  { name: 'Semantic Rights', value: 45 },
  { name: 'Implementation', value: 68 },
  { name: 'Future Pred.', value: 77 },
];

export const Studio: React.FC = () => {
  const video = DUMMY_VIDEOS[0];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      <header className="flex justify-between items-start">
        <div className="space-y-2">
          <h1 className="text-5xl font-serif">Creator Studio</h1>
          <p className="text-gray-400 font-light italic">Metric Media Infrastructure Control Panel v3.0</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 border border-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all">
            Upload Knowledge Asset
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Analytics Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-8 bg-white border border-gray-100 rounded-sm space-y-8">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-widest text-indigo-400">Insight Metrics</div>
                <h3 className="text-2xl font-serif">Concept Resonance</h3>
              </div>
              <div className="text-xs text-gray-400">Timeframe: Last 30 Cycles</div>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ANALYTICS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} />
                  <Tooltip 
                    cursor={{ fill: '#f9f9f9' }}
                    contentStyle={{ borderRadius: '0', border: '1px solid #eee', fontSize: '10px' }}
                  />
                  <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                    {ANALYTICS_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value > 80 ? '#6366f1' : '#e5e7eb'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <p className="text-sm text-gray-500 italic border-l-2 border-indigo-100 pl-4">
              "Brussels Consensus" concept is seeing high retention. Consider branching this into a dedicated secondary series. 
              "Semantic Rights" showing cognitive friction — suggest adding explanatory annotations.
            </p>
          </div>
        </div>

        {/* Modular Update Sidebar */}
        <div className="space-y-6">
          <div className="text-[10px] uppercase tracking-widest text-gray-400">Modular Revision Tool</div>
          <div className="p-6 bg-gray-50 border border-gray-100 rounded-sm space-y-6">
            <p className="text-xs text-gray-400 leading-relaxed">
              Update specific video segments without losing views, comments, or knowledge graph placement.
            </p>
            <div className="space-y-4">
              {video.concepts.map(c => (
                <div key={c.id} className="flex items-center justify-between p-3 bg-white border border-gray-50 shadow-sm">
                  <div className="text-xs font-medium">{c.label}</div>
                  <button className="text-[9px] uppercase tracking-widest text-indigo-500 hover:underline">Replace Segment</button>
                </div>
              ))}
            </div>
            <button className="w-full py-3 bg-indigo-500 text-white text-[10px] uppercase tracking-widest font-bold">
              Commit Infrastructure Change
            </button>
          </div>

          <div className="p-6 border border-gray-100 space-y-4">
            <div className="text-[10px] uppercase tracking-widest text-gray-400">Network Reach</div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-serif">14.2k</span>
              <span className="text-xs text-green-500">+12%</span>
            </div>
            <div className="text-[10px] text-gray-400">Semantic Graph Connections</div>
          </div>
        </div>
      </section>
    </div>
  );
};
