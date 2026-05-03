import { Router, type IRouter } from "express";
import { db, products, orders, orderItems } from "@workspace/db";
import { eq } from "drizzle-orm";
import { getUncachableStripeClient } from "../stripeClient";

const router: IRouter = Router();

// POST /api/stripe/checkout — create a Stripe Checkout Session
router.post("/stripe/checkout", async (req, res, next) => {
  try {
    const { email, items } = req.body as {
      email: string;
      items: { productId: string; quantity: number }[];
    };

    if (!email || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: "validation_error", message: "email and items are required" });
      return;
    }

    // Fetch product details from DB
    const allProducts = await db.select().from(products);
    const productMap = new Map(allProducts.map(p => [p.id, p]));

    const lineItems = items.map(item => {
      const product = productMap.get(item.productId);
      if (!product) throw new Error(`Product not found: ${item.productId}`);
      return {
        price_data: {
          currency: "usd",
          unit_amount: product.price * 100, // cents
          product_data: {
            name: product.name,
            description: product.description ?? undefined,
            images: product.image ? [`https://${process.env.REPLIT_DOMAINS?.split(",")[0]}${product.image}`] : [],
            metadata: { productId: product.id },
          },
        },
        quantity: item.quantity,
      };
    });

    const stripe = await getUncachableStripeClient();
    const baseUrl = `https://${process.env.REPLIT_DOMAINS?.split(",")[0]}`;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: email,
      line_items: lineItems,
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/#pricing`,
      metadata: {
        email,
        items: JSON.stringify(items),
      },
    });

    res.json({ url: session.url });
  } catch (err) {
    next(err);
  }
});

// GET /api/stripe/verify?session_id=... — verify payment and create order
router.get("/stripe/verify", async (req, res, next) => {
  try {
    const { session_id } = req.query as { session_id?: string };
    if (!session_id) {
      res.status(400).json({ error: "validation_error", message: "session_id is required" });
      return;
    }

    const stripe = await getUncachableStripeClient();
    const session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items"],
    });

    if (session.payment_status !== "paid") {
      res.status(402).json({ error: "payment_required", message: "Payment not completed" });
      return;
    }

    // Check if order already created for this session
    const existing = await db
      .select()
      .from(orders)
      .where(eq(orders.stripeSessionId, session_id));

    if (existing.length > 0) {
      const existingItems = await db
        .select()
        .from(orderItems)
        .where(eq(orderItems.orderId, existing[0].id));
      res.json({ ...existing[0], items: existingItems });
      return;
    }

    // Create order from session metadata
    const items: { productId: string; quantity: number }[] = JSON.parse(
      session.metadata?.items ?? "[]"
    );
    const email = session.metadata?.email ?? (session.customer_email ?? "unknown");

    const allProducts = await db.select().from(products);
    const productMap = new Map(allProducts.map(p => [p.id, p]));
    const total = items.reduce((sum, item) => {
      return sum + (productMap.get(item.productId)?.price ?? 0) * item.quantity;
    }, 0);

    const [order] = await db
      .insert(orders)
      .values({ email, total, status: "complete", stripeSessionId: session_id })
      .returning();

    const insertedItems = await db
      .insert(orderItems)
      .values(
        items.map(item => ({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: productMap.get(item.productId)?.price ?? 0,
        }))
      )
      .returning();

    res.json({ ...order, items: insertedItems });
  } catch (err) {
    next(err);
  }
});

export default router;
