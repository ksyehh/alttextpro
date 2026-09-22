/**
 * L3 场景站 —— 场景类型定义。
 *
 * 通过 `?scenario=xxx` 让"同一份代码"呈现不同坏味道，从而触发产品的不同 Check。
 * 约定：无论哪个场景，与它无关的字段必须保持健康（fixture 干净纪律）。
 */

export type ScenarioId =
  | "baseline"
  | "seo-001-no-title";
  // ... 后续批次在此追加

export interface ScenarioConfig {
  id: ScenarioId;
  description: string;
  /** 首页渲染控制（DOM 层，home-client 使用） */
  render?: {
    skipTitle?: boolean;
    skipMetaDesc?: boolean;
    skipCanonical?: boolean;
    skipJsonLd?: boolean;
    skipOg?: boolean;
    h1Count?: number; // 默认 1
    imagesWithoutAlt?: number; // 默认 0
    skipMain?: boolean;
    skipNav?: boolean;
    skipCta?: boolean;
  };
  /** metadata 控制（server 层 generateMetadata 使用） */
  metadata?: {
    title?: string | null; // null = 不输出 <title>
    description?: string | null;
    canonical?: string | null;
  };
}
