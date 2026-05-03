import { Router, type IRouter } from "express";
import { db, products, orders, orderItems } from "@workspace/db";
import { eq, inArray } from "drizzle-orm";
import { CreateOrderBody, GetOrderParams } from "@workspace/api-zod";
import { randomUUID } from "crypto";
import { ZodError } from "zod";

const router: IRouter = Router();

router.post("/orders", async (req, res, next) => {
  try {
    const body = CreateOrderBody.parse(req.body);

    const productIds = body.items.map((i) => i.productId);
    const dbProducts = await db
      .select()
      .from(products)
      .where(inArray(products.id, productIds));

    if (dbProducts.length === 0) {
      res.status(400).json({ error: "invalid_products", message: "No valid products found" });
      return;
    }

    const productMap = new Map(dbProducts.map((p) => [p.id, p]));

    let total = 0;
    const lineItems: Array<{ productId: string; quantity: number; price: number }> = [];

    for (const item of body.items) {
      const product = productMap.get(item.productId);
      if (!product) continue;
      total += product.price * item.quantity;
      lineItems.push({ productId: item.productId, quantity: item.quantity, price: product.price });
    }

    if (lineItems.length === 0) {
      res.status(400).json({ error: "invalid_products", message: "None of the products exist" });
      return;
    }

    const orderId = randomUUID();

    await db.transaction(async (tx) => {
      await tx.insert(orders).values({ id: orderId, email: body.email, total, status: "complete" });
      await tx.insert(orderItems).values(lineItems.map((item) => ({ orderId, ...item })));
    });

    const [order] = await db.select().from(orders).where(eq(orders.id, orderId));
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));

    req.log.info({ orderId, email: body.email, total }, "order created");
    res.status(201).json({ ...order, items });
  } catch (err: unknown) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: "validation_error", message: err.message });
      return;
    }
    next(err);
  }
});

router.get("/orders/:orderId", async (req, res, next) => {
  try {
    const { orderId } = GetOrderParams.parse(req.params);

    const [order] = await db.select().from(orders).where(eq(orders.id, orderId));

    if (!order) {
      res.status(404).json({ error: "not_found", message: "Order not found" });
      return;
    }

    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
    res.json({ ...order, items });
  } catch (err) {
    next(err);
  }
});

export default router;
