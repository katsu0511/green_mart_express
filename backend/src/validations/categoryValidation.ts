import { z } from 'zod';

export const getCategorySchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const createCategorySchema = z.object({
  name: z.string().trim().min(1),
  slug: z.string().trim().min(1),
});
