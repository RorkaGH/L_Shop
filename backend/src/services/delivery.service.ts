import { join } from 'node:path';

import { ENV } from '../config/env';
import type { Basket } from '../types/basket';
import type { Delivery } from '../types/delivery';
import { readJsonFile, writeJsonFile } from '../utils/fileDb';
import { generateId } from '../utils/id';
import { clearBasket, getBasketByUserId } from './basket.service';

const deliveriesPath = join(ENV.DATA_DIR, 'deliveries.json');

async function getAllDeliveries(): Promise<Delivery[]> {
  return readJsonFile<Delivery[]>(deliveriesPath, []);
}

async function saveAllDeliveries(deliveries: Delivery[]): Promise<void> {
  await writeJsonFile<Delivery[]>(deliveriesPath, deliveries);
}

export interface CreateDeliveryPayload {
  address: string;
  phone: string;
  email: string;
  paymentMethod: string;
}

export async function createDelivery(
  userId: string,
  payload: CreateDeliveryPayload,
): Promise<{ delivery: Delivery; basket: Basket }> {
  const basket = await getBasketByUserId(userId);

  if (basket.items.length === 0) {
    throw new Error('Basket is empty');
  }

  const deliveries = await getAllDeliveries();

  const now = new Date().toISOString();
  const delivery: Delivery = {
    id: generateId(),
    userId,
    items: basket.items,
    address: payload.address,
    phone: payload.phone,
    email: payload.email,
    paymentMethod: payload.paymentMethod,
    createdAt: now,
  };

  deliveries.push(delivery);
  await saveAllDeliveries(deliveries);
  await clearBasket(userId);

  return { delivery, basket };
}

