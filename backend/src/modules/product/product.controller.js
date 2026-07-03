import * as productService from './product.service.js';
import { sendSuccess } from '../../utils/ApiResponse.js';

export const createProduct = async (req, res) => {
  const product = await productService.createProduct(req.body);
  sendSuccess(res, { statusCode: 201, message: 'Product created', data: product });
};

export const getProducts = async (req, res) => {
  const { page, limit, search, categories } = req.query;
  const result = await productService.getProducts({ page, limit, search, categories });
  sendSuccess(res, { message: 'Products fetched', data: result });
};

export const deleteProduct = async (req, res) => {
  await productService.deleteProduct(req.params.id);
  sendSuccess(res, { message: 'Product deleted' });
};
