import { getSupabaseAdmin } from "./supabaseAdmin";
import {
  addPeriodDays,
  SUBSCRIPTION_MONTHLY_CREDITS,
  SUBSCRIPTION_PERIOD_DAYS,
} from "./subscriptionConfig";

export type FulfillResult =
  | { ok: true; alreadyFulfilled?: boolean; userId: string }
  | { ok: false; error: string };

export async function createPendingSubscription(
  userId: string
): Promise<{ id: string } | { error: string }> {
  const supabase = getSupabaseAdmin();
  const id = crypto.randomUUID();
  const now = new Date();
  const periodEnd = addPeriodDays(now, SUBSCRIPTION_PERIOD_DAYS);

  const { error } = await supabase.from("subscriptions").insert({
    id,
    user_id: userId,
    status: "pending",
    gumroad_subscription_id: `pending_${id}`,
    current_period_start: now.toISOString(),
    current_period_end: periodEnd.toISOString(),
  });

  if (error) {
    console.error("[createPendingSubscription]", error);
    return { error: error.message };
  }

  return { id };
}

export async function fulfillSubscription(params: {
  appSubscriptionId: string;
  gumroadSubscriptionId: string;
  periodStart?: Date;
  periodEnd?: Date;
}): Promise<FulfillResult> {
  const { appSubscriptionId, gumroadSubscriptionId } = params;
  const supabase = getSupabaseAdmin();

  const { data: existingByGumroad } = await supabase
    .from("subscriptions")
    .select("id, user_id, status")
    .eq("gumroad_subscription_id", gumroadSubscriptionId)
    .maybeSingle();

  if (existingByGumroad?.status === "active") {
    return {
      ok: true,
      alreadyFulfilled: true,
      userId: existingByGumroad.user_id,
    };
  }

  const { data: checkout, error: fetchError } = await supabase
    .from("subscriptions")
    .select("id, user_id, status, gumroad_subscription_id")
    .eq("id", appSubscriptionId)
    .maybeSingle();

  if (fetchError || !checkout) {
    return { ok: false, error: "Checkout subscription not found" };
  }

  if (checkout.status === "active") {
    return { ok: true, alreadyFulfilled: true, userId: checkout.user_id };
  }

  const periodStart = params.periodStart ?? new Date();
  const periodEnd =
    params.periodEnd ?? addPeriodDays(periodStart, SUBSCRIPTION_PERIOD_DAYS);
  const nowIso = new Date().toISOString();

  const { error: updateSubError } = await supabase
    .from("subscriptions")
    .update({
      status: "active",
      gumroad_subscription_id: gumroadSubscriptionId,
      current_period_start: periodStart.toISOString(),
      current_period_end: periodEnd.toISOString(),
      updated_at: nowIso,
    })
    .eq("id", appSubscriptionId);

  if (updateSubError) {
    console.error("[fulfillSubscription] update subscription", updateSubError);
    return { ok: false, error: updateSubError.message };
  }

  const { data: existingCredits } = await supabase
    .from("user_credits")
    .select("user_id")
    .eq("user_id", checkout.user_id)
    .maybeSingle();

  if (existingCredits) {
    const { error: creditsError } = await supabase
      .from("user_credits")
      .update({
        subscription_credits_remaining: SUBSCRIPTION_MONTHLY_CREDITS,
        subscription_period_ends_at: periodEnd.toISOString(),
        updated_at: nowIso,
      })
      .eq("user_id", checkout.user_id);

    if (creditsError) {
      console.error("[fulfillSubscription] update credits", creditsError);
      return { ok: false, error: creditsError.message };
    }
  } else {
    const { error: insertCreditsError } = await supabase
      .from("user_credits")
      .insert({
        user_id: checkout.user_id,
        permanent_credits: 0,
        subscription_credits_remaining: SUBSCRIPTION_MONTHLY_CREDITS,
        subscription_period_ends_at: periodEnd.toISOString(),
        updated_at: nowIso,
      });

    if (insertCreditsError) {
      console.error("[fulfillSubscription] insert credits", insertCreditsError);
      return { ok: false, error: insertCreditsError.message };
    }
  }

  return { ok: true, userId: checkout.user_id };
}

export async function getActiveSubscriptionForUser(userId: string) {
  const supabase = getSupabaseAdmin();
  const now = new Date().toISOString();

  const { data } = await supabase
    .from("subscriptions")
    .select("id, status, current_period_end")
    .eq("user_id", userId)
    .eq("status", "active")
    .gt("current_period_end", now)
    .order("current_period_end", { ascending: false })
    .limit(1)
    .maybeSingle();

  return data;
}

export async function getRecentPendingForUser(userId: string) {
  const supabase = getSupabaseAdmin();
  const since = new Date(
    Date.now() - 30 * 60 * 1000
  ).toISOString();

  const { data } = await supabase
    .from("subscriptions")
    .select("id, created_at")
    .eq("user_id", userId)
    .eq("status", "pending")
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  return data;
}

export async function getCheckoutById(checkoutId: string, userId: string) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("subscriptions")
    .select(
      "id, user_id, status, current_period_end, created_at, gumroad_subscription_id"
    )
    .eq("id", checkoutId)
    .maybeSingle();

  if (error || !data || data.user_id !== userId) return null;
  return data;
}
