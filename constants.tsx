
import { VideoAsset } from './types';

export const PERSONAL_ASSETS: VideoAsset[] = [
  {
    id: 'MET-001',
    title: 'The Future of AI Regulation in 2026',
    creator: 'Dr. Aris Thorne',
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4628c9759?auto=format&fit=crop&q=80&w=800',
    duration: 1200,
    status: 'active',
    semanticDensity: 94,
    lastUpdate: '2026-01-05',
    concepts: [
      { id: 'c1', label: 'Historical Context', startTime: 0, endTime: 180, description: 'Origins of algorithmic bias and early governance frameworks.', depth: 'primary' },
      { id: 'c2', label: 'The Brussels Consensus', startTime: 181, endTime: 450, description: 'Analysis of the 2025 European AI mandate and its global ripple effects.', depth: 'primary' },
      { id: 'c3', label: 'Semantic Rights', startTime: 451, endTime: 720, description: 'New legal frameworks for neural data ownership and cognitive liberty.', depth: 'secondary' }
    ]
  },
  {
    id: 'MET-002',
    title: 'Media Infrastructure vs Attention Economics',
    creator: 'Metric Strategy Group',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    duration: 840,
    status: 'active',
    semanticDensity: 82,
    lastUpdate: '2026-01-07',
    concepts: [
      { id: 'm1', label: 'Decay of Static Video', startTime: 0, endTime: 240, description: 'Technological obsolescence of the mp4 container format.', depth: 'primary' },
      { id: 'm2', label: 'Intelligence Layer', startTime: 241, endTime: 500, description: 'Embedding logic and runtime verification inside streaming packets.', depth: 'primary' }
    ]
  },
  {
    id: 'MET-003',
    title: 'Neural Synthesis in Post-Web Architectures',
    creator: 'Lab 8821',
    thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800',
    duration: 1560,
    status: 'processing',
    semanticDensity: 0,
    lastUpdate: 'Just now',
    concepts: []
  }
];
