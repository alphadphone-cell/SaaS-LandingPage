import { Router, type IRouter } from "express";
import { db, waitlist } from "@workspace/db";
import { JoinWaitlistBody } from "@workspace/api-zod";
import { ZodError } from "zod";

const router: IRouter = Router();

function isDuplicateEmail(err: unknown): boolean {
  // Walk the error chain looking for PG unique violation code 23505
  let cur: unknown = err;
  while (cur !== null && cur !== undefined) {
    if (typeof cur === "object" && "code" in cur && (cur as { code: unknown }).code === "23505") {
      return true;
    }
    const next = (cur as { cause?: unknown }).cause;
    if (next === cur) break;
    cur = next;
  }
  // Fallback: check message string
  if (err instanceof Error && err.message.includes("unique constraint")) return true;
  return false;
}

router.post("/waitlist", async (req, res, next) => {
  try {
    const body = JoinWaitlistBody.parse(req.body);

    const [entry] = await db
      .insert(waitlist)
      .values({
        email: body.email,
        name: body.name ?? null,
        source: body.source ?? "hero",
      })
      .returning();

    req.log.info({ email: body.email }, "waitlist entry created");
    res.status(201).json(entry);
  } catch (err: unknown) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: "validation_error", message: err.message });
      return;
    }
    if (isDuplicateEmail(err)) {
      res.status(409).json({
        error: "conflict",
        message: "You're already on the list! We'll be in touch soon.",
      });
      return;
    }
    next(err);
  }
});

export default router;
