"use client";

import { useEffect } from "react";
import { useScenario } from "./test-scenarios/use-scenario";

/**
 * 按场景控制 <meta name="viewport">。
 * 受制于 Next 的 viewport 是静态 export（读不到 searchParams），
 * 只能在 hydration 后于浏览器 DOM 中增删/改写 meta。
 * 依赖产品端 PERF-007 从渲染后 DOM 读取 viewport。
 */
export function ViewportController() {
  const s = useScenario();
  const vp = s.viewport ?? "default";

  useEffect(() => {
    if (vp === "default") return; // 保持 Next 默认
    let meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    if (vp === "none") {
      if (meta && meta.parentNode) meta.parentNode.removeChild(meta);
      return;
    }
    // user-scalable-no
    const content = "width=device-width, initial-scale=1, user-scalable=no";
    if (meta) {
      meta.content = content;
    } else {
      meta = document.createElement("meta");
      meta.name = "viewport";
      meta.content = content;
      document.head.appendChild(meta);
    }
  }, [vp]);

  return null;
}
