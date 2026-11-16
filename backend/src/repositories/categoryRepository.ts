import type { Category } from '@/lib/generated/prisma/client.js';
import prisma from '@/lib/prisma.js';

export const findCategories = (): Promise<Category[]> => prisma.category.findMany();

export const updateCategory = (id: number, name: string, slug: string): Promise<Category> => {
  return prisma.category.update({
    where: {
      id,
    },
    data: {
      name,
      slug,
    },
  });
};
