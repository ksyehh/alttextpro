import type { Metadata } from "next";
import { headers } from "next/headers";
import HomeClient from "./home-client";
import { SCENARIOS, resolveScenario } from "./test-scenarios/scenarios";
import { getMetadataForScenario } from "./test-scenarios/metadata";

interface PageProps {
  searchParams: Promise<{ scenario?: string }>;
}

async function resolveBaseUrl(): Promise<string> {
  const h = await headers();
  const host = h.get("host") ?? "alttextpro.com";
  const proto = (h.get("x-forwarded-proto") ?? "https").split(",")[0].trim();
  return `${proto}://${host}`;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  return getMetadataForScenario(resolveScenario(params.scenario), await resolveBaseUrl());
}

/** 合法 JSON-LD（baseline 及多数场景） */
const VALID_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AltTextPro",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
});

/** 畸形 JSON-LD（缺少闭合花括号，语法错误）→ SEO-009-02 FAIL */
const INVALID_JSON_LD = '{"@type": "SoftwareApplication",';

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const config =
    SCENARIOS[resolveScenario(params.scenario)] ?? SCENARIOS["baseline"];

  const jsonLdHtml = config.skipJsonLd
    ? null
    : config.jsonLd === "invalid"
      ? INVALID_JSON_LD
      : VALID_JSON_LD;

  return (
    <>
      {jsonLdHtml && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml }}
        />
      )}
      <HomeClient scenario={config} />
    </>
  );
}
