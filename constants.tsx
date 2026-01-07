
import { VideoAsset } from './types';

export const DUMMY_VIDEOS: VideoAsset[] = [
  {
    id: '1',
    title: 'The Future of AI Regulation in 2026',
    creator: 'Dr. Aris Thorne',
    thumbnail: 'https://picsum.photos/seed/ai-reg/800/450',
    duration: 1200,
    concepts: [
      { id: 'c1', label: 'Historical Context', startTime: 0, endTime: 180, description: 'Origins of algorithmic bias and early governance.', depth: 'primary' },
      { id: 'c2', label: 'The Brussels Consensus', startTime: 181, endTime: 450, description: 'Analysis of the 2025 European AI mandate.', depth: 'primary' },
      { id: 'c3', label: 'Semantic Rights', startTime: 451, endTime: 720, description: 'New legal frameworks for neural data ownership.', depth: 'secondary' },
      { id: 'c4', label: 'Implementation Risks', startTime: 721, endTime: 900, description: 'The friction between safety and innovation speed.', depth: 'detail' },
      { id: 'c5', label: 'Future Predictions', startTime: 901, endTime: 1200, description: 'Autonomous agent liability and post-ASI society.', depth: 'primary' }
    ],
    knowledgeGraphNodes: []
  },
  {
    id: '2',
    title: 'Media Infrastructure vs Attention Economics',
    creator: 'Metric Strategy Group',
    thumbnail: 'https://picsum.photos/seed/infra/800/450',
    duration: 840,
    concepts: [
      { id: 'm1', label: 'Decay of Static Video', startTime: 0, endTime: 240, description: 'Why fixed mp4 files are obsolete.', depth: 'primary' },
      { id: 'm2', label: 'Intelligence Layer', startTime: 241, endTime: 500, description: 'Embedding logic inside streaming packets.', depth: 'primary' },
      { id: 'm3', label: 'Creator Governance', startTime: 501, endTime: 840, description: 'Protocol-based ownership models.', depth: 'secondary' }
    ],
    knowledgeGraphNodes: []
  }
];
