import { getOneTimeGumroadProductId } from "./oneTimeConfig";
import { getGumroadProductId, isGumroadTestAllowed } from "./subscriptionConfig";

export type GumroadPingPayload = Record<string, string>;

/** Gumroad url-params 透传 checkout_id 在 Ping 中的键名 */
export const GUMROAD_URL_PARAM_CHECKOUT_ID_KEY = "url_params[checkout_id]";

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
  const fromUrlParams = payload[GUMROAD_URL_PARAM_CHECKOUT_ID_KEY]?.trim();
  if (fromUrlParams) {
    // #region agent log
    fetch("http://127.0.0.1:7394/ingest/e2aea78f-e39a-408c-ae70-f70a5476e6e5",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"eb1813"},body:JSON.stringify({sessionId:"eb1813",runId:"run1",hypothesisId:"H1",location:"lib/gumroadPing.ts:39",message:"checkout_id extracted from direct url_params key",data:{source:"url_params[checkout_id]"},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    return fromUrlParams;
  }

  const direct = payload.checkout_id?.trim();
  if (direct) {
    return direct;
  }

  for (const [key, value] of Object.entries(payload)) {
    const normalized = key.toLowerCase();
    if (
      (normalized === "checkout_id" ||
        normalized === "url_params[checkout_id]") &&
      value.trim()
    ) {
      // #region agent log
      fetch("http://127.0.0.1:7394/ingest/e2aea78f-e39a-408c-ae70-f70a5476e6e5",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"eb1813"},body:JSON.stringify({sessionId:"eb1813",runId:"run1",hypothesisId:"H2",location:"lib/gumroadPing.ts:56",message:"checkout_id extracted from normalized known key",data:{matchedKey:key},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      return value.trim();
    }

    const wrapperMatch = key.match(/^url_params\[(.+)\]$/i);
    if (!wrapperMatch || !value.trim()) {
      continue;
    }
    const innerRaw = wrapperMatch[1] ?? "";
    let innerDecoded = innerRaw;
    try {
      innerDecoded = decodeURIComponent(innerRaw);
    } catch {
      innerDecoded = innerRaw;
    }
    const innerNormalized = innerDecoded.toLowerCase();
    if (
      innerNormalized === "checkout_id" ||
      innerNormalized === "url_params[checkout_id]"
    ) {
      // #region agent log
      fetch("http://127.0.0.1:7394/ingest/e2aea78f-e39a-408c-ae70-f70a5476e6e5",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"eb1813"},body:JSON.stringify({sessionId:"eb1813",runId:"run1",hypothesisId:"H3",location:"lib/gumroadPing.ts:77",message:"checkout_id extracted from nested/encoded url_params key",data:{matchedKey:key,decodedInnerKey:innerDecoded},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      return value.trim();
    }
  }

  // #region agent log
  fetch("http://127.0.0.1:7394/ingest/e2aea78f-e39a-408c-ae70-f70a5476e6e5",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"eb1813"},body:JSON.stringify({sessionId:"eb1813",runId:"run1",hypothesisId:"H4",location:"lib/gumroadPing.ts:84",message:"checkout_id extraction failed",data:{keysCount:Object.keys(payload).length},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  return null;
}

/** 从 Gumroad API 返回的 sale 对象中提取 checkout_id（补偿查询用） */
export function extractCheckoutIdFromSale(
  sale: Record<string, unknown>
): string | null {
  const urlParams = sale.url_params;
  if (urlParams && typeof urlParams === "object" && !Array.isArray(urlParams)) {
    const nested = (urlParams as Record<string, unknown>).checkout_id;
    if (typeof nested === "string" && nested.trim()) {
      return nested.trim();
    }
  }

  const flat = sale[GUMROAD_URL_PARAM_CHECKOUT_ID_KEY];
  if (typeof flat === "string" && flat.trim()) {
    return flat.trim();
  }

  const serialized = JSON.stringify(sale);
  const match = serialized.match(/"checkout_id"\s*:\s*"([^"]+)"/);
  if (match?.[1]?.trim()) {
    return match[1].trim();
  }

  return null;
}

export function extractGumroadSaleId(
  payload: GumroadPingPayload
): string | null {
  const saleId = payload.sale_id?.trim();
  if (saleId) {
    return saleId;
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

export function validateOneTimeGumroadPing(
  payload: GumroadPingPayload
): PingValidationResult {
  const productId = payload.product_id?.trim();
  const expectedProductId = getOneTimeGumroadProductId();

  if (!productId || productId !== expectedProductId) {
    return {
      ok: false,
      reason: "one_time_product_id_mismatch",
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

  const saleId = extractGumroadSaleId(payload);
  if (!saleId) {
    return { ok: false, reason: "missing_sale_id", payload };
  }

  return { ok: true, payload, checkoutId };
}
