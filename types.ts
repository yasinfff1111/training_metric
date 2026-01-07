
export interface Concept {
  id: string;
  label: string;
  startTime: number;
  endTime: number;
  description: string;
  depth: 'primary' | 'secondary' | 'detail';
}

export interface VideoAsset {
  id: string;
  title: string;
  creator: string;
  thumbnail: string;
  duration: number;
  concepts: Concept[];
  status: 'active' | 'archived' | 'processing';
  semanticDensity: number; // percentage 0-100
  lastUpdate: string;
}

export enum AppRoute {
  LANDING = 'landing',
  STUDIO = 'studio'
}

export enum StudioView {
  NODES = 'nodes', // Content Library
  ANALYTICS = 'analytics', // Dashboard
  PLAYER = 'player', // Intelligence Interaction
  GRAPH = 'graph' // Infrastructure/Settings
}

export interface AIResponse {
  insight: string;
  references: { timestamp: number; label: string }[];
}
