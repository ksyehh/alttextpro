import { NextResponse } from "next/server";
import { getOneTimeGumroadProductId } from "../../../../lib/oneTimeConfig";
import { fulfillOneTimeFromPing } from "../../../../lib/oneTimeFulfill";
import {
  parseGumroadPingRequest,
  validateGumroadPing,
  validateOneTimeGumroadPing,
} from "../../../../lib/gumroadPing";
import { getGumroadProductId } from "../../../../lib/subscriptionConfig";
import { fulfillSubscriptionFromPing } from "../../../../lib/subscriptionFulfill";

function resolveProductKind(
  productId: string | undefined
): "subscription" | "one_time" | "unknown" {
  if (!productId) {
    return "unknown";
  }
  try {
    if (productId === getGumroadProductId()) {
      return "subscription";
    }
  } catch {
    // subscription product id not configured
  }
  try {
    if (productId === getOneTimeGumroadProductId()) {
      return "one_time";
    }
  } catch {
    // one-time product id not configured
  }
  return "unknown";
}

export async function POST(request: Request) {
  try {
    const payload = await parseGumroadPingRequest(request);

    console.log("[Gumroad Ping] keys:", Object.keys(payload).join(", "));

    const productId = payload.product_id?.trim();
    const kind = resolveProductKind(productId);

    if (kind === "one_time") {
      const validation = validateOneTimeGumroadPing(payload);
      if (!validation.ok) {
        console.log("[Gumroad Ping] one-time skipped:", validation.reason);
        return new NextResponse("", { status: 200 });
      }

      const result = await fulfillOneTimeFromPing(validation.payload);
      console.log("[Gumroad Ping] one-time fulfill:", result);
      return new NextResponse("", { status: 200 });
    }

    if (kind === "subscription") {
      const validation = validateGumroadPing(payload);
      if (!validation.ok) {
        console.log("[Gumroad Ping] subscription skipped:", validation.reason);
        return new NextResponse("", { status: 200 });
      }

      const result = await fulfillSubscriptionFromPing(validation.payload);
      console.log("[Gumroad Ping] subscription fulfill:", result);
      return new NextResponse("", { status: 200 });
    }

    console.log("[Gumroad Ping] skipped: unknown product_id", productId);
    return new NextResponse("", { status: 200 });
  } catch (error) {
    console.error("[Gumroad Ping] error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to process ping" },
      { status: 500 }
    );
  }
}
