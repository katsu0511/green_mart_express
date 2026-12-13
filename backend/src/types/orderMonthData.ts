import { z } from 'zod';
import type { getOrdersSchema } from '@/validations/adminValidation.js';

export type OrderMonthInfo = z.infer<typeof getOrdersSchema>;
