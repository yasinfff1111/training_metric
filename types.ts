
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
  semanticDensity: number; 
  lastUpdate: string;
  nodeLocation: string;
}

export enum AppRoute {
  LANDING = 'landing',
  STUDIO = 'studio'
}

export enum StudioView {
  WORKSPACE = 'workspace',
  REPOSITORY = 'repository',
  LAB = 'lab',
  INFRASTRUCTURE = 'infrastructure'
}

export interface AIResponse {
  insight: string;
  references: { timestamp: number; label: string }[];
}
