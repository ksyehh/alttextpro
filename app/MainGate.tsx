"use client";

import { useScenario } from "./test-scenarios/use-scenario";

/**
 * 按场景决定是否渲染 <main> 地标。
 * SSR、首次渲染都回落 baseline（渲染 <main>）；perf-006-no-main 场景
 * 在 hydration 后改为 <div>，从而"移除" <main>（rendered-DOM 可见）。
 */
export function MainGate({ children }: { children: React.ReactNode }) {
  const s = useScenario();
  const skip = s.render?.skipMain === true;
  if (skip) return <div className="flex-1">{children}</div>;
  return <main className="flex-1">{children}</main>;
}
