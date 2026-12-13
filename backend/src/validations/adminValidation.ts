import { z } from 'zod';

export const getOrdersSchema = z.object({
  year: z.coerce.number().int().positive().min(2001),
  month: z.coerce.number().int().min(1).max(12),
});

export const getCategorySchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const createCategorySchema = z.object({
  name: z.string().trim().min(1),
  slug: z.string().trim().min(1),
});

export const adminProductIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const stockUpdateSchema = z.object({
  quantity: z.coerce.number().int().positive(),
});

export const createProductSchema = z.object({
  categoryId: z.coerce.number().int().positive(),
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.coerce.number().int().positive(),
  imageUrl: z.union([z.url(), z.literal('')]),
  stock: z.coerce.number().int().nonnegative(),
});

export const updateProductSchema = z.object({
  categoryId: z.coerce.number().int().positive(),
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.coerce.number().int().positive(),
  imageUrl: z.union([z.url(), z.literal('')]),
});
