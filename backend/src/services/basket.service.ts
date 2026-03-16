import { join } from 'node:path';

import { ENV } from '../config/env';
import type { Basket } from '../types/basket';
import { readJsonFile, writeJsonFile } from '../utils/fileDb';

const basketsPath = join(ENV.DATA_DIR, 'baskets.json');

async function getAllBaskets(): Promise<Basket[]> {
  return readJsonFile<Basket[]>(basketsPath, []);
}

async function saveAllBaskets(baskets: Basket[]): Promise<void> {
  await writeJsonFile<Basket[]>(basketsPath, baskets);
}

export async function getBasketByUserId(userId: string): Promise<Basket> {
  const baskets = await getAllBaskets();
  const found = baskets.find((b) => b.userId === userId);

  if (found) {
    return found;
  }

  const empty: Basket = {
    userId,
    items: [],
    updatedAt: new Date().toISOString(),
  };

  baskets.push(empty);
  await saveAllBaskets(baskets);
  return empty;
}

export async function addToBasket(
  userId: string,
  productId: string,
  quantity: number,
): Promise<Basket> {
  const baskets = await getAllBaskets();
  const existing = baskets.find((b) => b.userId === userId);

  const now = new Date().toISOString();

  if (!existing) {
    const basket: Basket = {
      userId,
      items: [{ productId, quantity }],
      updatedAt: now,
    };
    baskets.push(basket);
    await saveAllBaskets(baskets);
    return basket;
  }

  const item = existing.items.find((i) => i.productId === productId);
  if (item) {
    item.quantity += quantity;
  } else {
    existing.items.push({ productId, quantity });
  }
  existing.updatedAt = now;

  await saveAllBaskets(baskets);
  return existing;
}

export async function updateBasketItem(
  userId: string,
  productId: string,
  quantity: number,
): Promise<Basket> {
  const baskets = await getAllBaskets();
  const existing = baskets.find((b) => b.userId === userId);

  if (!existing) {
    throw new Error('Basket not found');
  }

  const item = existing.items.find((i) => i.productId === productId);
  if (!item) {
    throw new Error('Item not found in basket');
  }

  item.quantity = quantity;
  existing.updatedAt = new Date().toISOString();

  await saveAllBaskets(baskets);
  return existing;
}

export async function removeBasketItem(
  userId: string,
  productId: string,
): Promise<Basket> {
  const baskets = await getAllBaskets();
  const existing = baskets.find((b) => b.userId === userId);

  if (!existing) {
    throw new Error('Basket not found');
  }

  existing.items = existing.items.filter((i) => i.productId !== productId);
  existing.updatedAt = new Date().toISOString();

  await saveAllBaskets(baskets);
  return existing;
}

export async function clearBasket(userId: string): Promise<void> {
  const baskets = await getAllBaskets();
  const existing = baskets.find((b) => b.userId === userId);

  if (!existing) {
    return;
  }

  existing.items = [];
  existing.updatedAt = new Date().toISOString();

  await saveAllBaskets(baskets);
}

