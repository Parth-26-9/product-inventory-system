import { useState, useEffect, useCallback } from 'react';
import { getProducts, deleteProduct } from '../../api/productApi.js';

const LIMIT = 5;
const SEARCH_DEBOUNCE_MS = 400;

export const useProductList = ({ refreshKey } = {}) => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const handleCategoryFilter = (nextSelected) => {
    setSelectedCategories(nextSelected);
    setPage(1);
  };

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const params = { page, limit: LIMIT };
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
      if (selectedCategories.length) params.categories = selectedCategories.join(',');

      const res = await getProducts(params);
      setProducts(res.data.items);
      setTotalPages(res.data.pagination.totalPages);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [page, debouncedSearch, selectedCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts, refreshKey]);

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      if (products.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        fetchProducts();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return {
    products,
    page,
    totalPages,
    isLoading,
    error,
    setPage,
    handleDelete,
    search,
    setSearch,
    selectedCategories,
    setSelectedCategories: handleCategoryFilter,
  };
};
