export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface FilmAnalysisResult {
  title?: string;
  genre?: string;
  synopsis?: string;
  cinematography?: string;
  technicalDetails?: string[];
  recommendationScore?: number;
}

export interface GroundingSource {
  title: string;
  url: string;
}

export interface SearchResult {
  answer: string;
  sources: GroundingSource[];
}
