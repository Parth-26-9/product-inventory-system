import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

import apiRoutes from './routes/index.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { apiLimiter } from './middlewares/rateLimiter.js';
import { env } from './config/env.js';

const app = express();

app.use(helmet()); 
app.use(cors({ origin: env.clientUrl })); 
app.use(apiLimiter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', apiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
