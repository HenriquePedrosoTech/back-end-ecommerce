import type { Request, Response } from "express";
import { 
    createCategorySchema, 
    categoryParamsSchema, 
    categoryQueryPaginationSchema 
} from "../schemas/category.schemas";

export class CategoryController {
    findAll(req: Request, res: Response) {
        // Converte os valores da Query String para Number antes da validação
        const result = categoryQueryPaginationSchema.safeParse({
            page: req.query.page ? Number(req.query.page) : 0, 
            size: req.query.size ? Number(req.query.size) : 10
        });

        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }

        return res.json({ 
            page: result.data.page, 
            size: result.data.size, 
            categories: [] 
        });
    }

    findById(req: Request, res: Response) {
        const result = categoryParamsSchema.safeParse(req.params);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }
        return res.json({ message: `Retorna a categoria com id ${result.data.id}!` });
    }

    create(req: Request, res: Response) {
        const result = createCategorySchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }
        return res.status(201).json({ 
            message: "Categoria criada com sucesso!", 
            data: result.data 
        });
    }

    update(req: Request, res: Response) {
        const paramsResult = categoryParamsSchema.safeParse(req.params);
        if (!paramsResult.success) {
            return res.status(400).json({ error: paramsResult.error.flatten() });
        }

        const bodyResult = createCategorySchema.safeParse(req.body);
        if (!bodyResult.success) {
            return res.status(400).json({ error: bodyResult.error.flatten() });
        }

        return res.status(200).json({
            message: `Categoria ${paramsResult.data.id} atualizada com sucesso!`,
            data: bodyResult.data
        });
    }

    delete(req: Request, res: Response) {
        const result = categoryParamsSchema.safeParse(req.params);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }
        return res.status(204).send(); // 204 No Content para deleção concluída
    }
}