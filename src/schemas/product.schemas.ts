import { z } from "zod";

export const createProductSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    price: z.number().positive("Price must be a positive number"),
    categoryId: z.string().uuid("Invalid Category ID format (must be UUID)")
});

export const productParamsSchema = z.object({
    id: z.string().uuid("Invalid product ID format")
});

export const productQuerySchema = z.object({
    category: z.string().uuid("Invalid category ID format").optional()
});