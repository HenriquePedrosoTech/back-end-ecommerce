import express from 'express';
import { logger } from './logger';
import { productRouter } from './routers/product.routes';
import orderRouter from './routers/order.routes';
import { categoryRouter } from './routers/category.router';
import { authRouter } from './routers/auth.routes';
import { errorMiddleware } from './middleware/error.middleware';

const app = express();
const port = 3000;

app.use(express.json());

// loggerMiddleware aplicado globalmente
app.use(logger);

app.use('/auth', authRouter);
app.use('/products', productRouter);
app.use('/orders', orderRouter);
app.use('/category', categoryRouter);

// precisa ficar depois das rotas
app.use(errorMiddleware);

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});