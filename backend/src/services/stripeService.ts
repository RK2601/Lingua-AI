import Stripe from "stripe";
import prisma from "../lib/prisma";
import { env } from "../lib/env";

const requireStripeKey = () => {
  if (!env.stripeSecretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
};

export const stripe = new Stripe(env.stripeSecretKey, {
  apiVersion: "2023-10-16",
});

export const createCheckoutSession = async ({
  userId,
  email,
  planType,
  successUrl,
  cancelUrl,
}: {
  userId: string;
  email: string;
  planType: "weekly" | "monthly" | "lifetime";
  successUrl: string;
  cancelUrl: string;
}) => {
  requireStripeKey();

  const prices: Record<string, string> = {
    weekly: env.stripePriceWeekly,
    monthly: env.stripePriceMonthly,
    lifetime: env.stripePriceLifetime,
  };

  const price = prices[planType];
  if (!price) {
    throw new Error("Invalid plan type");
  }

  return stripe.checkout.sessions.create({
    customer_email: email,
    mode: planType === "lifetime" ? "payment" : "subscription",
    line_items: [{ price, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { userId, planType },
  });
};

export const handleStripeWebhook = async (event: Stripe.Event) => {
  switch (event.type) {
    case "checkout.session.completed":
      await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
      break;
    case "customer.subscription.updated":
      await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
      break;
    case "customer.subscription.deleted":
      await handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
      break;
    case "invoice.payment_succeeded":
      await handleInvoicePaymentSucceeded(event.data.object as Stripe.Invoice);
      break;
    case "invoice.payment_failed":
      await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
      break;
    default:
      break;
  }
};

const handleCheckoutCompleted = async (session: Stripe.Checkout.Session) => {
  const userId = session.metadata?.userId;
  const planType = session.metadata?.planType;
  if (!userId || !planType) return;

  const expiry = planType === "lifetime" ? null : calculateExpiry(planType);

  await prisma.user.update({
    where: { id: userId },
    data: {
      subscriptionType: planType,
      subscriptionStatus: "active",
      subscriptionExpiresAt: expiry,
      stripeCustomerId: session.customer as string,
      stripeSubscriptionId: session.subscription as string,
    },
  });

  await prisma.subscription.create({
    data: {
      userId,
      stripeSubscriptionId: session.subscription as string,
      planType,
      status: "active",
      currentPeriodStart: new Date(),
      currentPeriodEnd: expiry ?? undefined,
    },
  });
};

const handleSubscriptionUpdated = async (subscription: Stripe.Subscription) => {
  const userId = subscription.metadata?.userId;
  if (!userId) return;

  await prisma.subscription.updateMany({
    where: { stripeSubscriptionId: subscription.id },
    data: {
      status: subscription.status,
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
      currentPeriodStart: new Date(subscription.current_period_start * 1000),
      currentPeriodEnd: new Date(subscription.current_period_end * 1000),
    },
  });
};

const handleSubscriptionDeleted = async (subscription: Stripe.Subscription) => {
  await prisma.subscription.updateMany({
    where: { stripeSubscriptionId: subscription.id },
    data: {
      status: "cancelled",
      cancelledAt: new Date(),
    },
  });
};

const handleInvoicePaymentSucceeded = async (invoice: Stripe.Invoice) => {
  const customerId = invoice.customer as string;
  const user = await prisma.user.findFirst({
    where: { stripeCustomerId: customerId },
  });
  if (!user) return;

  await prisma.payment.create({
    data: {
      userId: user.id,
      stripeInvoiceId: invoice.id,
      stripePaymentIntentId: invoice.payment_intent as string,
      amount: (invoice.amount_paid ?? 0) / 100,
      currency: invoice.currency ?? "usd",
      status: "succeeded",
      receiptUrl: invoice.hosted_invoice_url ?? undefined,
      description: invoice.description ?? undefined,
    },
  });
};

const handleInvoicePaymentFailed = async (invoice: Stripe.Invoice) => {
  const customerId = invoice.customer as string;
  const user = await prisma.user.findFirst({
    where: { stripeCustomerId: customerId },
  });
  if (!user) return;

  await prisma.payment.create({
    data: {
      userId: user.id,
      stripeInvoiceId: invoice.id,
      stripePaymentIntentId: invoice.payment_intent as string,
      amount: (invoice.amount_due ?? 0) / 100,
      currency: invoice.currency ?? "usd",
      status: "failed",
      failureReason: invoice.status,
    },
  });
};

const calculateExpiry = (planType: string) => {
  const now = new Date();
  if (planType === "weekly") {
    return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  }
  if (planType === "monthly") {
    const date = new Date(now);
    date.setMonth(date.getMonth() + 1);
    return date;
  }
  return null;
};
