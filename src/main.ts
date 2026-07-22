import express from 'express';
import { logger } from './logger.js'; 
import productRouter from './routers/product.routes.js';
import orderRouter from './routers/order.routes.js';

const app = express();
const port = 3000;

app.use(express.json());


app.use(logger);

app.use('/products', productRouter);
app.use('/orders', orderRouter); 

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});