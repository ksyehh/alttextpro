import { NextResponse } from "next/server";
import {
  parseGumroadPingRequest,
  validateGumroadPing,
} from "../../../../lib/gumroadPing";
import { fulfillSubscriptionFromPing } from "../../../../lib/subscriptionFulfill";

export async function POST(request: Request) {
  try {
    const payload = await parseGumroadPingRequest(request);

    console.log("[Gumroad Ping] keys:", Object.keys(payload).join(", "));

    const validation = validateGumroadPing(payload);
    if (!validation.ok) {
      console.log("[Gumroad Ping] skipped:", validation.reason);
      return new NextResponse("", { status: 200 });
    }

    const result = await fulfillSubscriptionFromPing(validation.payload);

    console.log("[Gumroad Ping] fulfill:", result);

    return new NextResponse("", { status: 200 });
  } catch (error) {
    console.error("[Gumroad Ping] error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to process ping" },
      { status: 500 }
    );
  }
}
