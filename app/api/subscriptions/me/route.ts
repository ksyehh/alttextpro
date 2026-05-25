import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/authServer";
import { getActiveSubscriptionForUser } from "@/lib/subscriptionFulfill";

export async function GET(request: Request) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const active = await getActiveSubscriptionForUser(user.id);

  return NextResponse.json({
    isSubscribed: Boolean(active),
    subscription: active
      ? {
          id: active.id,
          currentPeriodEnd: active.current_period_end,
        }
      : null,
  });
}
