import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Category } from '../modules/category/category.model.js';
import { ApiError } from '../utils/ApiError.js';
import {addOrUpdateCategory} from '../modules/category/category.repository.js'

const CATEGORIES = [{name:'Electronics'}, {name:'Grocery'}, {name:'Clothing'}, {name:'Books'}, {name:'Toys'}];

const run = async () => {
  try {
    await connectDB();
    await Promise.all(
      CATEGORIES.map((category) =>
        addOrUpdateCategory(category,true)
      )
  );
    console.log('Categories added successfully')
    process.exit(0);
  } catch (error) {
  console.error(error.message);
  process.exit(1);
}
};

run();


