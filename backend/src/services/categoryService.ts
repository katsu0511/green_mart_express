import type { Category } from '@/lib/generated/prisma/client.js';
import * as categoryRepository from '@/repositories/categoryRepository.js';
import { AppError } from '@/lib/appError.js';

export const getCategories = async (): Promise<Category[]> => {
  try {
    return await categoryRepository.findCategories();
  } catch (error) {
    throw new Error('Failed to fetch categories');
  }
};

export const getCategory = async (id: number): Promise<Category> => {
  const category = await categoryRepository.findCategory(id);

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  return category;
};

export const updateCategory = async (id: number, name: string, slug: string): Promise<Category> => {
  const category = await categoryRepository.findCategory(id);

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  try {
    return await categoryRepository.updateCategory(id, name, slug);
  } catch (error) {
    throw new Error('Failed to update category');
  }
};
