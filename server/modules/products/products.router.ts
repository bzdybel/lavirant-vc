import { Router } from "express";
import { NotFoundError } from "../../http/errors";
import { asyncHandler } from "../../http/middleware";
import { toProductDto } from "./product.dto";
import type { ProductRepository } from "./product.repository";

export function productsRouter(products: ProductRepository, currency: string) {
  const router = Router();

  router.get(
    "/",
    asyncHandler(async (_req, res) => {
      const all = await products.findAll();
      res.json(all.map((product) => toProductDto(product, currency)));
    }),
  );

  router.get(
    "/:slug",
    asyncHandler(async (req, res) => {
      const product = await products.findBySlug(req.params.slug);
      if (!product) throw new NotFoundError("Product not found");
      res.json(toProductDto(product, currency));
    }),
  );

  return router;
}
