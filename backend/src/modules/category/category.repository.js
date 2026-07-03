
import { Category } from './category.model.js';

export const create = (data) => Category.create(data);

export const findByName = (name) => Category.findOne({ name });

export const findById = (id) => Category.findById(id);

export const findAll = (filter = {}) => Category.find(filter).sort({ name: 1 });

export const deleteById = (id) => Category.findByIdAndDelete(id);

export const count = (filter = {}) => Category.countDocuments(filter);
