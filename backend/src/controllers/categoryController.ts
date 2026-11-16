import type { Request, Response } from 'express';
import type { Category } from '@/lib/generated/prisma/client.js';
import * as categoryService from '@/services/categoryService.js';

export const getCategories = async (_req: Request, res: Response) => {
  const categories: Category[] = await categoryService.getCategories();
  res.status(200).json(categories);
};

export const getCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const category: Category = await categoryService.getCategory(Number(id));
  res.status(200).json(category);
};

export const updateCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, slug } = req.body;
  const category: Category = await categoryService.updateCategory(Number(id), name, slug);
  res.status(200).json(category);
};
