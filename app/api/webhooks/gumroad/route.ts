import { NextResponse } from "next/server";
import {
  getAppSubscriptionIdFromPing,
  isRefundedPing,
  isSubscriptionSalePing,
  parseGumroadPingPayload,
  parsePingSaleTimestamp,
} from "@/lib/gumroadPing";
import {
  addPeriodDays,
  SUBSCRIPTION_PERIOD_DAYS,
} from "@/lib/subscriptionConfig";
import { fulfillSubscription } from "@/lib/subscriptionFulfill";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    let payload: Record<string, string> = {};

    if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await request.formData();
      payload = parseGumroadPingPayload(formData);
    } else {
      const body = await request.text();
      if (body) payload._raw = body;
    }

    const sellerId = process.env.GUMROAD_SELLER_ID;
    if (sellerId && payload.seller_id && payload.seller_id !== sellerId) {
      console.warn("[Gumroad Ping] seller_id mismatch");
      return NextResponse.json({ ok: true, ignored: true });
    }

    if (isRefundedPing(payload)) {
      return NextResponse.json({ ok: true, ignored: "refunded" });
    }

    if (!isSubscriptionSalePing(payload)) {
      console.log("[Gumroad Ping] non-subscription ping, skipping fulfill");
      return NextResponse.json({ ok: true, ignored: "not_subscription" });
    }

    const appSubscriptionId = getAppSubscriptionIdFromPing(payload);
    const gumroadSubscriptionId = payload.subscription_id?.trim();

    if (!appSubscriptionId || !gumroadSubscriptionId) {
      console.log("[Gumroad Ping] missing ids", {
        appSubscriptionId,
        gumroadSubscriptionId,
      });
      return NextResponse.json({ ok: true, ignored: "missing_ids" });
    }

    const periodStart = parsePingSaleTimestamp(payload);
    const periodEnd = addPeriodDays(periodStart, SUBSCRIPTION_PERIOD_DAYS);

    const result = await fulfillSubscription({
      appSubscriptionId,
      gumroadSubscriptionId,
      periodStart,
      periodEnd,
    });

    if (!result.ok) {
      console.error("[Gumroad Ping] fulfill failed", result.error);
      return NextResponse.json({ ok: false, error: result.error }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      fulfilled: true,
      alreadyFulfilled: result.alreadyFulfilled ?? false,
    });
  } catch (error) {
    console.error("[Gumroad Ping] error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to process ping" },
      { status: 500 }
    );
  }
}
