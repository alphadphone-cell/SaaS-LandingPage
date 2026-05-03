import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import waitlistRouter from "./waitlist";
import ordersRouter from "./orders";
import adminRouter from "./admin";
import stripeRouter from "./stripe";
import { logger } from "../lib/logger";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(waitlistRouter);
router.use(ordersRouter);
router.use(adminRouter);
router.use(stripeRouter);

router.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
  logger.error(err, "Unhandled error");
  res.status(500).json({ error: "internal_error", message: "Something went wrong" });
});

export default router;
