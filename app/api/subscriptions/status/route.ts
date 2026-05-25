import { NextResponse } from "next/server";
import { getUserIdFromRequest } from "../../../../lib/authServer";
import { tryCompensateFulfill } from "../../../../lib/gumroadApi";
import { getCheckoutStatusForUser } from "../../../../lib/subscriptionFulfill";
import { getSupabaseAdmin } from "../../../../lib/supabaseAdmin";
import {
  COMPENSATE_AFTER_MS,
  pendingGumroadId,
} from "../../../../lib/subscriptionConfig";

export async function GET(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const checkoutId = searchParams.get("checkout_id")?.trim();
    const subscriptionId = searchParams.get("subscription_id")?.trim();
    if (!checkoutId) {
      return NextResponse.json(
        { error: "checkout_id is required" },
        { status: 400 }
      );
    }

    let status = await getCheckoutStatusForUser(
      checkoutId,
      userId,
      subscriptionId || undefined
    );

    if (status === "pending") {
      const admin = getSupabaseAdmin();
      const { data: pendingRow } = await admin
        .from("subscriptions")
        .select("created_at")
        .eq("gumroad_subscription_id", pendingGumroadId(checkoutId))
        .eq("user_id", userId)
        .maybeSingle();

      if (pendingRow) {
        const ageMs =
          Date.now() - new Date(pendingRow.created_at).getTime();
        if (ageMs >= COMPENSATE_AFTER_MS) {
          const compensated = await tryCompensateFulfill(checkoutId);
          if (compensated) {
            status = await getCheckoutStatusForUser(
              checkoutId,
              userId,
              subscriptionId || undefined
            );
          }
        }
      }
    }

    if (status === "not_found") {
      return NextResponse.json({ error: "Checkout not found" }, { status: 404 });
    }

    return NextResponse.json({ status, checkoutId });
  } catch (error) {
    console.error("[subscriptions/status]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
