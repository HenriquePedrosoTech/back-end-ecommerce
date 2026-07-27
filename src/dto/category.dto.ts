import { Category } from "../entity/category.entity";

export class CategoryResponseDto {
  private constructor(
    public readonly id: string,
    public readonly name: string,
  ) {}

  static create(category: Category): CategoryResponseDto {
    return new CategoryResponseDto(category.id, category.name);
  }
}

export class CategoryListDto {
  static create(categories: Category[], page: number, size: number) {
    return {
      content: categories.map((category) => CategoryResponseDto.create(category)),
      page,
      size,
    };
  }
}