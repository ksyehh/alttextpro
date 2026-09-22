import type { ScenarioConfig, ScenarioId } from "./index";

/**
 * 场景清单。baseline 为健康基线，后续所有场景都以它为底、只注入单一坏味道。
 */
export const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  baseline: {
    id: "baseline",
    description: "健康基线：H1 + 完整首段，多数 Check 应通过",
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
  "tl-001-no-privacy": {
    id: "tl-001-no-privacy",
    description: "移除 Footer 的 /privacy 链接",
    render: { skipPrivacyLink: true },
  },
  "co-003-no-pricing": {
    id: "co-003-no-pricing",
    description: "移除导航的 /pricing 链接",
    render: { skipPricingLink: true },
  },
  "co-002-no-cta": {
    id: "co-002-no-cta",
    description: "移除首页主 CTA 按钮",
    render: { skipCta: true },
  },
  "seo-007-broken-nav": {
    id: "seo-007-broken-nav",
    description: "Footer 的 /about 改为 404 链接",
    render: { brokenNavHref: "/this-page-does-not-exist-404" },
  },
  "seo-009-invalid-jsonld": {
    id: "seo-009-invalid-jsonld",
    description: "注入语法错误的 JSON-LD",
    jsonLd: "invalid",
  },
  "pa-008-staging-leak": {
    id: "pa-008-staging-leak",
    description: "HTML 注入 staging. 引用",
    render: { injectStagingText: "https://staging.alttextpro.com" },
  },
  "se-004-exposed-key": {
    id: "se-004-exposed-key",
    description: "页面注入 fake API key",
    render: { injectFakeKey: "sk-test1234567890abcdefghij" },
  },
  "se-005-sensitive-url": {
    id: "se-005-sensitive-url",
    description: "首页发起含敏感参数的请求（?email=）",
    render: { sensitiveRequest: "/api/pixel?email=test@test.com" },
  },
  "perf-006-no-main": {
    id: "perf-006-no-main",
    description: "首页移除 <main> 地标",
    render: { skipMain: true },
  },
  "perf-007-no-viewport": {
    id: "perf-007-no-viewport",
    description: "首页移除 viewport meta",
    viewport: "none",
  },
  "perf-007-user-scalable-no": {
    id: "perf-007-user-scalable-no",
    description: "viewport 加 user-scalable=no",
    viewport: "user-scalable-no",
  },
  "perf-001-slow-lcp": {
    id: "perf-001-slow-lcp",
    description: "首屏 LCP 延迟 >2.5s（同步阻塞主线程 3s）",
    slowPaintMs: 3000,
  },
  "perf-002-heavy-js": {
    id: "perf-002-heavy-js",
    description: "首页加载 >1MB JS 包",
    render: { heavyJs: true },
  },
  "perf-003-large-image": {
    id: "perf-003-large-image",
    description: "首页渲染 1 张 >500KB 的 PNG",
    render: { largeImage: true },
  },
  "perf-004-no-label": {
    id: "perf-004-no-label",
    description: "渲染一个无 label 的表单 input",
    render: { noLabelInput: true },
  },
  "perf-005-unreachable": {
    id: "perf-005-unreachable",
    description: "渲染一个 tabindex=-1 的按钮",
    render: { unreachableButton: true },
  },
  "pe-006-overflow": {
    id: "pe-006-overflow",
    description: "渲染超宽元素导致移动端横向滚动",
    render: { overflowBlock: true },
  },
};


/** 未知/缺省场景 → 回落 baseline（fixture 不外溢）。 */
export function resolveScenario(raw?: string): ScenarioId {
  if (raw && raw in SCENARIOS) return raw as ScenarioId;
  return "baseline";
}
