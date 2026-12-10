import { Router } from 'express';
import { authMiddleware } from '@/middlewares/authMiddleware.js';
import { requireRole } from '@/middlewares/requireRole.js';
import { Role } from '@/lib/generated/prisma/client.js';
import { getDashboard, getOrdersByYearAndMonth, getOrderMonths, getCategory, createCategory, updateCategory, addStock, createProduct, updateProduct, deleteProduct } from '@/controllers/adminController.js';
import { validate } from '@/middlewares/validateMiddleware.js';
import { getOrdersSchema, getCategorySchema, createCategorySchema, adminProductIdSchema, stockUpdateSchema, createProductSchema, updateProductSchema } from '@/validations/adminValidation.js';

const router = Router();

router.get('/', authMiddleware, requireRole(Role.ADMIN), getDashboard);
router.get('/orders', authMiddleware, requireRole(Role.ADMIN), validate(getOrdersSchema, 'query'), getOrdersByYearAndMonth);
router.get('/orders/months', authMiddleware, requireRole(Role.ADMIN), getOrderMonths);
router.get('/categories/:id', authMiddleware, requireRole(Role.ADMIN), validate(getCategorySchema, 'params'), getCategory);
router.post('/categories', authMiddleware, requireRole(Role.ADMIN), validate(createCategorySchema, 'body'), createCategory);
router.put('/categories/:id', authMiddleware, requireRole(Role.ADMIN), validate(getCategorySchema, 'params'), validate(createCategorySchema, 'body'), updateCategory);
router.patch('/products/:id/stock', authMiddleware, requireRole(Role.ADMIN), validate(adminProductIdSchema, 'params'), validate(stockUpdateSchema, 'body'), addStock);
router.post('/products', authMiddleware, requireRole(Role.ADMIN), validate(createProductSchema, 'body'), createProduct);
router.put('/products/:id', authMiddleware, requireRole(Role.ADMIN), validate(adminProductIdSchema, 'params'), validate(updateProductSchema, 'body'), updateProduct);
router.delete('/products/:id', authMiddleware, requireRole(Role.ADMIN), validate(adminProductIdSchema, 'params'), deleteProduct);

export default router;
