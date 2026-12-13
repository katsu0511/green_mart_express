import * as adminRepository from '@/repositories/adminRepository.js';
import type { Category } from '@/lib/generated/prisma/client.js';
import { AppError } from '@/lib/appError.js';
import type { Product } from '@/types/product.js';
import { dateToDateTimeString } from '@/lib/dateConvert.js';
import { findProductById } from '@/repositories/productRepository.js';

export const getDashboard = async () => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const [salesResult, orderCount, orderMonths] = await Promise.all([
      adminRepository.getMonthlySales(startOfMonth, startOfNextMonth),
      adminRepository.getMonthlyOrderCount(startOfMonth, startOfNextMonth),
      adminRepository.getOrderMonths()
    ]);

    const sales = salesResult._sum.totalAmount ?? 0;
    const months = orderMonths.map(orderMonth => ({ year: Number(orderMonth.year), month: Number(orderMonth.month) }));

    return { sales, orders: orderCount, months };
  } catch (error) {
    throw new Error('Failed to fetch dashboard information');
  }
};

export const getOrdersByYearAndMonth = async (year: number, month: number) => {
  try {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);
    const orders = await adminRepository.findOrders(startDate, endDate);
    return orders;
  } catch (error) {
    throw new Error('Failed to fetch orders');
  }
};

export const getOrderMonths = async () => {
  try {
    const orderMonths = await adminRepository.getOrderMonths();
    return orderMonths.map(orderMonth => ({ year: Number(orderMonth.year), month: Number(orderMonth.month) }));
  } catch (error) {
    throw new Error('Failed to fetch order months');
  }
};

export const getCategory = async (id: number): Promise<Category> => {
  const category = await adminRepository.findCategory(id);

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  return category;
};

export const createCategory = async (name: string, slug: string): Promise<Category> => {
  try {
    return await adminRepository.createCategory(name, slug);
  } catch (error) {
    throw new Error('Failed to create category');
  }
};

export const updateCategory = async (id: number, name: string, slug: string): Promise<Category> => {
  const category = await adminRepository.findCategory(id);

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  try {
    return await adminRepository.updateCategory(id, name, slug);
  } catch (error) {
    throw new Error('Failed to update category');
  }
};

export const addStock = async (productId: number, quantity: number) => {
  try {
    const updatedProduct = await adminRepository.updateStock(productId, quantity);
    const product: Product = {
      ...updatedProduct,
      createdAt: dateToDateTimeString(updatedProduct.createdAt),
      updatedAt: dateToDateTimeString(updatedProduct.updatedAt),
    };
    return product;
  } catch (error) {
    if (error instanceof AppError && error.statusCode === 404) {
      throw new AppError(404, 'Product not found');
    }
    throw new Error('Failed to add stock');
  }
};

export const createProduct = async (categoryId: number, name: string, description: string, price: number, imageUrl: string, stock: number) => {
  const category = await adminRepository.findCategoryById(categoryId);

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  try {
    const newProduct = await adminRepository.createProduct({ categoryId, name, description, price, imageUrl, stock });
    const product: Product = {
      ...newProduct,
      createdAt: dateToDateTimeString(newProduct.createdAt),
      updatedAt: dateToDateTimeString(newProduct.updatedAt),
    };
    return product;
  } catch (error) {
    throw new Error('Failed to create product');
  }
};

export const updateProduct = async (productId: number, categoryId: number, name: string, description: string, price: number, imageUrl: string) => {
  const category = await adminRepository.findCategoryById(categoryId);

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  const product = await findProductById(productId);

  if (!product) {
    throw new AppError(404, 'Product not found');
  }

  try {
    const updatedProduct = await adminRepository.updateProduct({ productId, categoryId, name, description, price, imageUrl });
    const product: Product = {
      ...updatedProduct,
      createdAt: dateToDateTimeString(updatedProduct.createdAt),
      updatedAt: dateToDateTimeString(updatedProduct.updatedAt),
    };
    return product;
  } catch (error) {
    throw new Error('Failed to update product');
  }
};

export const deleteProduct = async (productId: number) => {
  const product = await findProductById(productId);

  if (!product) {
    throw new AppError(404, 'Product not found');
  }

  try {
    adminRepository.deleteProduct(productId);
  } catch (error) {
    throw new Error('Failed to delete product');
  }
};
