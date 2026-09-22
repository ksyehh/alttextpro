import type { Metadata, Viewport } from "next";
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

/**
 * 按场景输出 viewport（PERF-007）。Next 16 支持 `generateViewport` 动态读取 searchParams。
 * 注意：Next 恒会 seed 默认 viewport { width:device-width, initialScale:1 }，
 * 返回空对象 {} 不会抑制 meta（merge 保留默认值），因此无缝"无 viewport"不可行。
 * 方案：将 width/initialScale 显式覆写为 undefined，使 resolveViewportLayout 跳过
 * 这两个 key → content 为空 → SSR 不再输出可用 viewport meta。
 *  - perf-007-no-viewport      → 无 viewport meta（PERF-007-01 FAIL:P1）
 *  - perf-007-user-scalable-no → width + user-scalable=no（PERF-007-03 OPTIMIZE:P2）
 *  - 其余（含 baseline）        → 默认 width=device-width, initial-scale=1
 */
export async function generateViewport({ searchParams }: PageProps): Promise<Viewport> {
  const scenario = resolveScenario((await searchParams).scenario);
  if (scenario === "perf-007-no-viewport")
    return { width: undefined, initialScale: undefined } as unknown as Viewport;
  if (scenario === "perf-007-user-scalable-no")
    return { width: "device-width", initialScale: 1, userScalable: false };
  return { width: "device-width", initialScale: 1 };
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
      {config.slowPaintMs ? (
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t0=performance.now();while(performance.now()-t0<${config.slowPaintMs});})();`,
          }}
        />
      ) : null}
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
