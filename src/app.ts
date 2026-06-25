import express from 'express';
import {PORT} from './config/env.config.js';
import morgan from 'morgan';
import productRouter from './modules/product/product.routes.js';
import categoryRouter from './modules/category/category.routes.js';
import orderRouter from './modules/order/order.routes.js';
import swaggerUi from 'swagger-ui-express';
import doc from './config/doc.config.js';
import { initializeBucket } from "./config/minio.init.js";
import authRouter from './modules/auth/auth.routes.js';
import userRouter from './modules/user/user.routes.js';
import helmet from 'helmet';
import rateLimit from "express-rate-limit";

const app = express();

await initializeBucket();

app.use(helmet());

const limiter = rateLimit({
  windowMs: 15*60*1000,
  max:100,
  message: {
    message: 'Demasiadas solicitudes, intenta más tarde'
  }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Demasiados intentos, intenta más tarde' }
})

app.use(limiter);
app.use(express.json());
app.use(morgan('dev'));
app.use('/auth', authLimiter);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(doc));

app.use('/auth', authRouter);
app.use('/user', userRouter);
app.use('/product', productRouter);
app.use('/category', categoryRouter);
app.use('/order', orderRouter);

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}/`);
  console.log(`http://localhost:${PORT}/docs`);
});