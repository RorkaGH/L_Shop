import type { NextFunction, Request, Response } from 'express';

// Простая централизованная обработка ошибок
export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // eslint-disable-next-line no-console
  console.error(err);

  res.status(500).json({
    message: 'Internal server error',
  });
}

