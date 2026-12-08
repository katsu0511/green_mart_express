import type { Request, Response } from 'express';
import * as adminService from '@/services/adminService.js';
import type { OrderMonthInfo } from '@/types/orderMonthData.js';
import type { Category } from '@/lib/generated/prisma/client.js';

export const getDashboard = async (_req: Request, res: Response) => {
  const dashboardInfo = await adminService.getDashboard();
  res.status(200).json(dashboardInfo);
};

export const getOrdersByYearAndMonth = async (req: Request, res: Response) => {
  const { year, month } = req.validatedQuery as OrderMonthInfo;
  const orders = await adminService.getOrdersByYearAndMonth(year, month);
  res.status(200).json(orders);
};

export const getOrderMonths = async (_req: Request, res: Response) => {
  const orderMonths = await adminService.getOrderMonths();
  res.status(200).json(orderMonths);
};

export const getCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const category: Category = await adminService.getCategory(Number(id));
  res.status(200).json(category);
};

export const createCategory = async (req: Request, res: Response) => {
  const { name, slug } = req.body;
  const category: Category = await adminService.createCategory(name, slug);
  res.status(201).json(category);
};

export const updateCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, slug } = req.body;
  const category: Category = await adminService.updateCategory(Number(id), name, slug);
  res.status(200).json(category);
};

export const addStock = async (req: Request, res: Response) => {
  const productId = Number(req.params.id);
  const { quantity } = req.body;
  const product = await adminService.addStock(productId, quantity);
  res.status(200).json(product);
};

export const createProduct = async (req: Request, res: Response) => {
  const { categoryId, name, description, price, imageUrl, stock } = req.body;
  const product = await adminService.createProduct(categoryId, name, description, price, imageUrl, stock);
  res.status(201).json(product);
};

export const updateProduct = async (req: Request, res: Response) => {
  const productId = Number(req.params.id);
  const { categoryId, name, description, price, imageUrl } = req.body;
  const product = await adminService.updateProduct(productId, categoryId, name, description, price, imageUrl);
  res.status(200).json(product);
};

export const deleteProduct = async (req: Request, res: Response) => {
  const productId = Number(req.params.id);
  await adminService.deleteProduct(productId);
  res.status(204).send();
};
