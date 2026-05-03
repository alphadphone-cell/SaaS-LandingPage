import { Router, type IRouter } from "express";
import { db, waitlist, orders, orderItems } from "@workspace/db";
import { desc, count, sum, avg } from "drizzle-orm";

const router: IRouter = Router();

router.get("/admin/overview", async (req, res, next) => {
  try {
    const [statsRow] = await db
      .select({
        totalOrders: count(orders.id),
        totalRevenue: sum(orders.total),
        avgOrderValue: avg(orders.total),
      })
      .from(orders);

    const [waitlistRow] = await db
      .select({ waitlistCount: count(waitlist.id) })
      .from(waitlist);

    const recentOrders = await db
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt))
      .limit(50);

    const allItems = await db.select().from(orderItems);

    const recentWaitlist = await db
      .select()
      .from(waitlist)
      .orderBy(desc(waitlist.createdAt))
      .limit(100);

    const ordersWithItems = recentOrders.map(order => ({
      ...order,
      items: allItems.filter(i => i.orderId === order.id),
    }));

    res.json({
      stats: {
        totalOrders: Number(statsRow?.totalOrders ?? 0),
        totalRevenue: Number(statsRow?.totalRevenue ?? 0),
        avgOrderValue: Math.round(Number(statsRow?.avgOrderValue ?? 0)),
        waitlistCount: Number(waitlistRow?.waitlistCount ?? 0),
      },
      recentOrders: ordersWithItems,
      recentWaitlist,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
