import express from "express";
import { categoryRouter } from "./routers/category.router.js";
import productRouter from "./routers/product.routes.js";
import { logger } from "./logger.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(logger);


app.use("/category", categoryRouter);
app.use("/products", productRouter);

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});