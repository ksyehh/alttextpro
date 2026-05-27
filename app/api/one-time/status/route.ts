import { NextResponse } from "next/server";
import { getUserIdFromRequest } from "../../../../lib/authServer";
import { tryCompensateOneTimeFulfill } from "../../../../lib/gumroadApi";
import { getOneTimeCheckoutStatusForUser } from "../../../../lib/oneTimeFulfill";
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
    const purchaseId = searchParams.get("purchase_id")?.trim();
    if (!checkoutId) {
      return NextResponse.json(
        { error: "checkout_id is required" },
        { status: 400 }
      );
    }

    let status = await getOneTimeCheckoutStatusForUser(
      checkoutId,
      userId,
      purchaseId || undefined
    );

    if (status === "pending") {
      const admin = getSupabaseAdmin();
      const { data: pendingRow } = await admin
        .from("one_time_purchases")
        .select("created_at")
        .eq("gumroad_sale_id", pendingGumroadId(checkoutId))
        .eq("user_id", userId)
        .maybeSingle();

      if (pendingRow) {
        const ageMs = Date.now() - new Date(pendingRow.created_at).getTime();
        if (ageMs >= COMPENSATE_AFTER_MS) {
          const compensated = await tryCompensateOneTimeFulfill(checkoutId);
          if (compensated) {
            status = await getOneTimeCheckoutStatusForUser(
              checkoutId,
              userId,
              purchaseId || undefined
            );
          }
        }
      }
    }

    if (status === "not_found") {
      return NextResponse.json({ error: "Checkout not found" }, { status: 404 });
    }

    return NextResponse.json({
      status,
      checkoutId,
      purchaseId: purchaseId ?? null,
    });
  } catch (error) {
    console.error("[one-time/status]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
