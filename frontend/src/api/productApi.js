import axiosClient from './axiosClient.js';

export const getProducts = (params) => axiosClient.get('/products', { params });

export const createProduct = (payload) => axiosClient.post('/product', payload);

export const deleteProduct = (id) => axiosClient.delete(`/product/${id}`);
