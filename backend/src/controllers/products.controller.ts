import type { Request, Response } from 'express';

import { getAllProducts, queryProducts } from '../services/products.service';

export async function getProductsHandler(req: Request, res: Response): Promise<void> {
  const products = await queryProducts({
    search: req.query.search as string | undefined,
    sort: req.query.sort as 'price_asc' | 'price_desc' | undefined,
    category: req.query.category as string | undefined,
    available: req.query.available as 'true' | 'false' | undefined,
  });

  res.json(products);
}

export async function getCategoriesHandler(_req: Request, res: Response): Promise<void> {
  const products = await getAllProducts();
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))].sort();
  res.json(categories);
}

