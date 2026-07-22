import { Router, type Request, type Response } from 'express';

const orderRouter = Router();

orderRouter.post('/', (req: Request, res: Response) => {
    const { items, total } = req.body;

    if (!items || total === undefined) {
        res.status(400).json({ error: "Os campos 'items' e 'total' são obrigatórios." });
        return;
    }

    if (total <= 0) {
        res.status(400).json({ error: "O valor total do pedido deve ser maior que zero." });
        return;
    }

    res.status(201).json({
        message: "Pedido criado com sucesso!",
        order: { items, total }
    });
});

export default orderRouter;