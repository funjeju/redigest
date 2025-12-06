export enum UserStyle {
  Z = 'z',
  M = 'm',
  X = 'x',
  Original = 'original'
}

export interface User {
  uid: string;
  email: string;
  nickname: string;
  isPremium: boolean;
  preferences: {
    style: UserStyle;
    topics: string[];
  };
  tokens: number; // For AI generation limits
}

export interface Content {
  id: string;
  redditUrl: string;
  originalTitle: string;
  originalSubreddit: string;
  titleKo: string;
  summaryKo: string;
  titleEn: string;
  summaryEn: string;
  upvotes: number;
  commentsCount: number;
  publishedAt: string;
  tags: string[];
  thumbnailUrl?: string;
}

export interface StyleCache {
  contentId: string;
  style: UserStyle;
  language: 'ko' | 'en';
  text: string;
}

export interface GeneratedMedia {
  id: string;
  contentId: string;
  type: 'video_script' | 'webtoon_prompt';
  text: string;
  createdAt: string;
  status: 'pending' | 'completed' | 'failed';
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed'
}