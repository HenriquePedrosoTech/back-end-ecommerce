import { Category } from "../../entity/category.entity";
import type { CategoryRepository } from "../interfaces/categories.repository";

export class CategoryPgRepository implements CategoryRepository {
  constructor(private db: any) {}

  async createCategory(category: Category): Promise<Category> {
    const query = 'INSERT INTO categories (id, name) VALUES ($1, $2) RETURNING *';
    const result = await this.db.query(query, [category.id, category.name]);
    return Category.restore(result.rows[0].id, result.rows[0].name);
  }

  async getAllCategories({ page, size }: { page: number; size: number }): Promise<Category[]> {
    const offset = page * size;
    const query = 'SELECT id, name FROM categories LIMIT $1 OFFSET $2';
    const result = await this.db.query(query, [size, offset]);
    return result.rows.map((row: any) => Category.restore(row.id, row.name));
  }

  async getCategoryById(id: string): Promise<Category | null> {
    const query = 'SELECT id, name FROM categories WHERE id = $1';
    const result = await this.db.query(query, [id]);
    if (result.rows.length === 0) return null;
    return Category.restore(result.rows[0].id, result.rows[0].name);
  }

  async updateCategory(category: Category): Promise<Category | null> {
    const query = 'UPDATE categories SET name = $1 WHERE id = $2 RETURNING *';
    const result = await this.db.query(query, [category.name, category.id]);
    if (result.rows.length === 0) return null;
    return Category.restore(result.rows[0].id, result.rows[0].name);
  }

  async deleteCategory(id: string): Promise<Category | null> {
    const query = 'DELETE FROM categories WHERE id = $1 RETURNING *';
    const result = await this.db.query(query, [id]);
    if (result.rows.length === 0) return null;
    return Category.restore(result.rows[0].id, result.rows[0].name);
  }
}