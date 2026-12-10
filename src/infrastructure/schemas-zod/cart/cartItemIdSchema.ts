import { z } from 'zod';

export const cartItemIdSchema = z.object({
  id: z.uuid('El ID debe ser un UUID válido'),
});
