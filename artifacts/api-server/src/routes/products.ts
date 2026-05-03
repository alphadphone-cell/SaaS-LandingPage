import { Router, type IRouter } from "express";
import { db, products } from "@workspace/db";
import { eq } from "drizzle-orm";
import { ListProductsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/products", async (req, res, next) => {
  try {
    const data = await db
      .select()
      .from(products)
      .where(eq(products.active, true))
      .orderBy(products.createdAt);

    const validated = ListProductsResponse.parse(data);
    res.json(validated);
  } catch (err) {
    next(err);
  }
});

export default router;
