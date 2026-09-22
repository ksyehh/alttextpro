import type { ScenarioConfig, ScenarioId } from "./index";

/**
 * 场景清单。baseline 为健康基线，后续所有场景都以它为底、只注入单一坏味道。
 */
export const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  baseline: {
    id: "baseline",
    description: "健康基线：所有 Check 应通过",
  },
  "seo-001-no-title": {
    id: "seo-001-no-title",
    description: "首页无 <title>",
    metadata: {
      title: null,
    },
  },
};

/** 未知/缺省场景 → 回落 baseline（fixture 不外溢）。 */
export function resolveScenario(raw?: string): ScenarioId {
  if (raw && raw in SCENARIOS) return raw as ScenarioId;
  return "baseline";
}
