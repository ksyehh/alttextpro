import {
  extractCheckoutId,
  extractGumroadSaleId,
  type GumroadPingPayload,
} from "./gumroadPing";
import { getSupabaseAdmin } from "./supabaseAdmin";
import {
  ONE_TIME_CREDITS_AMOUNT,
  ONE_TIME_PENDING_EXPIRE_MINUTES,
} from "./oneTimeConfig";
import { pendingGumroadId } from "./subscriptionConfig";

export type OneTimeFulfillResult = {
  ok: boolean;
  skipped?: boolean;
  reason?: string;
};

function isPendingGumroadSaleId(gumroadSaleId: string): boolean {
  return gumroadSaleId.startsWith("pending_");
}

export async function fulfillOneTimeFromPing(
  payload: GumroadPingPayload
): Promise<OneTimeFulfillResult> {
  const checkoutId = extractCheckoutId(payload);
  if (!checkoutId) {
    return { ok: false, reason: "missing_checkout_id" };
  }

  const saleId = extractGumroadSaleId(payload);
  if (!saleId) {
    return { ok: false, reason: "missing_sale_id" };
  }

  const admin = getSupabaseAdmin();
  const pendingId = pendingGumroadId(checkoutId);

  const { data: existingBySale } = await admin
    .from("one_time_purchases")
    .select("id, user_id, gumroad_sale_id")
    .eq("gumroad_sale_id", saleId)
    .maybeSingle();

  if (existingBySale && !isPendingGumroadSaleId(existingBySale.gumroad_sale_id)) {
    return { ok: true, skipped: true, reason: "already_fulfilled" };
  }

  const { data: pendingRow, error: pendingError } = await admin
    .from("one_time_purchases")
    .select("*")
    .eq("gumroad_sale_id", pendingId)
    .maybeSingle();

  if (pendingError) {
    console.error("[oneTimeFulfill] pending lookup:", pendingError);
    return { ok: false, reason: "pending_lookup_failed" };
  }

  if (!pendingRow) {
    return { ok: false, reason: "pending_not_found" };
  }

  if (!isPendingGumroadSaleId(pendingRow.gumroad_sale_id)) {
    return { ok: true, skipped: true, reason: "already_fulfilled" };
  }

  const userId = pendingRow.user_id;
  const creditsAmount = pendingRow.credits_amount ?? ONE_TIME_CREDITS_AMOUNT;

  const { data: updated, error: updateError } = await admin
    .from("one_time_purchases")
    .update({
      gumroad_sale_id: saleId,
    })
    .eq("id", pendingRow.id)
    .eq("gumroad_sale_id", pendingId)
    .select("id")
    .maybeSingle();

  if (updateError) {
    console.error("[oneTimeFulfill] purchase update:", updateError);
    return { ok: false, reason: "purchase_update_failed" };
  }

  if (!updated) {
    return { ok: true, skipped: true, reason: "already_fulfilled" };
  }

  await grantPermanentCredits(userId, creditsAmount);
  return { ok: true };
}

async function grantPermanentCredits(
  userId: string,
  amount: number
): Promise<void> {
  const admin = getSupabaseAdmin();

  const { data: existingCredits } = await admin
    .from("user_credits")
    .select("permanent_credits")
    .eq("user_id", userId)
    .maybeSingle();

  if (!existingCredits) {
    await admin.from("user_credits").insert({
      user_id: userId,
      permanent_credits: amount,
      subscription_credits_remaining: 0,
    });
    return;
  }

  const current = existingCredits.permanent_credits ?? 0;
  await admin
    .from("user_credits")
    .update({
      permanent_credits: current + amount,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", userId);
}

export async function getOneTimeCheckoutStatusForUser(
  checkoutId: string,
  userId: string,
  purchaseId?: string
): Promise<"pending" | "paid" | "expired" | "not_found"> {
  const admin = getSupabaseAdmin();
  const pendingId = pendingGumroadId(checkoutId);

  if (purchaseId) {
    const { data: byId } = await admin
      .from("one_time_purchases")
      .select("*")
      .eq("id", purchaseId)
      .eq("user_id", userId)
      .maybeSingle();

    if (byId) {
      if (!isPendingGumroadSaleId(byId.gumroad_sale_id)) {
        return "paid";
      }
      const createdAt = new Date(byId.created_at).getTime();
      const expireMs = ONE_TIME_PENDING_EXPIRE_MINUTES * 60 * 1000;
      if (Date.now() - createdAt > expireMs) {
        return "expired";
      }
      return "pending";
    }
  }

  const { data: row } = await admin
    .from("one_time_purchases")
    .select("*")
    .eq("gumroad_sale_id", pendingId)
    .eq("user_id", userId)
    .maybeSingle();

  if (row) {
    if (!isPendingGumroadSaleId(row.gumroad_sale_id)) {
      return "paid";
    }

    const createdAt = new Date(row.created_at).getTime();
    const expireMs = ONE_TIME_PENDING_EXPIRE_MINUTES * 60 * 1000;
    if (Date.now() - createdAt > expireMs) {
      return "expired";
    }

    return "pending";
  }

  return "not_found";
}
