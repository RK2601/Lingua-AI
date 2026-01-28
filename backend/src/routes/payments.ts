import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";
import {
  createCheckout,
  stripeWebhook,
  getSubscription,
  cancelSubscription,
  listInvoices,
} from "../controllers/paymentController";

const router = Router();

const validate =
  (schema: z.ZodSchema) => (req: any, _res: any, next: any) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(
        new HttpError(400, "Invalid input", { issues: result.error.issues })
      );
    }
    req.body = result.data;
    return next();
  };

router.post(
  "/payments/create-checkout",
  authenticate,
  validate(
    z.object({
      planType: z.enum(["weekly", "monthly", "lifetime"]),
      successUrl: z.string().url(),
      cancelUrl: z.string().url(),
    })
  ),
  createCheckout
);

router.post("/payments/webhook", stripeWebhook);

router.get("/subscriptions/me", authenticate, getSubscription);
router.post("/subscriptions/cancel", authenticate, cancelSubscription);
router.get("/payments/invoices", authenticate, listInvoices);

export default router;
