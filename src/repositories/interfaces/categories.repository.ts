import type { Category } from "../../entity/category.entity";

export interface CategoryRepository {
  createCategory(category: Category): Promise<Category>;
  getAllCategories(params: { page: number; size: number }): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | null>;
  updateCategory(category: Category): Promise<Category | null>;
  deleteCategory(id: string): Promise<Category | null>;
}