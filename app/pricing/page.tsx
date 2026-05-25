"use client";

import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        定价与付费方案
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        下面的订阅与点数包方案为占位设计，当前章节不接入真实支付。
        下一章将通过 Gumroad 支付自动发放点数并更新 Supabase 中的
        <code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 text-xs dark:bg-zinc-800">
          user_credits
        </code>
        、<code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 text-xs dark:bg-zinc-800">
          subscriptions
        </code>
        和
        <code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 text-xs dark:bg-zinc-800">
          one_time_purchases
        </code>
        等表。
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            包月订阅（占位）
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            9.9 美元 / 30 天，每个订阅周期发放{" "}
            <span className="font-semibold">1000 点数</span>，用于生成图片 Alt
            Text，点数仅在当前周期内有效。
          </p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            实际实现中，支付成功后将通过 Gumroad Webhook
            创建或更新订阅记录，并重置
            <code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 text-[10px] dark:bg-zinc-800">
              subscription_credits_remaining
            </code>
            与
            <code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 text-[10px] dark:bg-zinc-800">
              subscription_period_ends_at
            </code>
            。
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            一次性点数包（占位）
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            5 美元购买
            <span className="font-semibold"> 300 点数</span>，
            <span className="font-semibold">永久有效</span>
            ，可多次购买叠加。
          </p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            实际实现中，支付成功后会在
            <code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 text-[10px] dark:bg-zinc-800">
              one_time_purchases
            </code>
            中插入一条记录，并给
            <code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 text-[10px] dark:bg-zinc-800">
              user_credits.permanent_credits
            </code>
            增加 300。
          </p>
        </div>
      </div>

      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        当前版本仅作为前端与数据库结构的演示，实际支付按钮和 Gumroad
        集成将在下一章节接入。
      </p>

      <Link
        href="/"
        className="inline-flex w-fit items-center gap-1 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        返回首页
      </Link>
    </div>
  );
}

