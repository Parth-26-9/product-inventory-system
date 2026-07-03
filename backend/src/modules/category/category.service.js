import * as categoryRepository from './category.repository.js';
import { ApiError } from '../../utils/ApiError.js';

export const createCategory = async ({ name }) => {
  const existing = await categoryRepository.findByName(name);
  if (existing) {
    throw new ApiError(409, 'Category already exists');
  }
  return categoryRepository.create({ name });
};

export const getCategoryByName = async (name) => {
  const category = await categoryRepository.findByName(name);
  if (!category) {
    throw new ApiError(404, 'Category not found');
  }
  return category;
};

export const getAllCategories = () => categoryRepository.findAll();

export const deleteCategory = async (id) => {
  const deleted = await categoryRepository.deleteById(id);
  if (!deleted) {
    throw new ApiError(404, 'Category not found');
  }
  return deleted;
};
