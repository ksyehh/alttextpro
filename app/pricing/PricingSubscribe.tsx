"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../AuthContext";
import { supabaseClient } from "../../lib/supabaseClient";
import {
  POLL_INTERVAL_MS,
  POLL_TIMEOUT_MS,
} from "../../lib/subscriptionConfig";

type MeResponse = {
  subscribed: boolean;
  status: string | null;
  periodEnd: string | null;
};

type StartResponse = {
  checkoutId: string;
  subscriptionId: string;
  checkoutUrl: string;
};

type StatusResponse = {
  status: "pending" | "paid" | "expired" | "failed";
  checkoutId: string;
};

async function getAccessToken(): Promise<string | null> {
  const { data } = await supabaseClient.auth.getSession();
  return data.session?.access_token ?? null;
}

export function PricingSubscribe() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const [subscribed, setSubscribed] = useState(false);
  const [meLoading, setMeLoading] = useState(true);
  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [pollMessage, setPollMessage] = useState<string | null>(null);

  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pollStartedAt = useRef<number | null>(null);

  const clearPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
    pollStartedAt.current = null;
  }, []);

  const fetchMe = useCallback(async () => {
    const token = await getAccessToken();
    if (!token) {
      setSubscribed(false);
      setMeLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/subscriptions/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        setSubscribed(false);
        return;
      }
      const data = (await res.json()) as MeResponse;
      setSubscribed(data.subscribed);
    } catch {
      setSubscribed(false);
    } finally {
      setMeLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      setMeLoading(false);
      setSubscribed(false);
      return;
    }
    void fetchMe();
  }, [user, fetchMe]);

  useEffect(() => {
    return () => clearPolling();
  }, [clearPolling]);

  const startPolling = useCallback(
    (checkoutId: string, subscriptionId: string) => {
      clearPolling();
      pollStartedAt.current = Date.now();
      setPollMessage("正在确认支付结果…");

      pollRef.current = setInterval(async () => {
        const started = pollStartedAt.current;
        if (!started) return;

        if (Date.now() - started > POLL_TIMEOUT_MS) {
          clearPolling();
          setPollMessage(
            "支付仍在处理中，请稍后打开 Dashboard 查看点数是否到账。"
          );
          return;
        }

        const token = await getAccessToken();
        if (!token) return;

        try {
          const res = await fetch(
            `/api/subscriptions/status?checkout_id=${encodeURIComponent(checkoutId)}&subscription_id=${encodeURIComponent(subscriptionId)}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          if (!res.ok) return;

          const data = (await res.json()) as StatusResponse;
          if (data.status === "paid") {
            clearPolling();
            setShowModal(false);
            setPollMessage(null);
            setSubscribed(true);
            router.push("/dashboard");
          } else if (data.status === "expired") {
            clearPolling();
            setPollMessage("支付等待已超时，请重试订阅或查看 Dashboard。");
          }
        } catch {
          // keep polling
        }
      }, POLL_INTERVAL_MS);
    },
    [clearPolling, router]
  );

  const handleSubscribe = async () => {
    setError(null);

    if (!user) {
      router.push("/auth?redirect=/pricing");
      return;
    }

    setIsStarting(true);

    try {
      const token = await getAccessToken();
      if (!token) {
        setError("无法获取登录凭证，请重新登录。");
        return;
      }

      const res = await fetch("/api/subscriptions/start", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });

      const body = await res.json().catch(() => ({}));

      if (res.status === 409) {
        setSubscribed(true);
        setError("你已是有效订阅用户。");
        return;
      }

      if (!res.ok) {
        setError(
          typeof body.error === "string"
            ? body.error
            : "创建支付会话失败，请稍后重试。"
        );
        return;
      }

      const data = body as StartResponse;
      setShowModal(true);
      setPollMessage(null);

      window.open(data.checkoutUrl, "_blank", "noopener,noreferrer");
      startPolling(data.checkoutId, data.subscriptionId);
    } catch {
      setError("网络错误，请稍后重试。");
    } finally {
      setIsStarting(false);
    }
  };

  const buttonLabel = subscribed ? "已订阅" : "订阅包月方案";
  const buttonDisabled =
    authLoading || meLoading || subscribed || isStarting;

  return (
    <div className="mt-4 flex flex-col gap-2">
      <button
        type="button"
        onClick={() => void handleSubscribe()}
        disabled={buttonDisabled}
        className={`inline-flex w-full items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
          buttonDisabled
            ? "cursor-not-allowed border border-zinc-200 bg-zinc-100 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-500"
            : "bg-blue-600 text-white hover:bg-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500"
        }`}
      >
        {isStarting
          ? "准备支付…"
          : meLoading
            ? "加载中…"
            : buttonLabel}
      </button>

      {error && (
        <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
      )}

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
              className="text-base font-semibold text-zinc-900 dark:text-zinc-50"
            >
              请在新标签页完成支付
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
              我们已为你打开 Gumroad 结账页。完成支付后，本页将自动跳转到
              Dashboard，无需手动刷新。
            </p>
            {pollMessage && (
              <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                {pollMessage}
              </p>
            )}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  clearPolling();
                  setShowModal(false);
                  setPollMessage(null);
                }}
                className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              >
                关闭提示
              </button>
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-500"
              >
                打开 Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
