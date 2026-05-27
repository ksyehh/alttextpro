export const GUMROAD_ONE_TIME_CHECKOUT_BASE_URL =
  "https://ksyeh.gumroad.com/l/AltTextProPack?wanted=true";

export const ONE_TIME_CREDITS_AMOUNT = 300;

export const ONE_TIME_PENDING_REUSE_MINUTES = 30;
export const ONE_TIME_PENDING_EXPIRE_MINUTES = 60;

export function getOneTimeGumroadProductId(): string {
  const id = process.env.GUMROAD_ONE_TIME_PRODUCT_ID;
  if (!id) {
    throw new Error("GUMROAD_ONE_TIME_PRODUCT_ID is not configured");
  }
  return id;
}

/** Gumroad url_params 透传 checkout_id */
export function buildOneTimeCheckoutUrl(checkoutId: string): string {
  const separator = GUMROAD_ONE_TIME_CHECKOUT_BASE_URL.includes("?") ? "&" : "?";
  const paramKey = "url_params[checkout_id]";
  return `${GUMROAD_ONE_TIME_CHECKOUT_BASE_URL}${separator}${paramKey}=${encodeURIComponent(checkoutId)}`;
}
