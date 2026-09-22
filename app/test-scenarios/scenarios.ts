import type { ScenarioConfig, ScenarioId } from "./index";

/**
 * 场景清单。baseline 为健康基线，后续所有场景都以它为底、只注入单一坏味道。
 */
export const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  baseline: {
    id: "baseline",
    description: "健康基线：H1 + 完整首段(≥30字符)，多数 Check 应通过",
  },
  "seo-001-no-title": {
    id: "seo-001-no-title",
    description: "首页无 <title>",
    metadata: { title: null },
  },
  "seo-001-no-desc": {
    id: "seo-001-no-desc",
    description: "首页无 meta description",
    metadata: { skipDescription: true },
  },
  "seo-002-no-canonical": {
    id: "seo-002-no-canonical",
    description: "首页无 canonical",
    metadata: { skipCanonical: true },
  },
  "seo-005-no-h1": {
    id: "seo-005-no-h1",
    description: "首页无 H1",
    render: { skipH1: true },
  },
  "seo-005-multi-h1": {
    id: "seo-005-multi-h1",
    description: "首页共 3 个 H1",
    render: { extraH1Count: 2 },
  },
  "seo-008-no-alt": {
    id: "seo-008-no-alt",
    description: "加入 2 张无 alt 图片",
    render: { addImagesWithoutAlt: 2 },
  },
  "seo-009-no-jsonld": {
    id: "seo-009-no-jsonld",
    description: "首页无 JSON-LD",
    skipJsonLd: true,
  },
  "ss-001-no-og": {
    id: "ss-001-no-og",
    description: "首页无 Open Graph",
    metadata: { skipOg: true },
  },
  "ld-001-no-tagline": {
    id: "ld-001-no-tagline",
    description: "移除 Hero 首段（保留 H1）",
    render: { skipHeroTagline: true },
  },
};

/** 未知/缺省场景 → 回落 baseline（fixture 不外溢）。 */
export function resolveScenario(raw?: string): ScenarioId {
  if (raw && raw in SCENARIOS) return raw as ScenarioId;
  return "baseline";
}
