import type { Metadata } from "next";
import type { ScenarioId } from "./index";
import { SCENARIOS } from "./scenarios";

/**
 * 生成基于当前访问域名的健康 metadata（baseline）。
 *
 * canonical / og.url / og.image 均基于 `baseUrl` 动态生成，确保与扫描时的
 * finalUrl 同源，避免 SEO-002-03（Host & Protocol Match）误判 FAIL(P1)。
 */
function getBaseMetadata(baseUrl: string): Metadata {
  return {
    // title 50~60 字符：产品名 + 价值主张
    title: "AltTextPro — AI Alt Text Generator for Images",
    // description 120~158 字符 + 行动召唤
    description:
      "Generate accurate, SEO-friendly alt text for any image with AltTextPro's AI. Boost accessibility, climb search rankings, and save hours of manual captioning.",
    alternates: { canonical: `${baseUrl}/` },
    openGraph: {
      type: "website",
      siteName: "AltTextPro",
      title: "AltTextPro — AI Alt Text Generator for Images",
      description:
        "Generate accurate, SEO-friendly alt text for your images with AI. Boost accessibility and save hours of manual work.",
      url: `${baseUrl}/`,
      images: [{ url: `${baseUrl}/globe.svg` }],
    },
  };
}

/**
 * 根据场景返回 metadata。baseline 或未配置 metadata → 返回健康基线；
 * 配置了 `title: null` 等 → 从基线中删除对应字段（实现"缺失目标"）。
 * 只删除场景指定的字段，OG / canonical 等其余字段保持 baseline。
 */
export function getMetadataForScenario(
  scenario: ScenarioId,
  baseUrl: string,
): Metadata {
  const baseline = getBaseMetadata(baseUrl);
  const config = SCENARIOS[scenario];
  if (!config?.metadata) return baseline;

  const merged: Metadata = { ...baseline };

  if (config.metadata.title === null) {
    delete merged.title;
  } else if (config.metadata.title) {
    merged.title = config.metadata.title;
  }

  if (config.metadata.description === null) {
    delete merged.description;
  } else if (config.metadata.description) {
    merged.description = config.metadata.description;
  }

  if (config.metadata.canonical === null) {
    delete merged.alternates;
  } else if (config.metadata.canonical) {
    merged.alternates = { canonical: config.metadata.canonical };
  }

  return merged;
}
