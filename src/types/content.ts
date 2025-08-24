export interface ContentItem {
  id: string;
  title: string;
  type: 'guide' | 'docs' | 'release-notes' | 'video' | 'policy' | 'configuration';
  category: string;
  tags: string[];
  content?: string;
  videoUrl?: string;
  pdfUrl?: string;
  author: string;
  publishDate: string;
  lastUpdated: string;
  views: number;
  rating: number;
  ratingCount: number;
  readTime?: string;
  videoDuration?: string;
  description: string;
  icon: string;
}

export interface Feedback {
  id: string;
  contentId: string;
  rating: number;
  comment: string;
  helpful: boolean;
  timestamp: string;
  userName?: string;
}

export interface TopicCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  count: number;
  color: string;
}