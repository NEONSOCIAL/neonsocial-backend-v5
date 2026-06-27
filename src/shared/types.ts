export interface JWTPayload {
  sub: string;
  email: string;
  iat?: number;
  exp?: number;
}

export interface PostFeatures {
  recency: number;
  similarity: number;
  completionRate: number;
  watchTimeRatio: number;
  engagement: number;
  trending: number;
  saveRatio: number;
}

export interface SearchResult {
  users: Array<{ id: string; username: string; fullName?: string; avatarUrl?: string; verified?: boolean }>;
  posts: Array<{ id: string; caption?: string; rankingScore: number; thumbnailUrl?: string }>;
  tags: Array<{ id: string; name: string; usageCount?: number }>;
}

export interface NotificationPayload {
  userId: string;
  type: string;
  message: string;
  actorId?: string;
  contentId?: string;
}

export interface UserEventPayload {
  userId: string;
  sessionId: string;
  type: 'VIEW' | 'LIKE' | 'COMMENT' | 'SHARE' | 'SAVE';
  payload?: Record<string, unknown>;
}
