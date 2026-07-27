import { z } from "zod";

const createProductSchema = z.object({
  name: z.string().min(3, "Name must be more then 3 characters").max(100, "Name must be less than 100 characters"),
  price: z.number().min(0, "Price cannot be negative"),
  stock: z.number().min(0, "Stock cannot be negative"),
  categoryId: z.string().uuid("Invalid category ID format"),
});

const updateProductSchema = z.object({
  name: z.string().min(3, "Name must be more then 3 characters").max(100, "Name must be less than 100 characters").optional(),
  price: z.number().min(0, "Price cannot be negative").optional(),
  stock: z.number().min(0, "Stock cannot be negative").optional(),
  categoryId: z.string().uuid("Invalid category ID format").optional(),
});

const productParamsSchema = z.object({
  id: z.string().uuid("Invalid category ID format"),
});

const productQueryPaginationSchema = z.object({
  page: z.coerce.number().min(0, "Page must be a number").optional().default(0),
  size: z.coerce.number().min(0, "size must be a number").optional().default(10),
});

export {
  createProductSchema,
  updateProductSchema,
  productParamsSchema,
  productQueryPaginationSchema,
};