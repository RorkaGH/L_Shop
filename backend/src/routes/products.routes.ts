import { Router } from 'express';

import { getProductsHandler } from '../controllers/products.controller';

export const productsRouter = Router();

productsRouter.get('/', getProductsHandler);

