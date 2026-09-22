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
  | "ld-001-no-tagline";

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
    /** true = Hero 移除首段（保留 H1） */
    skipHeroTagline?: boolean;
  };
  /** true = 不注入 JSON-LD（page.tsx 使用） */
  skipJsonLd?: boolean;
}
