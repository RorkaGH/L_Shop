import type { Request, Response } from 'express';

import { ENV } from '../config/env.js';
import { createSession } from '../services/session.service.js';
import {
  registerUser,
  validateUserCredentials,
  type LoginPayload,
  type RegisterPayload,
} from '../services/auth.service.js';

export async function registerHandler(req: Request, res: Response): Promise<void> {
  const body = req.body as RegisterPayload;

  // Простая валидация, можно расширить
  if (!body.name || !body.email || !body.login || !body.phone || !body.password) {
    res.status(400).json({ message: 'Missing required fields' });
    return;
  }

  try {
    const user = await registerUser(body);
    const session = await createSession(user.id);

    res
      .cookie(ENV.SESSION_COOKIE_NAME, session.id, {
        httpOnly: true,
        maxAge: ENV.SESSION_TTL_MS,
      })
      .status(201)
      .json({ id: user.id, name: user.name, email: user.email, login: user.login, phone: user.phone });
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
}

export async function loginHandler(req: Request, res: Response): Promise<void> {
  const body = req.body as LoginPayload;

  if (!body.loginOrEmailOrPhone || !body.password) {
    res.status(400).json({ message: 'Missing credentials' });
    return;
  }

  const user = await validateUserCredentials(body);

  if (!user) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const session = await createSession(user.id);

  res
    .cookie(ENV.SESSION_COOKIE_NAME, session.id, {
      httpOnly: true,
      maxAge: ENV.SESSION_TTL_MS,
    })
    .json({ id: user.id, name: user.name, email: user.email, login: user.login, phone: user.phone });
}

