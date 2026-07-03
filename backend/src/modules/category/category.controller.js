import * as categoryService from './category.service.js';
import { sendSuccess } from '../../utils/ApiResponse.js';

export const createCategory = async (req, res) => {
  const category = await categoryService.createCategory(req.body);
  sendSuccess(res, { statusCode: 201, message: 'Category created', data: category });
};

export const getCategoryByName = async (req, res) => {
  const category = await categoryService.getCategoryByName(req.body.name);
  sendSuccess(res, { message: 'Category fetched', data: category });
};

export const getCategories = async (req, res) => {
  const categories = await categoryService.getAllCategories();
  sendSuccess(res, { message: 'Categories fetched', data: categories });
};

export const deleteCategory = async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  sendSuccess(res, { message: 'Category deleted' });
};
