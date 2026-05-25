"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../AuthContext";

const POLL_INTERVAL_MS = 2000;

export function PricingSubscribe() {
  const router = useRouter();
  const { user, session, isLoading: authLoading } = useAuth();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loadingSubStatus, setLoadingSubStatus] = useState(true);
  const [isStarting, setIsStarting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  const fetchSubscriptionStatus = useCallback(async () => {
    if (!session?.access_token) {
      setIsSubscribed(false);
      setLoadingSubStatus(false);
      return;
    }

    setLoadingSubStatus(true);
    try {
      const res = await fetch("/api/subscriptions/me", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (res.ok) {
        const data = (await res.json()) as { isSubscribed: boolean };
        setIsSubscribed(data.isSubscribed);
      }
    } catch {
      /* ignore */
    } finally {
      setLoadingSubStatus(false);
    }
  }, [session?.access_token]);

  useEffect(() => {
    void fetchSubscriptionStatus();
    return () => stopPolling();
  }, [fetchSubscriptionStatus, stopPolling]);

  const startPolling = useCallback(
    (checkoutId: string, token: string) => {
      stopPolling();

      const poll = async () => {
        try {
          const res = await fetch(
            `/api/subscriptions/status?checkoutId=${encodeURIComponent(checkoutId)}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          const data = (await res.json()) as {
            status: string;
            message?: string;
          };

          if (data.status === "active") {
            stopPolling();
            setShowModal(false);
            router.push("/dashboard");
            return;
          }

          if (data.status === "expired") {
            stopPolling();
            setModalMessage(
              data.message ??
                "支付确认超时。若已完成付款，请刷新页面或稍后在 Dashboard 查看。"
            );
          }
        } catch {
          /* keep polling */
        }
      };

      void poll();
      pollRef.current = setInterval(() => void poll(), POLL_INTERVAL_MS);
    },
    [router, stopPolling]
  );

  const handleSubscribe = async () => {
    setError(null);

    if (!user || !session?.access_token) {
      router.push("/auth");
      return;
    }

    if (isSubscribed) return;

    setIsStarting(true);
    try {
      const res = await fetch("/api/subscriptions/start", {
        method: "POST",
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      const data = (await res.json()) as {
        checkoutId?: string;
        gumroadUrl?: string;
        alreadySubscribed?: boolean;
        error?: string;
      };

      if (!res.ok) {
        setError(data.error ?? "无法开始订阅，请稍后重试。");
        return;
      }

      if (data.alreadySubscribed) {
        setIsSubscribed(true);
        return;
      }

      if (!data.checkoutId || !data.gumroadUrl) {
        setError("服务器响应异常，请稍后重试。");
        return;
      }

      window.open(data.gumroadUrl, "_blank", "noopener,noreferrer");
      setModalMessage(
        "已在新标签页打开 Gumroad 支付页。请完成支付，本页将自动跳转到 Dashboard。"
      );
      setShowModal(true);
      startPolling(data.checkoutId, session.access_token);
    } catch {
      setError("网络错误，请稍后重试。");
    } finally {
      setIsStarting(false);
    }
  };

  const subscribeDisabled =
    authLoading || loadingSubStatus || isSubscribed || isStarting;

  let subscribeLabel = "订阅包月方案";
  if (authLoading || loadingSubStatus) {
    subscribeLabel = "加载中…";
  } else if (isSubscribed) {
    subscribeLabel = "已订阅";
  } else if (isStarting) {
    subscribeLabel = "正在打开支付…";
  }

  return (
    <>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          包月订阅
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
          9.9 美元 / 30 天，每个订阅周期发放{" "}
          <span className="font-semibold">1000 点数</span>，用于生成图片 Alt
          Text，点数仅在当前周期内有效。
        </p>
        <button
          type="button"
          onClick={() => void handleSubscribe()}
          disabled={subscribeDisabled}
          className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70"
        >
          {subscribeLabel}
        </button>
        {!user && !authLoading && (
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            请先{" "}
            <Link href="/auth" className="text-blue-600 underline">
              登录
            </Link>{" "}
            后再订阅。
          </p>
        )}
        {error && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-modal-title"
        >
          <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
            <h3
              id="payment-modal-title"
              className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
            >
              等待支付完成
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
              {modalMessage}
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  stopPolling();
                  setShowModal(false);
                }}
                className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
