import { Router } from 'express';

import * as productController from './product.controller.js';
import {
  createProductRules,
  listProductRules,
  productIdRules,
} from './product.validation.js';
import { validate } from '../../middlewares/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

export const productRoutes = Router();

productRoutes.post(
  '/product',
  createProductRules,
  validate,
  asyncHandler(productController.createProduct)
);

productRoutes.get(
  '/products',
  listProductRules,
  validate,
  asyncHandler(productController.getProducts)
);

productRoutes.delete(
  '/product/:id',
  productIdRules,
  validate,
  asyncHandler(productController.deleteProduct)
);

