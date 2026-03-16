import type { UserId } from './user';
import type { BasketItem } from './basket';

export type DeliveryId = string;

export interface Delivery {
  id: DeliveryId;
  userId: UserId;
  items: BasketItem[];
  address: string;
  phone: string;
  email: string;
  paymentMethod: string;
  createdAt: string;
}

