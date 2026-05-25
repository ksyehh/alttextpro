"use client";

import Link from "next/link";
import { PricingSubscribe } from "./PricingSubscribe";

export default function PricingPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        定价与付费方案
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        包月订阅通过 Gumroad 安全支付，支付成功后自动发放订阅点数并更新账户。
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            包月订阅
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            9.9 美元 / 30 天，每个订阅周期发放{" "}
            <span className="font-semibold">1000 点数</span>，用于生成图片 Alt
            Text，点数仅在当前周期内有效。
          </p>
          <PricingSubscribe />
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 opacity-75">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            一次性点数包
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            5 美元购买
            <span className="font-semibold"> 300 点数</span>，
            <span className="font-semibold">永久有效</span>
            ，可多次购买叠加。
          </p>
          <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
            即将上线
          </p>
          <button
            type="button"
            disabled
            className="mt-2 inline-flex w-full cursor-not-allowed items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-500"
          >
            暂未开放
          </button>
        </div>
      </div>

      <Link
        href="/"
        className="inline-flex w-fit items-center gap-1 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        返回首页
      </Link>
    </div>
  );
}
