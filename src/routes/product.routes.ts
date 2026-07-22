import { Router, type Request, type Response } from 'express';

const productRouter = Router();

productRouter.get('/', (req: Request, res: Response) => {
    const { category } = req.query;

    if (category) {
        res.json({ message: `Filtrando produtos pela categoria: ${category}` });
        return; // 👈 Importante para não continuar a execução!
    }

    res.json({ message: "Retornando todos os produtos" });
});

productRouter.get('/:id', (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (id < 0) {
        res.status(400).json({
            error: "O ID do produto não pode ser um número negativo"
        });
        return;
    }

    res.json({ message: `Exibindo detalhes do produto com ID: ${id}` });
});

export default productRouter;