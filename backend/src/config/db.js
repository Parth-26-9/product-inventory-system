import mongoose from 'mongoose';
import { env } from './env.js';
import { ApiError } from '../utils/ApiError.js';

export const connectDB = async () => {
  try {
      const mongoConnection = await mongoose.connect(env.mongoUri);
      console.log(`Mongodb connected : ${mongoConnection.connection.host}`)
  } catch (error) {
    throw new ApiError(500,error?.message || 'Database connection failed')
  }
};
