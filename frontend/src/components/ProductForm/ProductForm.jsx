import styles from './ProductForm.module.css';
import Input from '../common/Input';
import MultiSelect from '../common/MultiSelect';
import Button from '../common/Button';
import { useProductForm } from './useProductForm.js';

const ProductForm = ({ categories = [], onCreated }) => {
  const {
    values,
    errors,
    isSubmitting,
    submitError,
    submitSuccess,
    handleChange,
    handleCategoryChange,
    handleSubmit,
  } = useProductForm({ onSuccess: onCreated });

  const categoryOptions = categories.map((c) => ({ value: c._id, label: c.name }));

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.title}>Add Product</h2>

      {submitError && <div className={styles.banner}>{submitError}</div>}
      {submitSuccess && <div className={styles.success}>{submitSuccess}</div>}

      <fieldset className={styles.fieldset} disabled={isSubmitting}>
        <Input
          label="Name"
          name="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="e.g. Wireless Mouse"
        />

        <Input
          label="Description"
          name="description"
          value={values.description}
          onChange={handleChange}
          multiline
          placeholder="Optional"
        />

        <Input
          label="Quantity"
          name="quantity"
          type="number"
          min="0"
          value={values.quantity}
          onChange={handleChange}
          error={errors.quantity}
        />

        <div className={styles.field}>
          <label className={styles.label}>Categories</label>
          <MultiSelect
            options={categoryOptions}
            selected={values.categories}
            onChange={handleCategoryChange}
            placeholder="Select categories…"
          />
          {errors.categories && <span className={styles.error}>{errors.categories}</span>}
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Add Product'}
        </Button>
      </fieldset>
    </form>
  );
};

export default ProductForm;
