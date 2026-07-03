import { body, query, param } from 'express-validator';

export const createProductRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ max: 150 })
    .withMessage('Product name must be at most 150 characters'),

  body('description')
    .optional()
    .trim()
    .isString()
    .withMessage('Description must be a string'),

  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .bail()
    .isInt({ min: 0 })
    .withMessage('Quantity must be a whole number >= 0'),

  body('categories')
    .isArray({ min: 1 })
    .withMessage('Select at least one category'),

  body('categories.*')
    .isMongoId()
    .withMessage('Invalid category id'),
];


export const listProductRules = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('limit must be between 1 and 100'),
];

export const productIdRules = [
  param('id').isMongoId().withMessage('Invalid product id'),
];
