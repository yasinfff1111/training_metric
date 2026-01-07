
import React, { useState } from 'react';
import { getSemanticInsights } from '../../services/geminiService';
import { Concept, AIResponse } from '../../types';

interface AICopilotProps {
  concepts: Concept[];
  onSeek: (time: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const AICopilot: React.FC<AICopilotProps> = ({ concepts, onSeek, isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<{ q: string; a: AIResponse }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    const contextStr = concepts.map(c => `${c.label}: ${c.description}`).join('; ');
    const result = await getSemanticInsights(query, contextStr);
    setHistory(prev => [...prev, { q: query, a: result }]);
    setQuery('');
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-16 bottom-0 w-96 bg-white border-l border-gray-100 shadow-2xl z-40 flex flex-col animate-in slide-in-from-right duration-300">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h3 className="text-xl font-serif">Intelligence Copilot</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-black">✕</button>
      </div>

      <div className="flex-grow overflow-y-auto p-6 space-y-6 no-scrollbar">
        {history.length === 0 && (
          <div className="text-sm text-gray-400 text-center py-12">
            Ask specific questions about the concepts in this video.<br/>
            Metric AI analyzes the semantic graph for truth and clarity.
          </div>
        )}
        {history.map((item, idx) => (
          <div key={idx} className="space-y-3">
            <div className="text-xs uppercase tracking-widest text-gray-400 font-medium">User Query</div>
            <div className="text-sm font-medium">{item.q}</div>
            <div className="text-xs uppercase tracking-widest text-indigo-400 font-medium">Metric Insight</div>
            <div className="text-sm text-gray-600 leading-relaxed bg-indigo-50/30 p-4 rounded-lg border border-indigo-50">
              {item.a.insight}
              {item.a.references.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.a.references.map((ref, rIdx) => (
                    <button
                      key={rIdx}
                      onClick={() => onSeek(ref.timestamp)}
                      className="text-[10px] bg-white border border-gray-100 px-2 py-1 rounded hover:border-indigo-200 transition-colors"
                    >
                      Jump to {ref.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-gray-100 rounded w-3/4"></div>
            <div className="h-20 bg-gray-50 rounded"></div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 border-t border-gray-50">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concepts or ask follow-up..."
            className="w-full pl-4 pr-12 py-3 bg-gray-50 border-none rounded-lg text-sm focus:ring-1 focus:ring-indigo-200"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-500 hover:text-indigo-700 disabled:opacity-30"
          >
            →
          </button>
        </div>
      </form>
    </div>
  );
};
