import type { NextFunction, Request, Response } from 'express';

import { ENV } from '../config/env.js';
import { getSessionById } from '../services/session.service.js';

export interface AuthenticatedRequest extends Request {
  userId?: string;
}

export async function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const sessionId = req.cookies?.[ENV.SESSION_COOKIE_NAME];

  if (!sessionId) {
    res.status(401).json({ message: 'Not authenticated' });
    return;
  }

  const session = await getSessionById(sessionId);

  if (!session) {
    res.status(401).json({ message: 'Invalid session' });
    return;
  }

  const now = Date.now();
  if (new Date(session.expiresAt).getTime() <= now) {
    res.status(401).json({ message: 'Session expired' });
    return;
  }

  req.userId = session.userId;
  next();
}

