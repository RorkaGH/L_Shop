import { apiFetch } from './client';

import type { Product } from '@types/product';

export interface ProductsQuery {
  search?: string;
  sort?: 'price_asc' | 'price_desc';
  category?: string;
  available?: 'true' | 'false';
}

export function getProducts(params: ProductsQuery = {}): Promise<Product[]> {
  const query = new URLSearchParams();

  if (params.search) query.set('search', params.search);
  if (params.sort) query.set('sort', params.sort);
  if (params.category) query.set('category', params.category);
  if (params.available) query.set('available', params.available);

  const qs = query.toString();
  const url = qs ? `/products?${qs}` : '/products';

  return apiFetch<Product[]>(url);
}

export function getCategories(): Promise<string[]> {
  return apiFetch<string[]>('/products/categories');
}
