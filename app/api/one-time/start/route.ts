import { NextResponse } from "next/server";
import { getUserIdFromRequest } from "../../../../lib/authServer";
import {
  buildOneTimeCheckoutUrl,
  ONE_TIME_CREDITS_AMOUNT,
  ONE_TIME_PENDING_REUSE_MINUTES,
} from "../../../../lib/oneTimeConfig";
import { getSupabaseAdmin } from "../../../../lib/supabaseAdmin";
import {
  extractCheckoutIdFromPendingId,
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

    const reuseCutoff = new Date(
      now.getTime() - ONE_TIME_PENDING_REUSE_MINUTES * 60 * 1000
    ).toISOString();

    const { data: pendingPurchases, error: pendingError } = await admin
      .from("one_time_purchases")
      .select("id, gumroad_sale_id, created_at")
      .eq("user_id", userId)
      .like("gumroad_sale_id", "pending_%")
      .gte("created_at", reuseCutoff)
      .order("created_at", { ascending: false })
      .limit(1);

    if (pendingError) {
      console.error("[one-time/start] pending lookup:", pendingError);
      return NextResponse.json(
        { error: "Failed to create checkout" },
        { status: 500 }
      );
    }

    let checkoutId: string;
    let purchaseId: string;

    if (pendingPurchases?.[0]) {
      purchaseId = pendingPurchases[0].id;
      const extracted = extractCheckoutIdFromPendingId(
        pendingPurchases[0].gumroad_sale_id
      );
      checkoutId = extracted ?? crypto.randomUUID();
    } else {
      checkoutId = crypto.randomUUID();
      const { data: inserted, error: insertError } = await admin
        .from("one_time_purchases")
        .insert({
          user_id: userId,
          credits_amount: ONE_TIME_CREDITS_AMOUNT,
          gumroad_sale_id: pendingGumroadId(checkoutId),
        })
        .select("id")
        .single();

      if (insertError || !inserted) {
        console.error("[one-time/start] insert:", insertError);
        return NextResponse.json(
          { error: "Failed to create pending purchase" },
          { status: 500 }
        );
      }
      purchaseId = inserted.id;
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
        console.error("[one-time/start] user_credits insert:", creditsError);
      }
    }

    return NextResponse.json({
      checkoutId,
      purchaseId,
      checkoutUrl: buildOneTimeCheckoutUrl(checkoutId),
    });
  } catch (error) {
    console.error("[one-time/start]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
