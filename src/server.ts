import express from "express";
import { categoryRouter } from "./routers/category.router.js";
import { productRouter } from "./routers/product.routes.js";
import { logger } from "./logger.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(logger);

app.use("/category", categoryRouter);
app.use("/products", productRouter);

// Middleware de tratamento de erro (precisa ficar depois das rotas)
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err.type === "entity.parse.failed" || err instanceof SyntaxError) {
        return res.status(400).json({ error: "JSON inválido no corpo da requisição." });
    }
    console.error(err);
    return res.status(500).json({ error: "Erro interno do servidor." });
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});