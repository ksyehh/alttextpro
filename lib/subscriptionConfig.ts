export const GUMROAD_CHECKOUT_BASE_URL =
  "https://ksyeh.gumroad.com/l/AltTextProMonthly?wanted=true";

export const SUBSCRIPTION_PERIOD_DAYS = 30;
export const SUBSCRIPTION_CREDITS_AMOUNT = 1000;

export const PENDING_REUSE_MINUTES = 30;
export const PENDING_EXPIRE_MINUTES = 60;

export const POLL_INTERVAL_MS = 2000;
export const POLL_TIMEOUT_MS = 5 * 60 * 1000;
export const COMPENSATE_AFTER_MS = 20 * 1000;

export function pendingGumroadId(checkoutId: string): string {
  return `pending_${checkoutId}`;
}

export function extractCheckoutIdFromPendingId(
  gumroadSubscriptionId: string
): string | null {
  if (gumroadSubscriptionId.startsWith("pending_")) {
    return gumroadSubscriptionId.slice("pending_".length);
  }
  return null;
}

export function buildCheckoutUrl(checkoutId: string): string {
  const separator = GUMROAD_CHECKOUT_BASE_URL.includes("?") ? "&" : "?";
  return `${GUMROAD_CHECKOUT_BASE_URL}${separator}checkout_id=${encodeURIComponent(checkoutId)}`;
}

export function getGumroadProductId(): string {
  const id = process.env.GUMROAD_PRODUCT_ID;
  if (!id) {
    throw new Error("GUMROAD_PRODUCT_ID is not configured");
  }
  return id;
}

export function isGumroadTestAllowed(): boolean {
  return process.env.GUMROAD_ALLOW_TEST === "true";
}
