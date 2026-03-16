import type { UserId } from './user';

export type SessionId = string;

export interface Session {
  id: SessionId;
  userId: UserId;
  createdAt: string;
  expiresAt: string;
}

