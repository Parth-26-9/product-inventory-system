import axiosClient from './axiosClient.js';

export const getCategories = () => axiosClient.get('/categories');
