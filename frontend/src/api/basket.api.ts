import { apiFetch } from './client';

export interface BasketItem {
  productId: string;
  quantity: number;
}

export interface Basket {
  userId: string;
  items: BasketItem[];
  updatedAt: string;
}

export function getBasket(): Promise<Basket> {
  return apiFetch<Basket>('/basket');
}

export function addToBasket(productId: string, quantity: number): Promise<Basket> {
  return apiFetch<Basket, { productId: string; quantity: number }>('/basket/items', {
    method: 'POST',
    body: { productId, quantity },
  });
}

export function updateBasketItem(
  productId: string,
  quantity: number,
): Promise<Basket> {
  return apiFetch<Basket, { quantity: number }>(`/basket/items/${productId}`, {
    method: 'PATCH',
    body: { quantity },
  });
}

export function removeBasketItem(productId: string): Promise<Basket> {
  return apiFetch<Basket>(`/basket/items/${productId}`, {
    method: 'DELETE',
  });
}

