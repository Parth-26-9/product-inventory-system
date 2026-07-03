import { body, param } from 'express-validator';

export const createCategoryRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Category name is required')
    .isLength({ max: 100 })
    .withMessage('Category name must be at most 100 characters'),
];

export const findByNameRules = [
  body('name').trim().notEmpty().withMessage('Category name is required'),
];

export const categoryIdRules = [
  param('id').isMongoId().withMessage('Invalid category id'),
];
