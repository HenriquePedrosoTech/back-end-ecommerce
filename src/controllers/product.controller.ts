import type { Request, Response } from "express";
import {
  createProductSchema,
  updateProductSchema,
  productParamsSchema,
  productQueryPaginationSchema,
} from "../schemas/product.schemas";
import { ProductService } from "../services/product.services";
import { ProductResponseDto, ProductListDto } from "../dto/product.dto";

export class ProductController {
  constructor(private service: ProductService) {}

  async findAll(req: Request, res: Response) {
    const result = productQueryPaginationSchema.safeParse(req.query);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    const { page, size } = result.data;
    const products = await this.service.getAll(page, size);
    return res.json(ProductListDto.create(products, page, size));
  }

  async findById(req: Request, res: Response) {
    const result = productParamsSchema.safeParse(req.params);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    const product = await this.service.getById(result.data.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.json(ProductResponseDto.create(product));
  }

  async create(req: Request, res: Response) {
    const result = createProductSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    const product = await this.service.create(result.data);
    return res.status(201).json({
      message: "Produto criado com sucesso!",
      data: ProductResponseDto.create(product),
    });
  }

  async update(req: Request, res: Response) {
    const paramsResult = productParamsSchema.safeParse(req.params);
    if (!paramsResult.success) {
      return res.status(400).json({ error: paramsResult.error.flatten() });
    }

    const bodyResult = updateProductSchema.safeParse(req.body);
    if (!bodyResult.success) {
      return res.status(400).json({ error: bodyResult.error.flatten() });
    }

    const product = await this.service.update(paramsResult.data.id, bodyResult.data);
    return res.status(200).json(ProductResponseDto.create(product));
  }

  async delete(req: Request, res: Response) {
    const result = productParamsSchema.safeParse(req.params);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }

    await this.service.delete(result.data.id);
    return res.status(204).send();
  }
}