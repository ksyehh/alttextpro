"use client";

import { useEffect, useState } from "react";
import { SCENARIOS, resolveScenario } from "./scenarios";
import type { ScenarioConfig } from "./index";

/**
 * 读取当前 URL 的 `?scenario=` 并定位 ScenarioConfig。
 *
 * Footer / HeaderBar 由 layout 渲染，拿不到 page 的 searchParams，
 * 只能通过 window.location 判断场景。为避免 hydration mismatch：
 * SSR 与首次 client 渲染都回落 baseline，hydrate 后再 setScenario 应用真实场景。
 */
export function useScenario(): ScenarioConfig {
  const [scenario, setScenario] = useState<ScenarioConfig>(SCENARIOS["baseline"]);
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("scenario") ?? undefined;
    setScenario(SCENARIOS[resolveScenario(raw)]);
  }, []);
  return scenario;
}
