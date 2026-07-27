import { Product } from "../entity/product.entity";

export class ProductResponseDto {
  private constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number,
    public readonly stock: number,
    public readonly categoryId: string,
  ) {}

  static create(product: Product): ProductResponseDto {
    return new ProductResponseDto(
      product.id,
      product.name.getValue(),
      product.price,
      product.stock,
      product.categoryId,
    );
  }
}

export class ProductListDto {
  static create(products: Product[], page: number, size: number) {
    return {
      content: products.map((product) => ProductResponseDto.create(product)),
      page,
      size,
    };
  }
}