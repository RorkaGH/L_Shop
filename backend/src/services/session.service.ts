import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

import { ENV } from '../config/env.js';
import type { Session, SessionId } from '../types/session.js';
import { generateId } from '../utils/id.js';
import { readJsonFile, writeJsonFile } from '../utils/fileDb.js';

const sessionsPath = fileURLToPath(new URL('sessions.json', ENV.DATA_DIR));

async function getAllSessions(): Promise<Session[]> {
  return readJsonFile<Session[]>(sessionsPath, []);
}

async function saveAllSessions(sessions: Session[]): Promise<void> {
  await writeJsonFile<Session[]>(sessionsPath, sessions);
}

export async function createSession(userId: string): Promise<Session> {
  const sessions = await getAllSessions();
  const now = Date.now();
  const session: Session = {
    id: generateId(),
    userId,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + ENV.SESSION_TTL_MS).toISOString(),
  };
  sessions.push(session);
  await saveAllSessions(sessions);
  return session;
}

export async function getSessionById(id: SessionId): Promise<Session | undefined> {
  const sessions = await getAllSessions();
  return sessions.find((s) => s.id === id);
}

export async function deleteSession(id: SessionId): Promise<void> {
  const sessions = await getAllSessions();
  const filtered = sessions.filter((s) => s.id !== id);
  await saveAllSessions(filtered);
}

