import { z } from 'zod';

const queryNumber = (defaultValue?: number) =>
  z.preprocess((value) => {
    if (value === undefined || value === '') {
      return defaultValue;
    }

    if (typeof value === 'string' && value.trim() === '') {
      return defaultValue;
    }

    return Number(value);
  }, z.number().optional());

export const productFiltersSchema = z
  .object({
    search: z.string().trim().optional(),

    categoryId: z.string().pipe(z.uuid()).optional(),

    minPrice: queryNumber().pipe(z.number().min(0).optional()),

    maxPrice: queryNumber().pipe(z.number().min(0).optional()),

    active: z
      .string()
      .pipe(z.enum(['true', 'false']))
      .transform((value) => value === 'true')
      .optional(),

    sortBy: z.enum(['name', 'price', 'stock', 'createdAt']).optional(),

    sortOrder: z.enum(['asc', 'desc']).optional(),

    page: queryNumber(1).pipe(z.number().int().min(1)),

    limit: queryNumber(10).pipe(z.number().int().min(1).max(100)),
  })
  .strict()
  .refine(
    (filters) =>
      filters.minPrice === undefined ||
      filters.maxPrice === undefined ||
      filters.minPrice <= filters.maxPrice,
    {
      message: 'El precio mínimo no puede superar el precio máximo',
      path: ['minPrice'],
    },
  );
