import type { Request, Response } from "express";
import {
    createCategorySchema,
    categoryParamsSchema,
    categoryQueryPaginationSchema
} from "../schemas/category.schemas";
import { CategoryService } from "../services/category.services";
import { CategoryResponseDto, CategoryListDto } from "../dto/category.dto";

export class CategoryController {
    constructor(private service: CategoryService) {}

    async findAll(req: Request, res: Response) {
        const result = categoryQueryPaginationSchema.safeParse(req.query);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }

        const { page, size } = result.data;
        const categories = await this.service.getAll(page, size);
        return res.json(CategoryListDto.create(categories, page, size));
    }

    async findById(req: Request, res: Response) {
        const result = categoryParamsSchema.safeParse(req.params);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }

        const category = await this.service.getById(result.data.id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        return res.json(CategoryResponseDto.create(category));
    }

    async create(req: Request, res: Response) {
        const result = createCategorySchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }

        const category = await this.service.create(result.data.name);
        return res.status(201).json({
            message: "Categoria criada com sucesso!",
            data: CategoryResponseDto.create(category),
        });
    }

    async update(req: Request, res: Response) {
        const paramsResult = categoryParamsSchema.safeParse(req.params);
        if (!paramsResult.success) {
            return res.status(400).json({ error: paramsResult.error.flatten() });
        }

        const bodyResult = createCategorySchema.safeParse(req.body);
        if (!bodyResult.success) {
            return res.status(400).json({ error: bodyResult.error.flatten() });
        }

        const category = await this.service.update(paramsResult.data.id, bodyResult.data.name);
        return res.status(200).json(CategoryResponseDto.create(category));
    }

    async delete(req: Request, res: Response) {
        const result = categoryParamsSchema.safeParse(req.params);
        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }

        await this.service.delete(result.data.id);
        return res.status(204).send();
    }
}