"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "../AuthContext";
import { supabaseClient } from "../../lib/supabaseClient";

type UserCreditsRow = {
  permanent_credits: number;
  subscription_credits_remaining: number;
  subscription_period_ends_at: string | null;
};

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const [credits, setCredits] = useState<UserCreditsRow | null>(null);
  const [isLoadingCredits, setIsLoadingCredits] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const fetchCredits = async () => {
      setIsLoadingCredits(true);
      setError(null);
      const { data, error } = await supabaseClient
        .from("user_credits")
        .select(
          "permanent_credits, subscription_credits_remaining, subscription_period_ends_at"
        )
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) {
        console.error("Failed to load user_credits:", error);
        setError("加载点数信息失败，请稍后重试。");
      } else {
        setCredits(
          data
            ? {
                permanent_credits: data.permanent_credits ?? 0,
                subscription_credits_remaining:
                  data.subscription_credits_remaining ?? 0,
                subscription_period_ends_at:
                  data.subscription_period_ends_at ?? null,
              }
            : {
                permanent_credits: 0,
                subscription_credits_remaining: 0,
                subscription_period_ends_at: null,
              }
        );
      }

      setIsLoadingCredits(false);
    };

    void fetchCredits();
  }, [user]);

  const renderSubscriptionEnd = () => {
    if (!credits?.subscription_period_ends_at) {
      return "当前无订阅";
    }
    const d = new Date(credits.subscription_period_ends_at);
    if (Number.isNaN(d.getTime())) return "当前无订阅";
    return d.toLocaleString();
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 text-sm text-zinc-600 dark:text-zinc-300">
        正在加载登录状态…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-10">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Dashboard
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          请先登录后再查看点数与订阅信息。
        </p>
        <Link
          href="/auth"
          className="inline-flex w-fit items-center rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70"
        >
          去登录 / 注册
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        我的账户
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        在这里查看你当前的点数余额和订阅状态。点数消耗顺序为：先消耗订阅周期内的点数，再消耗永久有效点数。
      </p>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            当前点数
          </h2>
          {isLoadingCredits ? (
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              正在加载点数信息…
            </p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm text-zinc-700 dark:text-zinc-200">
              <li>
                永久点数：
                <span className="font-semibold">
                  {credits?.permanent_credits ?? 0}
                </span>
              </li>
              <li>
                订阅点数：
                <span className="font-semibold">
                  {credits?.subscription_credits_remaining ?? 0}
                </span>
              </li>
              <li>
                总剩余点数：
                <span className="font-semibold">
                  {(credits?.permanent_credits ?? 0) +
                    (credits?.subscription_credits_remaining ?? 0)}
                </span>
              </li>
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            订阅信息
          </h2>
          {isLoadingCredits ? (
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              正在加载订阅信息…
            </p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm text-zinc-700 dark:text-zinc-200">
              <li>
                订阅到期时间：
                <span className="font-semibold">{renderSubscriptionEnd()}</span>
              </li>
              <li className="text-xs text-zinc-500 dark:text-zinc-400">
                包月订阅与一次性点数包的发放，将在接入 Gumroad 支付后通过
                Webhook 自动更新此处数据。
              </li>
            </ul>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          href="/pricing"
          className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70"
        >
          查看定价 / 升级方案
        </Link>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          返回首页生成 Alt Text
        </Link>
      </div>
    </div>
  );
}

