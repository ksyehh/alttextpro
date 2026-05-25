import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/authServer";
import { reconcileCheckoutFromGumroad } from "@/lib/gumroadApi";
import {
  POLL_EXPIRE_MS,
  RECONCILE_AFTER_MS,
  SUBSCRIPTION_MONTHLY_CREDITS,
} from "@/lib/subscriptionConfig";
import { getCheckoutById } from "@/lib/subscriptionFulfill";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request: Request) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const checkoutId = searchParams.get("checkoutId");
  if (!checkoutId) {
    return NextResponse.json(
      { error: "checkoutId is required" },
      { status: 400 }
    );
  }

  let checkout = await getCheckoutById(checkoutId, user.id);
  if (!checkout) {
    return NextResponse.json({ error: "Checkout not found" }, { status: 404 });
  }

  if (checkout.status === "pending") {
    const createdAt = new Date(checkout.created_at).getTime();
    const ageMs = Date.now() - createdAt;

    if (ageMs >= RECONCILE_AFTER_MS) {
      const reconcileResult = await reconcileCheckoutFromGumroad(checkoutId);
      if (reconcileResult.ok) {
        checkout = await getCheckoutById(checkoutId, user.id);
      }
    }

    if (checkout?.status === "pending" && ageMs >= POLL_EXPIRE_MS) {
      return NextResponse.json({
        status: "expired",
        message: "Payment confirmation timed out. Please try again.",
      });
    }
  }

  if (!checkout) {
    return NextResponse.json({ error: "Checkout not found" }, { status: 404 });
  }

  if (checkout.status === "active") {
    const supabase = getSupabaseAdmin();
    const { data: credits } = await supabase
      .from("user_credits")
      .select("subscription_credits_remaining, subscription_period_ends_at")
      .eq("user_id", user.id)
      .maybeSingle();

    return NextResponse.json({
      status: "active",
      subscriptionCredits:
        credits?.subscription_credits_remaining ?? SUBSCRIPTION_MONTHLY_CREDITS,
      periodEnd: checkout.current_period_end,
    });
  }

  return NextResponse.json({ status: "pending" });
}
