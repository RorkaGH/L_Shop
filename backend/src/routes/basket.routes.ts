import { Router } from 'express';

import {
  addToBasketHandler,
  getBasketHandler,
  removeBasketItemHandler,
  updateBasketItemHandler,
} from '../controllers/basket.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const basketRouter = Router();

basketRouter.use(authMiddleware);

basketRouter.get('/', getBasketHandler);
basketRouter.post('/items', addToBasketHandler);
basketRouter.patch('/items/:productId', updateBasketItemHandler);
basketRouter.delete('/items/:productId', removeBasketItemHandler);

