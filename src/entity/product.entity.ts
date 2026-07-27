import { Name } from "./name.valueObjects";

export class Product {
  private constructor(
    public readonly id: string,
    public readonly name: Name,
    public readonly price: number,
    public readonly stock: number,
    public readonly categoryId: string,
  ) {}

  // Cria um produto novo (gera o id)
  static create(
    name: string,
    price: number,
    stock: number,
    categoryId: string,
  ): Product {
    if (price < 0) throw new Error("Price cannot be negative");
    if (stock < 0) throw new Error("Stock cannot be negative");

    return new Product(crypto.randomUUID(), Name.create(name), price, stock, categoryId);
  }

  // Reconstrói um produto já existente (vindo do banco)
  static restore(
    id: string,
    name: string,
    price: number,
    stock: number,
    categoryId: string,
  ): Product {
    if (!id) throw new Error("ID is required");
    if (price < 0) throw new Error("Price cannot be negative");
    if (stock < 0) throw new Error("Stock cannot be negative");

    return new Product(id, Name.create(name), price, stock, categoryId);
  }
}