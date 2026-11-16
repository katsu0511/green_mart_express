import { Router } from 'express';
import { getCategories, getCategory, updateCategory } from '@/controllers/categoryController.js';
import { authMiddleware } from '@/middlewares/authMiddleware.js';
import { requireRole } from '@/middlewares/requireRole.js';
import { Role } from '@/lib/generated/prisma/browser.js';
import { validate } from '@/middlewares/validateMiddleware.js';
import { createCategorySchema, getCategorySchema } from '@/validations/categoryValidation.js';

const router = Router();

router.get('/', getCategories);
router.get('/:id', authMiddleware, requireRole(Role.ADMIN), validate(getCategorySchema, 'params'), getCategory);
router.put('/:id', authMiddleware, requireRole(Role.ADMIN), validate(getCategorySchema, 'params'), validate(createCategorySchema, 'body'), updateCategory);

export default router;
