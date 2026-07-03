import mongoose from 'mongoose';

import * as productRepository from './product.repository.js';
import * as categoryRepository from '../category/category.repository.js';
import { ApiError } from '../../utils/ApiError.js';

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const createProduct = async ({ name, description, quantity, categories = [] }) => {
  const existing = await productRepository.findByName(name);
  if (existing) {
    throw new ApiError(409, 'Product name already exists');
  }

  const uniqueCategories = [...new Set(categories.map(String))];
  const found = await categoryRepository.count({ _id: { $in: uniqueCategories } });
  if (found !== uniqueCategories.length) {
    throw new ApiError(422, 'One or more categories do not exist');
  }

  return productRepository.create({
    name,
    description,
    quantity,
    categories: uniqueCategories,
  });
};

export const getProducts = async ({ page, limit, search, categories } = {}) => {
  const currentPage = Math.max(1, Number(page) || 1);
  const perPage = Math.min(MAX_LIMIT, Math.max(1, Number(limit) || DEFAULT_LIMIT));
  const skip = (currentPage - 1) * perPage;

  const match = {};

  if (search && String(search).trim()) {
    match.name = { $regex: escapeRegex(String(search).trim()), $options: 'i' };
  }

  const rawCategories = Array.isArray(categories)
    ? categories
    : categories
      ? String(categories).split(',')
      : [];
  const categoryIds = rawCategories
    .map((c) => String(c).trim())
    .filter((c) => mongoose.isValidObjectId(c))
    .map((c) => new mongoose.Types.ObjectId(c));

  if (categoryIds.length > 0) {
    match.categories = { $in: categoryIds };
  }

  const { items, total } = await productRepository.findManyPaginated({
    match,
    skip,
    limit: perPage,
  });

  return {
    items,
    pagination: {
      total,
      page: currentPage,
      limit: perPage,
      totalPages: Math.ceil(total / perPage),
    },
  };
};

export const deleteProduct = async (id) => {
  const deleted = await productRepository.deleteById(id);
  if (!deleted) {
    throw new ApiError(404, 'Product not found');
  }
  return deleted;
};
