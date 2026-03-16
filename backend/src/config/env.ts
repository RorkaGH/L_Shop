export const ENV = {
  PORT: Number(process.env.PORT) || 4000,
  DATA_DIR: new URL('../../data/', import.meta.url),
  SESSION_COOKIE_NAME: 'lshop_session',
  SESSION_TTL_MS: 10 * 60 * 1000, // 10 минут
};

