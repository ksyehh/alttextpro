/**
 * L3 场景站 —— 场景类型定义。
 *
 * 通过 `?scenario=xxx` 让"同一份代码"呈现不同坏味道，从而触发产品的不同 Check。
 * 约定：无论哪个场景，与它无关的字段必须保持健康（fixture 干净纪律）。
 */

export type ScenarioId =
  | "baseline"
  | "seo-001-no-title"
  | "seo-001-no-desc"
  | "seo-002-no-canonical"
  | "seo-005-no-h1"
  | "seo-005-multi-h1"
  | "seo-008-no-alt"
  | "seo-009-no-jsonld"
  | "ss-001-no-og"
  | "tl-001-no-privacy"
  | "co-003-no-pricing"
  | "co-002-no-cta"
  | "seo-007-broken-nav"
  | "seo-009-invalid-jsonld"
  | "pa-008-staging-leak"
  | "se-004-exposed-key"
  | "se-005-sensitive-url"
  | "perf-006-no-main"
  | "perf-007-no-viewport"
  | "perf-007-user-scalable-no"
  | "perf-001-slow-lcp"
  | "perf-002-heavy-js"
  | "perf-003-large-image"
  | "perf-004-no-label"
  | "perf-005-unreachable"
  | "pe-006-overflow";

export interface ScenarioConfig {
  id: ScenarioId;
  description: string;
  /** metadata 控制（server 层 generateMetadata 使用） */
  metadata?: {
    /** null = 不输出 <title> */
    title?: string | null;
    /** true = 删除 meta description */
    skipDescription?: boolean;
    /** true = 删除 canonical */
    skipCanonical?: boolean;
    /** true = 删除整个 openGraph（含 og:title / og:desc / og:image） */
    skipOg?: boolean;
  };
  /** 首页渲染控制（DOM 层，home-client 使用） */
  render?: {
    /** true = Hero 不渲染 H1 */
    skipH1?: boolean;
    /** Hero 之外额外渲染的 H1 数量 */
    extraH1Count?: number;
    /** 额外渲染的无 alt 图片数量 */
    addImagesWithoutAlt?: number;
    /** true = Footer 不渲染 /privacy 链接（TL-001） */
    skipPrivacyLink?: boolean;
    /** true = HeaderBar 不渲染 /pricing 链接（CO-003） */
    skipPricingLink?: boolean;
    /** true = 不渲染 CTA 主按钮（CO-002） */
    skipCta?: boolean;
    /** 若设置，Footer 的 About 链接 href 替换为该值，制造 404（SEO-007） */
    brokenNavHref?: string;
    /** 注入 staging 引用文本（PA-008），如 https://staging.alttextpro.com */
    injectStagingText?: string;
    /** 注入 fake key（SE-004），含 sk- + 20 字符 */
    injectFakeKey?: string;
    /** 若设置，首页渲染一个携带敏感参数的请求 URL（SE-005），如 /api/pixel?email=... */
    sensitiveRequest?: string;
    /** true = 首页移除 <main> 地标（PERF-006），渲染为 <div> */
    skipMain?: boolean;
    /** true = 加载大 JS 包（PERF-002） */
    heavyJs?: boolean;
    /** true = 渲染一张 >500KB 大图（PERF-003） */
    largeImage?: boolean;
    /** true = 渲染一个无 label 的 input（PERF-004） */
    noLabelInput?: boolean;
    /** true = 渲染一个 tabindex=-1 的按钮（PERF-005） */
    unreachableButton?: boolean;
    /** true = 渲染超宽元素导致移动端横向滚动（PE-006） */
    overflowBlock?: boolean;
  };
  /** true = 不注入 JSON-LD（page.tsx 使用） */
  skipJsonLd?: boolean;
  /** JSON-LD 输出形式：合法 / 非法（seo-009-invalid-jsonld） */
  jsonLd?: "valid" | "invalid";
  /** viewport 输出：默认 / 无 / user-scalable=no（PERF-007） */
  viewport?: "default" | "none" | "user-scalable-no";
  /** 首屏渲染前同步阻塞主线程的毫秒数（PERF-001，page.tsx 使用） */
  slowPaintMs?: number;
}
