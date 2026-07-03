import { useState } from 'react';
import { createProduct } from '../../api/productApi.js';

const INITIAL_VALUES = { name: '', description: '', quantity: '', categories: [] };

export const useProductForm = ({ onSuccess } = {}) => {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSubmitSuccess('');
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (selected) => {
    setValues((prev) => ({ ...prev, categories: selected }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Name is required';
    }

    if (values.quantity === '') {
      nextErrors.quantity = 'Quantity is required';
    } else if (!Number.isInteger(Number(values.quantity)) || Number(values.quantity) < 0) {
      nextErrors.quantity = 'Quantity must be a whole number ≥ 0';
    }

    if (values.categories.length === 0) {
      nextErrors.categories = 'Select at least one category';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');
    setSubmitSuccess('');

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await createProduct({
        name: values.name.trim(),
        description: values.description.trim(),
        quantity: Number(values.quantity),
        categories: values.categories,
      });

      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitSuccess('Product added successfully');
      if (onSuccess) onSuccess();
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    isSubmitting,
    submitError,
    submitSuccess,
    handleChange,
    handleCategoryChange,
    handleSubmit,
  };
};
