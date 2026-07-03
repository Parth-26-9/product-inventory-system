import styles from './ProductList.module.css';
import Input from '../common/Input';
import MultiSelect from '../common/MultiSelect';
import Tag from '../common/Tag';
import Button from '../common/Button';
import Pagination from '../common/Pagination';
import { useProductList } from './useProductList.js';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

const ProductList = ({ categories = [], refreshKey }) => {
  const {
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
    setSelectedCategories,
  } = useProductList({ refreshKey });

  const categoryOptions = categories.map((c) => ({ value: c._id, label: c.name }));

  const onDeleteClick = (product) => {
    if (window.confirm(`Delete "${product.name}"?`)) {
      handleDelete(product._id);
    }
  };

  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>Products</h2>

      <div className={styles.filters}>
        <div className={styles.filterItem}>
          <Input
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name…"
          />
        </div>
        <div className={styles.filterItem}>
          <MultiSelect
            options={categoryOptions}
            selected={selectedCategories}
            onChange={setSelectedCategories}
            placeholder="Filter by categories…"
          />
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}
      {isLoading && <p className={styles.muted}>Loading…</p>}
      {!isLoading && !error && products.length === 0 && (
        <p className={styles.muted}>No products found.</p>
      )}

      {!isLoading && products.length > 0 && (
        <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Categories</th>
              <th>Added on</th>
              <th aria-label="actions" />
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>
                  <div className={styles.tags}>
                    {product.categories.map((category) => (
                      <Tag key={category._id}>{category.name}</Tag>
                    ))}
                  </div>
                </td>
                <td className={styles.muted}>{formatDate(product.createdAt)}</td>
                <td className={styles.actions}>
                  <Button variant="danger" onClick={() => onDeleteClick(product)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  );
};

export default ProductList;
