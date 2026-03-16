import type { Response } from 'express';

import type { AuthenticatedRequest } from '../middlewares/auth.middleware';
import {
  addToBasket,
  getBasketByUserId,
  removeBasketItem,
  updateBasketItem,
} from '../services/basket.service';

export async function getBasketHandler(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> {
  if (!req.userId) {
    res.status(401).json({ message: 'Not authenticated' });
    return;
  }

  const basket = await getBasketByUserId(req.userId);
  res.json(basket);
}

export async function addToBasketHandler(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> {
  if (!req.userId) {
    res.status(401).json({ message: 'Not authenticated' });
    return;
  }

  const { productId, quantity } = req.body as { productId: string; quantity: number };

  if (!productId || !quantity || quantity <= 0) {
    res.status(400).json({ message: 'Invalid payload' });
    return;
  }

  const basket = await addToBasket(req.userId, productId, quantity);
  res.status(201).json(basket);
}

export async function updateBasketItemHandler(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> {
  if (!req.userId) {
    res.status(401).json({ message: 'Not authenticated' });
    return;
  }

  const productId = req.params.productId;
  const { quantity } = req.body as { quantity: number };

  if (!quantity || quantity <= 0) {
    res.status(400).json({ message: 'Invalid quantity' });
    return;
  }

  try {
    const basket = await updateBasketItem(req.userId, productId, quantity);
    res.json(basket);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
}

export async function removeBasketItemHandler(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> {
  if (!req.userId) {
    res.status(401).json({ message: 'Not authenticated' });
    return;
  }

  const productId = req.params.productId;

  try {
    const basket = await removeBasketItem(req.userId, productId);
    res.json(basket);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
}

