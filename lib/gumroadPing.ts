import { APP_SUBSCRIPTION_ID_FIELD } from "./subscriptionConfig";

export type GumroadPingPayload = Record<string, string>;

export function parseGumroadPingPayload(
  formData: FormData
): GumroadPingPayload {
  const payload: GumroadPingPayload = {};
  formData.forEach((value, key) => {
    payload[key] = String(value);
  });
  return payload;
}

export function getAppSubscriptionIdFromPing(
  payload: GumroadPingPayload
): string | null {
  const flatKey = `custom_fields[${APP_SUBSCRIPTION_ID_FIELD}]`;
  if (payload[flatKey]) return payload[flatKey];

  const direct = payload[APP_SUBSCRIPTION_ID_FIELD];
  if (direct) return direct;

  const raw = payload.custom_fields;
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Record<string, string>;
    return parsed[APP_SUBSCRIPTION_ID_FIELD] ?? null;
  } catch {
    return null;
  }
}

export function isRefundedPing(payload: GumroadPingPayload): boolean {
  const refunded = payload.refunded?.toLowerCase();
  return refunded === "true" || refunded === "1";
}

export function isSubscriptionSalePing(payload: GumroadPingPayload): boolean {
  return Boolean(payload.subscription_id?.trim());
}

export function parsePingSaleTimestamp(payload: GumroadPingPayload): Date {
  const raw =
    payload.sale_timestamp ??
    payload.created_at ??
    payload.purchased_at ??
    payload.sale_date;
  if (raw) {
    const d = new Date(raw);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return new Date();
}
