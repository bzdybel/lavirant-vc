import type { Product } from "../../config/shop";

export interface ProductRepository {
  findAll(): Promise<readonly Product[]>;
  findBySlug(slug: string): Promise<Product | undefined>;
}

/** Katalog trzymany w kodzie (server/config/shop.ts) — wystarczający przy jednym produkcie. */
export class StaticProductRepository implements ProductRepository {
  constructor(private readonly products: readonly Product[]) {}

  async findAll() {
    return this.products;
  }

  async findBySlug(slug: string) {
    return this.products.find((product) => product.slug === slug);
  }
}
