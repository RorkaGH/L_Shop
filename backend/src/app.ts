import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import { authRouter } from './routes/auth.routes';
import { basketRouter } from './routes/basket.routes';
import { deliveryRouter } from './routes/delivery.routes';
import { errorMiddleware } from './middlewares/error.middleware';
import { productsRouter } from './routes/products.routes';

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

  app.use('/api/auth', authRouter);
  app.use('/api/products', productsRouter);
  app.use('/api/basket', basketRouter);
  app.use('/api/delivery', deliveryRouter);

  app.use(errorMiddleware);

  return app;
};

