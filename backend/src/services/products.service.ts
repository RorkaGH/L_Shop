import { join } from 'node:path';

import { ENV } from '../config/env';
import type { Product } from '../types/product';
import { readJsonFile } from '../utils/fileDb';

const productsPath = join(ENV.DATA_DIR, 'products.json');

export interface ProductsQuery {
  search?: string;
  sort?: 'price_asc' | 'price_desc';
  category?: string;
  available?: 'true' | 'false';
}

export async function getAllProducts(): Promise<Product[]> {
  return readJsonFile<Product[]>(productsPath, []);
}

export async function queryProducts(query: ProductsQuery): Promise<Product[]> {
  const all = await getAllProducts();

  let filtered = all;

  if (query.search) {
    const q = query.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
    );
  }

  if (query.category) {
    filtered = filtered.filter((p) => p.category === query.category);
  }

  if (query.available) {
    const flag = query.available === 'true';
    filtered = filtered.filter((p) => p.available === flag);
  }

  if (query.sort === 'price_asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (query.sort === 'price_desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  return filtered;
}

