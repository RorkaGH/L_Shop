import { Router } from 'express';

import { createDeliveryHandler } from '../controllers/delivery.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const deliveryRouter = Router();

deliveryRouter.use(authMiddleware);

deliveryRouter.post('/', createDeliveryHandler);

