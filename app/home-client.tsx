"use client";

import { Hero } from "@/components/landing/Hero";
import { TrustBadges } from "@/components/landing/TrustBadges";
import { CoreFeatures } from "@/components/landing/CoreFeatures";
import { UserSegments } from "@/components/landing/UserSegments";
import { UserTestimonials } from "@/components/landing/UserTestimonials";
import { CTA } from "@/components/landing/CTA";
import type { ScenarioConfig } from "./test-scenarios";

/**
 * 首页 client 组件。
 *
 * 从 server 的 page.tsx 接收 `scenario` prop，按场景调整 DOM 渲染。
 * 本批次：baseline 与 seo-001-no-title 的 DOM 完全一致（title 由 server 层
 * generateMetadata 控制，HomeClient 无需为它做渲染调整）。未来场景（如多 H1、
 * 缺 alt）在此基于 `config.render` 分支渲染。
 */
export default function HomeClient({
  scenario,
}: {
  scenario: ScenarioConfig;
}) {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBadges />
      <CoreFeatures />
      <UserSegments />
      <UserTestimonials />
      <CTA />
      -
    </div>
  );
}
