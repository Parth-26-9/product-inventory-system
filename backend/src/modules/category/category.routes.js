import { Router } from 'express';

import * as categoryController from './category.controller.js';
import {
  createCategoryRules,
  findByNameRules,
  categoryIdRules,
} from './category.validation.js';
import { validate } from '../../middlewares/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

export const categoryRoutes = Router();

categoryRoutes.post(
  '/',
  createCategoryRules,
  validate,
  asyncHandler(categoryController.createCategory)
);

categoryRoutes.post(
  '/category',
  findByNameRules,
  validate,
  asyncHandler(categoryController.getCategoryByName)
);

categoryRoutes.get('/categories', asyncHandler(categoryController.getCategories));

categoryRoutes.delete(
  '/category/:id',
  categoryIdRules,
  validate,
  asyncHandler(categoryController.deleteCategory)
);
