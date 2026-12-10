import { z } from 'zod';

export const addItemToCartSchema = z
  .object({
    productId: z.uuid('El ID debe ser un UUID válido'),
    quantity: z.number().int().positive(),
  })
  .strict();
