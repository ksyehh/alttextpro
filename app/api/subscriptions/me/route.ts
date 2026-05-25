import { NextResponse } from "next/server";
import { getUserIdFromRequest } from "../../../../lib/authServer";
import { getSupabaseAdmin } from "../../../../lib/supabaseAdmin";

export async function GET(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = getSupabaseAdmin();
    const now = Date.now();

    const { data: subs, error } = await admin
      .from("subscriptions")
      .select("status, current_period_end, gumroad_subscription_id")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("current_period_end", { ascending: false });

    if (error) {
      console.error("[subscriptions/me]", error);
      return NextResponse.json(
        { error: "Failed to load subscription" },
        { status: 500 }
      );
    }

    for (const sub of subs ?? []) {
      if (sub.gumroad_subscription_id.startsWith("pending_")) {
        continue;
      }
      const end = new Date(sub.current_period_end).getTime();
      if (end > now) {
        return NextResponse.json({
          subscribed: true,
          status: "active",
          periodEnd: sub.current_period_end,
        });
      }
    }

    return NextResponse.json({
      subscribed: false,
      status: null,
      periodEnd: null,
    });
  } catch (error) {
    console.error("[subscriptions/me]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
