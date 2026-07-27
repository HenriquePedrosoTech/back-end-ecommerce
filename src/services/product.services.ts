import { Product } from "../entity/product.entity";
import type { ProductRepository } from "../repositories/interfaces/product.repository";
import type { CategoryRepository } from "../repositories/interfaces/categories.repository";

export interface CreateProductDto {
  name: string;
  price: number;
  stock: number;
  categoryId: string;
}

export interface UpdateProductDto {
  name?: string;
  price?: number;
  stock?: number;
  categoryId?: string;
}

export class ProductService {
  constructor(
    private productRepository: ProductRepository,
    private categoryRepository: CategoryRepository,
  ) {}

  async getAll(page: number, size: number): Promise<Product[]> {
    return this.productRepository.getAllProducts({ page, size });
  }

  async getById(id: string): Promise<Product | null> {
    return this.productRepository.getProductById(id);
  }

  async create(dto: CreateProductDto): Promise<Product> {
    const category = await this.categoryRepository.getCategoryById(dto.categoryId);
    if (!category) throw new Error("Category not found");

    const product = Product.create(dto.name, dto.price, dto.stock, dto.categoryId);
    return this.productRepository.createProduct(product);
  }

  async update(id: string, dto: UpdateProductDto): Promise<Product> {
    const existing = await this.productRepository.getProductById(id);
    if (!existing) throw new Error("Product not found");

    if (dto.categoryId) {
      const category = await this.categoryRepository.getCategoryById(dto.categoryId);
      if (!category) throw new Error("Category not found");
    }

    const product = Product.restore(
      existing.id,
      dto.name ?? existing.name.getValue(),
      dto.price ?? existing.price,
      dto.stock ?? existing.stock,
      dto.categoryId ?? existing.categoryId,
    );

    const updated = await this.productRepository.updateProduct(product);
    if (!updated) throw new Error("Product not updated");
    return updated;
  }

  async delete(id: string): Promise<void> {
    const existing = await this.productRepository.getProductById(id);
    if (!existing) throw new Error("Product not found");

    await this.productRepository.deleteProduct(id);
  }
}