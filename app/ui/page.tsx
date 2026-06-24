"use client";

import { useState } from "react";
import {
  cardClasses,
  colorTokens,
  componentSpecs,
  designPrinciples,
  layoutContainers,
  spacingTokens,
  typographyScale,
} from "../../lib/uiDesignSpec";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="space-y-4">
      <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      {children}
    </section>
  );
}

function SpecCard({ children }: { children: React.ReactNode }) {
  return <div className={cardClasses}>{children}</div>;
}

function ClassTag({ children }: { children: string }) {
  return (
    <code className="mt-1 block break-all rounded border border-zinc-200 bg-zinc-100/50 px-2 py-1 text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-400">
      {children}
    </code>
  );
}

export default function DesignSystemPreviewPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loadingDemo, setLoadingDemo] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied">("idle");

  const handleLoadingDemo = () => {
    setLoadingDemo(true);
    setTimeout(() => setLoadingDemo(false), 2000);
  };

  const handleCopyDemo = () => {
    setCopyStatus("copied");
    setTimeout(() => setCopyStatus("idle"), 2000);
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Design System Preview
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          基于 UI.md 的可视化设计规范预览。技术栈：Tailwind CSS 4 + Geist Sans。
        </p>
        <nav className="flex flex-wrap gap-2">
          {[
            ["principles", "设计原则"],
            ["colors", "颜色系统"],
            ["typography", "字体系统"],
            ["layout", "布局规范"],
            ["components", "核心组件"],
            ["interactions", "交互规范"],
            ["templates", "页面模板"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <Section id="principles" title="1. Design Principles（设计原则）">
        <div className="grid gap-4 md:grid-cols-2">
          {designPrinciples.map((p) => (
            <SpecCard key={p.title}>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {p.title}
              </h3>
              <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-300">
                {p.items.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </SpecCard>
          ))}
        </div>
      </Section>

      <Section id="colors" title="2. Color System（颜色系统）">
        <div className="space-y-4">
          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Primary Color
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {colorTokens.primary.map((c) => (
                <div key={c.label} className="space-y-1">
                  <div
                    className={`h-10 rounded-lg border border-zinc-200 ${c.classes.includes("border") ? `border ${c.classes}` : c.classes}`}
                  />
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {c.label}
                  </p>
                  <ClassTag>{c.classes}</ClassTag>
                </div>
              ))}
            </div>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Background Color
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {colorTokens.background.map((c) => (
                <div key={c.label} className="space-y-1">
                  <div
                    className={`h-10 rounded-lg border border-zinc-200 ${c.preview}`}
                  />
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {c.label}
                  </p>
                  <ClassTag>{c.classes}</ClassTag>
                </div>
              ))}
            </div>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Text Color
            </h3>
            <div className="mt-3 space-y-2">
              {colorTokens.text.map((c) => (
                <div key={c.label}>
                  <p className={`text-sm ${c.classes}`}>{c.sample}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {c.label}
                  </p>
                  <ClassTag>{c.classes}</ClassTag>
                </div>
              ))}
            </div>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              状态色
            </h3>
            <div className="mt-3 space-y-3">
              {colorTokens.status.map((s) => (
                <div
                  key={s.label}
                  className={`rounded-lg border p-3 text-sm ${s.border} ${s.bg} ${s.text}`}
                >
                  {s.label} 状态示例
                  <ClassTag>{`${s.border} + ${s.bg} + ${s.text}`}</ClassTag>
                </div>
              ))}
            </div>
          </SpecCard>
        </div>
      </Section>

      <Section id="typography" title="3. Typography（字体系统）">
        <SpecCard>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            字体：Geist Sans（font-sans，layout 注入）· antialiased
          </p>
          <div className="mt-4 space-y-4">
            {typographyScale.map((t) => (
              <div
                key={t.name}
                className="border-b border-zinc-200 pb-4 last:border-0 dark:border-zinc-700"
              >
                <p className={t.classes}>{t.sample}</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {t.name} · {t.usage}
                </p>
                <ClassTag>{t.classes}</ClassTag>
              </div>
            ))}
          </div>
        </SpecCard>
      </Section>

      <Section id="layout" title="4. Layout System（布局规范）">
        <SpecCard>
          <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            页面容器
          </h3>
          <div className="mt-3 space-y-3">
            {layoutContainers.map((l) => (
              <div
                key={l.name}
                className="rounded-lg border border-zinc-200 bg-zinc-100/50 p-3 dark:border-zinc-700 dark:bg-zinc-900/50"
              >
                <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                  {l.name}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {l.scene}
                </p>
                <ClassTag>{l.classes}</ClassTag>
              </div>
            ))}
          </div>
        </SpecCard>

        <SpecCard>
          <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            间距体系（8px）
          </h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                  <th className="pb-2 pr-4 font-medium">Token</th>
                  <th className="pb-2 pr-4 font-medium">Tailwind</th>
                  <th className="pb-2 font-medium">用途</th>
                </tr>
              </thead>
              <tbody className="text-zinc-600 dark:text-zinc-300">
                {spacingTokens.map((s) => (
                  <tr
                    key={s.token}
                    className="border-b border-zinc-100 dark:border-zinc-800"
                  >
                    <td className="py-2 pr-4 font-semibold text-zinc-700 dark:text-zinc-200">
                      {s.token}
                    </td>
                    <td className="py-2 pr-4 font-mono text-xs">{s.classes}</td>
                    <td className="py-2 text-xs">{s.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-end gap-1">
            {[
              { cls: "w-1 h-1", label: "4" },
              { cls: "w-2 h-2", label: "8" },
              { cls: "w-3 h-3", label: "12" },
              { cls: "w-4 h-4", label: "16" },
              { cls: "w-6 h-6", label: "24" },
              { cls: "w-10 h-10", label: "40" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center gap-1">
                <div className={`${b.cls} rounded bg-blue-600`} />
                <span className="text-xs text-zinc-500">{b.label}px</span>
              </div>
            ))}
          </div>
        </SpecCard>

        <SpecCard>
          <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Card 布局规范
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            结构：H2 标题 → mt-1/mt-2 正文 → mt-4 操作按钮
          </p>
          <ClassTag>{cardClasses}</ClassTag>
        </SpecCard>
      </Section>

      <Section id="components" title="5. Components（核心组件）">
        <div className="space-y-4">
          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Button
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className={componentSpecs.buttonPrimary}>
                Primary
              </button>
              <button
                type="button"
                className={componentSpecs.buttonSecondaryAccent}
              >
                Secondary（浅底强调）
              </button>
              <button
                type="button"
                className={componentSpecs.buttonSecondaryNeutral}
              >
                Secondary（白底中性）
              </button>
              <button
                type="button"
                disabled
                className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${componentSpecs.buttonDisabled}`}
              >
                Disabled
              </button>
            </div>
            <div className="mt-3 space-y-1">
              <ClassTag>{componentSpecs.buttonPrimary}</ClassTag>
              <ClassTag>{componentSpecs.buttonSecondaryAccent}</ClassTag>
            </div>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Input
            </h3>
            <div className="mt-3 space-y-3">
              <div>
                <label
                  htmlFor="ds-email"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  邮箱
                </label>
                <input
                  id="ds-email"
                  type="email"
                  placeholder="you@example.com"
                  className={`mt-2 ${componentSpecs.input}`}
                />
              </div>
              <div>
                <label
                  htmlFor="ds-result"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  只读结果
                </label>
                <textarea
                  id="ds-result"
                  readOnly
                  rows={3}
                  value="A golden retriever playing fetch in a sunny park."
                  className={`mt-2 p-3 ${componentSpecs.input}`}
                />
              </div>
            </div>
            <ClassTag>{componentSpecs.input}</ClassTag>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Badge
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className={componentSpecs.badgeNeutral}>未订阅</span>
              <span className={componentSpecs.badgeSuccess}>已订阅</span>
              <span className={componentSpecs.badgeWarning}>点数不足</span>
            </div>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Alert
            </h3>
            <div className="mt-3 space-y-3">
              <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-950/60 dark:text-green-300">
                注册成功，请查收验证邮件。
              </div>
              <div
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
                role="alert"
              >
                免费点数已用完。升级订阅或购买点数包后可继续使用。
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                支付处理中，请稍候…
              </div>
            </div>
          </SpecCard>
        </div>
      </Section>

      <Section id="interactions" title="6. Interaction Rules（交互规范）">
        <div className="space-y-4">
          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Loading 状态
            </h3>
            <div className="mt-3 space-y-3">
              <button
                type="button"
                onClick={handleLoadingDemo}
                disabled={loadingDemo}
                className={`${componentSpecs.buttonPrimary} ${loadingDemo ? componentSpecs.buttonDisabled : ""}`}
              >
                {loadingDemo ? "生成中…" : "点击模拟 Loading"}
              </button>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                正在加载登录状态…
              </p>
            </div>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Empty 状态
            </h3>
            <div className="mt-3 space-y-3 text-center">
              <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                请先登录
              </h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                登录后可查看账户点数与订阅状态。
              </p>
              <button
                type="button"
                className={`${componentSpecs.buttonSecondaryAccent} mx-auto`}
              >
                去登录 / 注册
              </button>
            </div>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              轻量成功（复制）
            </h3>
            <button
              type="button"
              onClick={handleCopyDemo}
              className={componentSpecs.buttonSecondaryNeutral}
            >
              {copyStatus === "copied" ? "已复制" : "复制"}
            </button>
          </SpecCard>

          <SpecCard>
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Modal 弹窗
            </h3>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={componentSpecs.buttonPrimary}
            >
              打开弹窗示例
            </button>
          </SpecCard>
        </div>
      </Section>

      <Section id="templates" title="附录：页面模板速查（真实模块预览）">
        <div className="space-y-6">
          <SpecCard>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              工具页 · max-w-lg
            </p>
            <div className="mx-auto mt-3 w-full max-w-lg space-y-4">
              <h4 className="text-center text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                Alt Text Pro
              </h4>
              <div className="flex min-h-[120px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-100/50 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-900/50 dark:hover:border-zinc-500">
                <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
                  点击或拖拽图片到此处上传
                </p>
                <p className="mt-2 text-center text-xs text-zinc-400 dark:text-zinc-500">
                  支持 JPG、PNG、WebP 等格式
                </p>
              </div>
              <button type="button" className={`w-full ${componentSpecs.buttonPrimary}`}>
                生成 Alt Text
              </button>
            </div>
          </SpecCard>

          <SpecCard>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              内容页 · max-w-2xl · 定价卡片网格
            </p>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div className={cardClasses}>
                <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                  包月订阅
                </h4>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  9.9 美元 / 30 天，发放{" "}
                  <span className="font-semibold text-zinc-700 dark:text-zinc-200">
                    1000 点数
                  </span>
                </p>
                <button
                  type="button"
                  className={`mt-4 w-full ${componentSpecs.buttonPrimary}`}
                >
                  订阅
                </button>
              </div>
              <div className={cardClasses}>
                <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                  一次性点数包
                </h4>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  5 美元购买{" "}
                  <span className="font-semibold text-zinc-700 dark:text-zinc-200">
                    300 点数
                  </span>
                  ，永久有效
                </p>
                <button
                  type="button"
                  className={`mt-4 w-full ${componentSpecs.buttonPrimary}`}
                >
                  购买
                </button>
              </div>
            </div>
          </SpecCard>

          <SpecCard>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              表单页 · max-w-md · 认证卡片
            </p>
            <div className="mx-auto mt-3 w-full max-w-md space-y-4 rounded-xl bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:bg-zinc-900/70">
              <h4 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                登录 / 注册
              </h4>
              <div>
                <label
                  htmlFor="ds-auth-email"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  邮箱
                </label>
                <input
                  id="ds-auth-email"
                  type="email"
                  placeholder="you@example.com"
                  className={`mt-2 ${componentSpecs.input}`}
                />
              </div>
              <button type="button" className={`w-full ${componentSpecs.buttonPrimary}`}>
                注册
              </button>
            </div>
          </SpecCard>
        </div>
      </Section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ds-modal-title"
        >
          <div className="max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
            <h3
              id="ds-modal-title"
              className="text-base font-semibold text-zinc-900 dark:text-zinc-50"
            >
              确认支付
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
              正在确认支付结果…
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className={componentSpecs.buttonSecondaryNeutral}
              >
                关闭
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className={componentSpecs.buttonPrimary}
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
