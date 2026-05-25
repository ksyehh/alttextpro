export const GUMROAD_CHECKOUT_BASE =
  "https://ksyeh.gumroad.com/l/AltTextProMonthly?wanted=true";

export const GUMROAD_PRODUCT_PERMALINK = "AltTextProMonthly";

export const APP_SUBSCRIPTION_ID_FIELD = "app_subscription_id";

export const SUBSCRIPTION_MONTHLY_CREDITS = Number(
  process.env.SUBSCRIPTION_MONTHLY_CREDITS ?? "1000"
);

export const SUBSCRIPTION_PERIOD_DAYS = Number(
  process.env.SUBSCRIPTION_PERIOD_DAYS ?? "30"
);

export const PENDING_REUSE_MINUTES = 30;

export const RECONCILE_AFTER_MS = 20_000;

export const POLL_EXPIRE_MS = 5 * 60_000;

export function buildGumroadCheckoutUrl(checkoutId: string): string {
  return `${GUMROAD_CHECKOUT_BASE}&custom_fields[${APP_SUBSCRIPTION_ID_FIELD}]=${encodeURIComponent(checkoutId)}`;
}

export function addPeriodDays(from: Date, days: number): Date {
  const end = new Date(from);
  end.setUTCDate(end.getUTCDate() + days);
  return end;
}
