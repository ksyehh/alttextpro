import { getGumroadProductId, isGumroadTestAllowed } from "./subscriptionConfig";

export type GumroadPingPayload = Record<string, string>;

export async function parseGumroadPingRequest(
  request: Request
): Promise<GumroadPingPayload> {
  const contentType = request.headers.get("content-type") ?? "";
  const payload: GumroadPingPayload = {};

  if (contentType.includes("application/x-www-form-urlencoded")) {
    const formData = await request.formData();
    formData.forEach((value, key) => {
      payload[key] = String(value);
    });
  } else {
    const body = await request.text();
    if (body) {
      const params = new URLSearchParams(body);
      params.forEach((value, key) => {
        payload[key] = value;
      });
      if (Object.keys(payload).length === 0) {
        payload._raw = body;
      }
    }
  }

  return payload;
}

export function extractCheckoutId(payload: GumroadPingPayload): string | null {
  const direct = payload.checkout_id?.trim();
  if (direct) {
    return direct;
  }

  for (const [key, value] of Object.entries(payload)) {
    if (key.toLowerCase() === "checkout_id" && value.trim()) {
      return value.trim();
    }
  }

  return null;
}

export function extractGumroadSubscriptionKey(
  payload: GumroadPingPayload
): string | null {
  const subscriptionId = payload.subscription_id?.trim();
  if (subscriptionId) {
    return subscriptionId;
  }
  const saleId = payload.sale_id?.trim();
  if (saleId) {
    return saleId;
  }
  return null;
}

export type PingValidationResult =
  | { ok: true; payload: GumroadPingPayload; checkoutId: string }
  | { ok: false; reason: string; payload: GumroadPingPayload };

export function validateGumroadPing(
  payload: GumroadPingPayload
): PingValidationResult {
  const productId = payload.product_id?.trim();
  const expectedProductId = getGumroadProductId();

  if (!productId || productId !== expectedProductId) {
    return {
      ok: false,
      reason: "product_id_mismatch",
      payload,
    };
  }

  const isTest = payload.test === "true" || payload.test === "1";
  if (isTest && !isGumroadTestAllowed()) {
    return { ok: false, reason: "test_purchase_skipped", payload };
  }

  const checkoutId = extractCheckoutId(payload);
  if (!checkoutId) {
    return { ok: false, reason: "missing_checkout_id", payload };
  }

  const gumroadKey = extractGumroadSubscriptionKey(payload);
  if (!gumroadKey) {
    return { ok: false, reason: "missing_sale_or_subscription_id", payload };
  }

  return { ok: true, payload, checkoutId };
}
