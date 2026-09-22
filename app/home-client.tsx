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
 * 本批次：baseline 与各场景的 DOM 通过 `config.render` 分支渲染
 * （去 H1 / 多 H1 / 无 alt 图片 / 无 CTA / 注入 staging 引用 / 注入 fake key /
 *  敏感参数请求）。
 */
export default function HomeClient({
  scenario,
}: {
  scenario: ScenarioConfig;
}) {
  const r = scenario.render ?? {};

  const extraH1s = Array.from(
    { length: r.extraH1Count ?? 0 },
    (_, i) => i,
  );
  const noAltImgs = Array.from(
    { length: r.addImagesWithoutAlt ?? 0 },
    (_, i) => i,
  );

  return (
    <div className="min-h-screen">
      <Hero hideH1={r.skipH1 === true} />

      {extraH1s.map((i) => (
        <h1 key={`extra-h1-${i}`} className="text-2xl font-semibold">
          Feature {i + 1}
        </h1>
      ))}

      {noAltImgs.map((i) => (
        <img key={`noalt-${i}`} src={i % 2 === 0 ? "/globe.svg" : "/window.svg"} />
      ))}

      <TrustBadges />
      <CoreFeatures />
      <UserSegments />
      <UserTestimonials />
      <CTA hideCta={r.skipCta === true} />

      {r.injectStagingText ? (
        <a href={r.injectStagingText} className="hidden" aria-hidden="true">
          {r.injectStagingText}
        </a>
      ) : null}

      {r.injectFakeKey ? (
        <div className="hidden" aria-hidden="true">
          {r.injectFakeKey}
        </div>
      ) : null}

      {r.sensitiveRequest ? (
        <img src={r.sensitiveRequest} alt="analytics pixel" />
      ) : null}

      {r.heavyJs ? <script src="/big.js" /> : null}

      {r.largeImage ? (
        <img src="/big.png" width="800" height="500" alt="Homepage hero showing a desert landscape with the AltTextPro AI caption overlay in the top-right corner." />
      ) : null}

      {r.noLabelInput ? <input type="text" /> : null}

      {r.unreachableButton ? (
        <button type="button" tabIndex={-1}>
          Unreachable action
        </button>
      ) : null}

      {r.overflowBlock ? (
        <div style={{ width: 2000, height: 100 }} aria-hidden="true" />
      ) : null}
    </div>
  );
}
