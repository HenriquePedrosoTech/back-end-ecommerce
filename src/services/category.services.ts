import { Category } from "../entity/category.entity";
import type { CategoryRepository } from "../repositories/interfaces/categories.repository";

export class CategoryService {
  constructor(private repository: CategoryRepository) {}

  async getAll(page: number, size: number): Promise<Category[]> {
    return this.repository.getAllCategories({ page, size });
  }

  async getById(id: string): Promise<Category | null> {
    return this.repository.getCategoryById(id);
  }

  async create(name: string): Promise<Category> {
    const category = Category.create(name);
    return this.repository.createCategory(category);
  }

  async update(id: string, name: string): Promise<Category> {
    const existing = await this.repository.getCategoryById(id);
    if (!existing) throw new Error("Category not found");

    existing.rename(name);

    const updated = await this.repository.updateCategory(existing);
    if (!updated) throw new Error("Category not updated");
    return updated;
  }

  async delete(id: string): Promise<void> {
    const existing = await this.repository.getCategoryById(id);
    if (!existing) throw new Error("Category not found");

    await this.repository.deleteCategory(id);
  }
}