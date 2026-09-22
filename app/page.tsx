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

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const config =
    SCENARIOS[resolveScenario(params.scenario)] ?? SCENARIOS["baseline"];

  return (
    <>
      {config.render?.skipJsonLd ? null : (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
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
            }),
          }}
        />
      )}
      <HomeClient scenario={config} />
    </>
  );
}
