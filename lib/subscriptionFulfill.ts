import {
  extractCheckoutId,
  extractGumroadSubscriptionKey,
  type GumroadPingPayload,
} from "./gumroadPing";
import { getSupabaseAdmin } from "./supabaseAdmin";
import {
  pendingGumroadId,
  PENDING_EXPIRE_MINUTES,
  SUBSCRIPTION_CREDITS_AMOUNT,
  SUBSCRIPTION_PERIOD_DAYS,
} from "./subscriptionConfig";

export type FulfillResult = {
  ok: boolean;
  skipped?: boolean;
  reason?: string;
};

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

export async function fulfillSubscriptionFromPing(
  payload: GumroadPingPayload
): Promise<FulfillResult> {
  const checkoutId = extractCheckoutId(payload);
  if (!checkoutId) {
    return { ok: false, reason: "missing_checkout_id" };
  }

  const gumroadKey = extractGumroadSubscriptionKey(payload);
  if (!gumroadKey) {
    return { ok: false, reason: "missing_gumroad_key" };
  }

  const admin = getSupabaseAdmin();
  const pendingId = pendingGumroadId(checkoutId);

  const { data: existingByGumroad } = await admin
    .from("subscriptions")
    .select("id, status, user_id")
    .eq("gumroad_subscription_id", gumroadKey)
    .maybeSingle();

  if (existingByGumroad?.status === "active") {
    return { ok: true, skipped: true, reason: "already_fulfilled" };
  }

  const { data: pendingRow, error: pendingError } = await admin
    .from("subscriptions")
    .select("*")
    .eq("gumroad_subscription_id", pendingId)
    .eq("status", "pending")
    .maybeSingle();

  if (pendingError) {
    console.error("[fulfill] pending lookup:", pendingError);
    return { ok: false, reason: "pending_lookup_failed" };
  }

  if (!pendingRow) {
    if (existingByGumroad) {
      return { ok: true, skipped: true, reason: "no_pending_row" };
    }
    return { ok: false, reason: "pending_not_found" };
  }

  const userId = pendingRow.user_id;
  const periodStart = new Date();
  const periodEnd = addDays(periodStart, SUBSCRIPTION_PERIOD_DAYS);

  if (existingByGumroad && existingByGumroad.id !== pendingRow.id) {
    await admin.from("subscriptions").delete().eq("id", pendingRow.id);
    await grantSubscriptionCredits(userId, periodEnd);
    return {
      ok: true,
      skipped: true,
      reason: "merged_to_existing_gumroad_row",
    };
  }

  const { error: updateError } = await admin
    .from("subscriptions")
    .update({
      status: "active",
      gumroad_subscription_id: gumroadKey,
      current_period_start: periodStart.toISOString(),
      current_period_end: periodEnd.toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", pendingRow.id);

  if (updateError) {
    console.error("[fulfill] subscription update:", updateError);
    return { ok: false, reason: "subscription_update_failed" };
  }

  await grantSubscriptionCredits(userId, periodEnd);
  return { ok: true };
}

async function grantSubscriptionCredits(
  userId: string,
  periodEnd: Date
): Promise<void> {
  const admin = getSupabaseAdmin();

  const { data: existingCredits } = await admin
    .from("user_credits")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (!existingCredits) {
    await admin.from("user_credits").insert({
      user_id: userId,
      permanent_credits: 0,
      subscription_credits_remaining: SUBSCRIPTION_CREDITS_AMOUNT,
      subscription_period_ends_at: periodEnd.toISOString(),
    });
    return;
  }

  await admin
    .from("user_credits")
    .update({
      subscription_credits_remaining: SUBSCRIPTION_CREDITS_AMOUNT,
      subscription_period_ends_at: periodEnd.toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", userId);
}

function isActiveSubscription(
  status: string,
  periodEnd: string,
  gumroadSubscriptionId: string
): boolean {
  if (status !== "active") {
    return false;
  }
  if (gumroadSubscriptionId.startsWith("pending_")) {
    return false;
  }
  return new Date(periodEnd).getTime() > Date.now();
}

export async function getCheckoutStatusForUser(
  checkoutId: string,
  userId: string,
  subscriptionId?: string
): Promise<"pending" | "paid" | "expired" | "not_found"> {
  const admin = getSupabaseAdmin();
  const pendingId = pendingGumroadId(checkoutId);

  if (subscriptionId) {
    const { data: byId } = await admin
      .from("subscriptions")
      .select("*")
      .eq("id", subscriptionId)
      .eq("user_id", userId)
      .maybeSingle();

    if (byId) {
      if (isActiveSubscription(
        byId.status,
        byId.current_period_end,
        byId.gumroad_subscription_id
      )) {
        return "paid";
      }
      if (byId.status === "pending") {
        const createdAt = new Date(byId.created_at).getTime();
        const expireMs = PENDING_EXPIRE_MINUTES * 60 * 1000;
        if (Date.now() - createdAt > expireMs) {
          return "expired";
        }
        return "pending";
      }
    }
  }

  const { data: row } = await admin
    .from("subscriptions")
    .select("*")
    .eq("gumroad_subscription_id", pendingId)
    .eq("user_id", userId)
    .maybeSingle();

  if (row) {
    if (isActiveSubscription(
      row.status,
      row.current_period_end,
      row.gumroad_subscription_id
    )) {
      return "paid";
    }

    const createdAt = new Date(row.created_at).getTime();
    const expireMs = PENDING_EXPIRE_MINUTES * 60 * 1000;
    if (Date.now() - createdAt > expireMs) {
      return "expired";
    }

    return "pending";
  }

  return "not_found";
}
