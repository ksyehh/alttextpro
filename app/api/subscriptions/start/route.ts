import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/authServer";
import { buildGumroadCheckoutUrl } from "@/lib/subscriptionConfig";
import {
  createPendingSubscription,
  getActiveSubscriptionForUser,
  getRecentPendingForUser,
} from "@/lib/subscriptionFulfill";

export async function POST(request: Request) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const active = await getActiveSubscriptionForUser(user.id);
  if (active) {
    return NextResponse.json({
      alreadySubscribed: true,
      message: "You already have an active subscription",
    });
  }

  const recentPending = await getRecentPendingForUser(user.id);
  let checkoutId: string;

  if (recentPending) {
    checkoutId = recentPending.id;
  } else {
    const created = await createPendingSubscription(user.id);
    if ("error" in created) {
      return NextResponse.json({ error: created.error }, { status: 500 });
    }
    checkoutId = created.id;
  }

  return NextResponse.json({
    checkoutId,
    gumroadUrl: buildGumroadCheckoutUrl(checkoutId),
  });
}
