import type { Request, Response } from "express";
import { createProductSchema, productParamsSchema, productQuerySchema } from "../schemas/product.schemas";

export class ProductController {
    findAll(req: Request, res: Response) {
        const queryResult = productQuerySchema.safeParse(req.query);
        
        if (!queryResult.success) {
            return res.status(400).json({ error: queryResult.error.flatten() });
        }

        const { category } = queryResult.data;
        if (category) {
            return res.json({ message: `Filtrando produtos pela categoria: ${category}` });
        }

        return res.json({ message: "Retornando todos os produtos" });
    }

    findById(req: Request, res: Response) {
        const result = productParamsSchema.safeParse(req.params);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }
        return res.json({ message: `Exibindo detalhes do produto: ${result.data.id}` });
    }

    create(req: Request, res: Response) {
        const result = createProductSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }
        return res.status(201).json({ message: "Produto criado com sucesso!", data: result.data });
    }

    delete(req: Request, res: Response) {
        const result = productParamsSchema.safeParse(req.params);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }
        return res.status(204).send();
    }
}