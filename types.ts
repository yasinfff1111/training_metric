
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
  knowledgeGraphNodes: any[];
}

export enum AppRoute {
  LANDING = 'landing',
  DISCOVER = 'discover',
  WATCH = 'watch',
  STUDIO = 'studio'
}

export interface AIResponse {
  insight: string;
  references: { timestamp: number; label: string }[];
}
