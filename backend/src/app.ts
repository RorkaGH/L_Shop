import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import { ENV } from './config/env.js';
import { authRouter } from './routes/auth.routes.js';
import { productsRouter } from './routes/products.routes.js';
import { basketRouter } from './routes/basket.routes.js';
import { deliveryRouter } from './routes/delivery.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: 'http://localhost:5173',
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(cookieParser());

  app.use('/auth', authRouter);
  app.use('/products', productsRouter);
  app.use('/basket', basketRouter);
  app.use('/delivery', deliveryRouter);

  app.use(errorMiddleware);

  return app;
};

