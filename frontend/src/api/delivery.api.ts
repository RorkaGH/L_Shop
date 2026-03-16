import { apiFetch } from './client';

export interface DeliveryRequest {
  address: string;
  phone: string;
  email: string;
  paymentMethod: string;
}

export interface Delivery {
  id: string;
  createdAt: string;
}

export function createDelivery(data: DeliveryRequest): Promise<Delivery> {
  return apiFetch<Delivery, DeliveryRequest>('/delivery', {
    method: 'POST',
    body: data,
  });
}

