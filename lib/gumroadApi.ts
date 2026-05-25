import {
  APP_SUBSCRIPTION_ID_FIELD,
  GUMROAD_PRODUCT_PERMALINK,
  addPeriodDays,
  SUBSCRIPTION_PERIOD_DAYS,
} from "./subscriptionConfig";
import {
  fulfillSubscription,
  type FulfillResult,
} from "./subscriptionFulfill";

type GumroadSale = {
  id: string;
  subscription_id?: string | null;
  refunded: boolean;
  product_permalink?: string;
  custom_fields?: Record<string, string>;
  created_at?: string;
  sale_timestamp?: string;
};

type GumroadSalesResponse = {
  success: boolean;
  sales: GumroadSale[];
  next_page_url?: string | null;
};

function getCustomField(
  sale: GumroadSale,
  field: string
): string | null {
  const value = sale.custom_fields?.[field];
  return value != null && String(value).trim() !== ""
    ? String(value).trim()
    : null;
}

export async function reconcileCheckoutFromGumroad(
  checkoutId: string
): Promise<FulfillResult | { ok: false; error: string; notFound: true }> {
  const token = process.env.GUMROAD_ACCESS_TOKEN;
  if (!token) {
    return { ok: false, error: "GUMROAD_ACCESS_TOKEN not configured" };
  }

  let page = 1;
  const maxPages = 5;

  while (page <= maxPages) {
    const url = new URL("https://api.gumroad.com/v2/sales");
    url.searchParams.set("page", String(page));

    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      console.error("[gumroadApi] sales list failed", res.status);
      return { ok: false, error: `Gumroad API error: ${res.status}` };
    }

    const body = (await res.json()) as GumroadSalesResponse;
    if (!body.success) {
      return { ok: false, error: "Gumroad API returned success=false" };
    }

    for (const sale of body.sales ?? []) {
      if (sale.refunded) continue;
      if (
        sale.product_permalink &&
        sale.product_permalink !== GUMROAD_PRODUCT_PERMALINK
      ) {
        continue;
      }

      const appId = getCustomField(sale, APP_SUBSCRIPTION_ID_FIELD);
      if (appId !== checkoutId) continue;

      const gumroadSubscriptionId =
        sale.subscription_id?.trim() || `sale_${sale.id}`;

      const periodStart = sale.sale_timestamp
        ? new Date(sale.sale_timestamp)
        : sale.created_at
          ? new Date(sale.created_at)
          : new Date();

      return fulfillSubscription({
        appSubscriptionId: checkoutId,
        gumroadSubscriptionId,
        periodStart,
        periodEnd: addPeriodDays(periodStart, SUBSCRIPTION_PERIOD_DAYS),
      });
    }

    if (!body.next_page_url) break;
    page += 1;
  }

  return { ok: false, error: "No matching paid sale found", notFound: true };
}
