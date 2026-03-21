import { Router } from 'express';

import { getCategoriesHandler, getProductsHandler } from '../controllers/products.controller';

export const productsRouter = Router();

productsRouter.get('/', getProductsHandler);
productsRouter.get('/categories', getCategoriesHandler);

