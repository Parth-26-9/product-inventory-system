import { useState } from 'react';
import ProductForm from '../../components/ProductForm/ProductForm.jsx';
import ProductList from '../../components/ProductList/ProductList.jsx';
import { useCategories } from '../../hooks/useCategories.js';

const ProductsPage = () => {
  const { categories } = useCategories();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCreated = () => setRefreshKey((key) => key + 1);

  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1>Product Inventory</h1>

      <ProductForm categories={categories} onCreated={handleCreated} />

      <ProductList categories={categories} refreshKey={refreshKey} />
    </main>
  );
};

export default ProductsPage;
