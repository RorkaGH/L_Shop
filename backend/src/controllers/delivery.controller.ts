import type { Response } from 'express';

import type { AuthenticatedRequest } from '../middlewares/auth.middleware';
import {
  createDelivery,
  type CreateDeliveryPayload,
} from '../services/delivery.service';

export async function createDeliveryHandler(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> {
  if (!req.userId) {
    res.status(401).json({ message: 'Not authenticated' });
    return;
  }

  const body = req.body as CreateDeliveryPayload;

  if (!body.address || !body.phone || !body.email || !body.paymentMethod) {
    res.status(400).json({ message: 'Missing required fields' });
    return;
  }

  try {
    const { delivery } = await createDelivery(req.userId, body);
    res.status(201).json(delivery);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
}

