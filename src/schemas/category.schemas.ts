import { z } from "zod";

const createCategorySchema = z.object({
    name: z.string().min(3, "Name must be more then 3 characters").max(100, "Name must be less than 100 characters"),
    description: z.string().optional(),
});

const categoryParamsSchema = z.object({
    id: z.string().uuid("Invalid category ID format"),
});

const categoryQueryPaginationSchema = z.object({
    page: z.number().min(0, "Page must be a number"),
    size: z.number().min(0, "Size must be a number")
});

export { 
    createCategorySchema, 
    categoryParamsSchema, 
    categoryQueryPaginationSchema 
};