import { getOneTimeGumroadProductId } from "./oneTimeConfig";
import { fulfillOneTimeFromPing } from "./oneTimeFulfill";
import {
  getGumroadProductId,
  pendingGumroadId,
} from "./subscriptionConfig";
import {
  extractCheckoutIdFromSale,
  GUMROAD_URL_PARAM_CHECKOUT_ID_KEY,
} from "./gumroadPing";
import { fulfillSubscriptionFromPing } from "./subscriptionFulfill";
import { getSupabaseAdmin } from "./supabaseAdmin";

type GumroadSale = Record<string, unknown>;

function saleContainsCheckoutId(
  sale: GumroadSale,
  checkoutId: string
): boolean {
  const fromSale = extractCheckoutIdFromSale(sale);
  if (fromSale === checkoutId) {
    return true;
  }
  return JSON.stringify(sale).includes(checkoutId);
}

function isSaleRefunded(sale: GumroadSale): boolean {
  return sale.refunded === true || sale.refunded === "true";
}

function buildPingPayloadFromSale(
  sale: GumroadSale,
  checkoutId: string,
  productId: string
): Record<string, string> {
  const email = String(sale.email ?? sale.purchase_email ?? "");
  return {
    product_id: productId,
    [GUMROAD_URL_PARAM_CHECKOUT_ID_KEY]: checkoutId,
    email,
    subscription_id: String(sale.subscription_id ?? ""),
    sale_id: String(sale.id ?? sale.sale_id ?? ""),
    test: String(sale.test ?? "false"),
  };
}

export async function tryCompensateFulfill(
  checkoutId: string
): Promise<boolean> {
  const token = process.env.GUMROAD_ACCESS_TOKEN;
  if (!token) {
    console.error("[compensate] GUMROAD_ACCESS_TOKEN missing");
    return false;
  }

  const admin = getSupabaseAdmin();
  const pendingId = pendingGumroadId(checkoutId);

  const { data: pending } = await admin
    .from("subscriptions")
    .select("user_id, status, created_at")
    .eq("gumroad_subscription_id", pendingId)
    .eq("status", "pending")
    .maybeSingle();

  if (!pending) {
    return false;
  }

  const { data: authUser, error: authError } =
    await admin.auth.admin.getUserById(pending.user_id);

  if (authError || !authUser?.user?.email) {
    console.error("[compensate] user lookup:", authError);
    return false;
  }

  const productId = getGumroadProductId();
  const url = new URL("https://api.gumroad.com/v2/sales");
  url.searchParams.set("access_token", token);
  url.searchParams.set("product_id", productId);
  url.searchParams.set("email", authUser.user.email);

  const response = await fetch(url.toString(), { method: "GET" });
  if (!response.ok) {
    console.error("[compensate] Gumroad API error:", response.status);
    return false;
  }

  const json = (await response.json()) as {
    success?: boolean;
    sales?: GumroadSale[];
  };

  if (!json.success || !json.sales?.length) {
    return false;
  }

  const pendingCreated = new Date(pending.created_at).getTime();

  for (const sale of json.sales) {
    if (isSaleRefunded(sale)) {
      continue;
    }
    if (!saleContainsCheckoutId(sale, checkoutId)) {
      continue;
    }

    const saleTime = sale.created_at ?? sale.sale_timestamp;
    if (saleTime) {
      const saleMs = new Date(String(saleTime)).getTime();
      if (!Number.isNaN(saleMs) && saleMs < pendingCreated - 60_000) {
        continue;
      }
    }

    const payload = buildPingPayloadFromSale(sale, checkoutId, productId);
    const result = await fulfillSubscriptionFromPing(payload);
    if (result.ok) {
      console.log("[compensate] fulfilled checkout_id=", checkoutId);
      return true;
    }
  }

  return false;
}

export async function tryCompensateOneTimeFulfill(
  checkoutId: string
): Promise<boolean> {
  const token = process.env.GUMROAD_ACCESS_TOKEN;
  if (!token) {
    console.error("[oneTimeCompensate] GUMROAD_ACCESS_TOKEN missing");
    return false;
  }

  const admin = getSupabaseAdmin();
  const pendingId = pendingGumroadId(checkoutId);

  const { data: pending } = await admin
    .from("one_time_purchases")
    .select("user_id, gumroad_sale_id, created_at")
    .eq("gumroad_sale_id", pendingId)
    .maybeSingle();

  if (!pending || !pending.gumroad_sale_id.startsWith("pending_")) {
    return false;
  }

  const { data: authUser, error: authError } =
    await admin.auth.admin.getUserById(pending.user_id);

  if (authError || !authUser?.user?.email) {
    console.error("[oneTimeCompensate] user lookup:", authError);
    return false;
  }

  const productId = getOneTimeGumroadProductId();
  const url = new URL("https://api.gumroad.com/v2/sales");
  url.searchParams.set("access_token", token);
  url.searchParams.set("product_id", productId);
  url.searchParams.set("email", authUser.user.email);

  const response = await fetch(url.toString(), { method: "GET" });
  if (!response.ok) {
    console.error("[oneTimeCompensate] Gumroad API error:", response.status);
    return false;
  }

  const json = (await response.json()) as {
    success?: boolean;
    sales?: GumroadSale[];
  };

  if (!json.success || !json.sales?.length) {
    return false;
  }

  const pendingCreated = new Date(pending.created_at).getTime();

  for (const sale of json.sales) {
    if (isSaleRefunded(sale)) {
      continue;
    }
    if (!saleContainsCheckoutId(sale, checkoutId)) {
      continue;
    }

    const saleTime = sale.created_at ?? sale.sale_timestamp;
    if (saleTime) {
      const saleMs = new Date(String(saleTime)).getTime();
      if (!Number.isNaN(saleMs) && saleMs < pendingCreated - 60_000) {
        continue;
      }
    }

    const payload = buildPingPayloadFromSale(sale, checkoutId, productId);
    const result = await fulfillOneTimeFromPing(payload);
    if (result.ok) {
      console.log("[oneTimeCompensate] fulfilled checkout_id=", checkoutId);
      return true;
    }
  }

  return false;
}
