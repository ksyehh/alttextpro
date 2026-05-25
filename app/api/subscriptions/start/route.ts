import { NextResponse } from "next/server";
import { getUserIdFromRequest } from "../../../../lib/authServer";
import { getSupabaseAdmin } from "../../../../lib/supabaseAdmin";
import {
  buildCheckoutUrl,
  extractCheckoutIdFromPendingId,
  PENDING_REUSE_MINUTES,
  pendingGumroadId,
} from "../../../../lib/subscriptionConfig";

export async function POST(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = getSupabaseAdmin();
    const now = new Date();

    const { data: activeSubs, error: activeError } = await admin
      .from("subscriptions")
      .select("id, current_period_end, status")
      .eq("user_id", userId)
      .eq("status", "active");

    if (activeError) {
      console.error("[subscriptions/start] active lookup:", activeError);
      return NextResponse.json(
        { error: "Failed to check subscription" },
        { status: 500 }
      );
    }

    for (const sub of activeSubs ?? []) {
      const end = new Date(sub.current_period_end);
      if (end.getTime() > now.getTime()) {
        return NextResponse.json(
          { error: "Already subscribed", code: "already_subscribed" },
          { status: 409 }
        );
      }
    }

    const reuseCutoff = new Date(
      now.getTime() - PENDING_REUSE_MINUTES * 60 * 1000
    ).toISOString();

    const { data: pendingSubs, error: pendingError } = await admin
      .from("subscriptions")
      .select("id, gumroad_subscription_id, created_at")
      .eq("user_id", userId)
      .eq("status", "pending")
      .gte("created_at", reuseCutoff)
      .order("created_at", { ascending: false })
      .limit(1);

    if (pendingError) {
      console.error("[subscriptions/start] pending lookup:", pendingError);
      return NextResponse.json(
        { error: "Failed to create checkout" },
        { status: 500 }
      );
    }

    let checkoutId: string;
    let subscriptionId: string;

    if (pendingSubs?.[0]) {
      subscriptionId = pendingSubs[0].id;
      const extracted = extractCheckoutIdFromPendingId(
        pendingSubs[0].gumroad_subscription_id
      );
      checkoutId = extracted ?? crypto.randomUUID();
    } else {
      checkoutId = crypto.randomUUID();
      const periodPlaceholder = now.toISOString();

      const { data: inserted, error: insertError } = await admin
        .from("subscriptions")
        .insert({
          user_id: userId,
          status: "pending",
          gumroad_subscription_id: pendingGumroadId(checkoutId),
          current_period_start: periodPlaceholder,
          current_period_end: periodPlaceholder,
        })
        .select("id")
        .single();

      if (insertError || !inserted) {
        console.error("[subscriptions/start] insert:", insertError);
        return NextResponse.json(
          { error: "Failed to create pending subscription" },
          { status: 500 }
        );
      }
      subscriptionId = inserted.id;
    }

    const { data: existingCredits } = await admin
      .from("user_credits")
      .select("user_id")
      .eq("user_id", userId)
      .maybeSingle();

    if (!existingCredits) {
      const { error: creditsError } = await admin.from("user_credits").insert({
        user_id: userId,
        permanent_credits: 0,
        subscription_credits_remaining: 0,
      });

      if (creditsError) {
        console.error("[subscriptions/start] user_credits insert:", creditsError);
      }
    }

    return NextResponse.json({
      checkoutId,
      subscriptionId,
      checkoutUrl: buildCheckoutUrl(checkoutId),
    });
  } catch (error) {
    console.error("[subscriptions/start]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
