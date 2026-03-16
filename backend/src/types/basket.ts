import type { ProductId } from './product';
import type { UserId } from './user';

export interface BasketItem {
  productId: ProductId;
  quantity: number;
}

export interface Basket {
  userId: UserId;
  items: BasketItem[];
  updatedAt: string;
}

