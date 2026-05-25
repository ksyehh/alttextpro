"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { supabaseClient } from "../../lib/supabaseClient";

export function AuthForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState<"signup" | "signin" | null>(
    null
  );
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  const emailConfirmed = searchParams.get("email_confirmed");

  const handleSignUp = async () => {
    if (!email || !password) {
      setError("请输入邮箱和密码");
      return;
    }

    setIsSubmitting("signup");
    setError("");
    setMessage("");

    const { error: signUpError } = await supabaseClient.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      setError(signUpError.message || "注册失败，请稍后重试");
    } else {
      setMessage(
        "注册成功，已向你的邮箱发送确认邮件，请在有效期内完成验证，然后再回来登录。"
      );
    }

    setIsSubmitting(null);
  };

  const handleSignIn = async () => {
    if (!email || !password) {
      setError("请输入邮箱和密码");
      return;
    }

    setIsSubmitting("signin");
    setError("");
    setMessage("");

    const { data, error: signInError } =
      await supabaseClient.auth.signInWithPassword({
        email,
        password,
      });

    if (signInError) {
      const msg = signInError.message || "";
      if (msg.toLowerCase().includes("email not confirmed")) {
        setError("你的邮箱尚未完成验证，请先在邮箱中点击确认链接后再登录。");
      } else if (
        msg.toLowerCase().includes("invalid login credentials") ||
        msg.toLowerCase().includes("invalid email or password")
      ) {
        setError("账号不存在或密码错误，请检查后重试。");
      } else {
        setError("登录失败，请稍后重试。");
      }
    } else if (data?.user) {
      setMessage(`登录成功，当前登录：${data.user.email ?? ""}`);
      const redirect = searchParams.get("redirect");
      const safeRedirect =
        redirect?.startsWith("/") && !redirect.startsWith("//")
          ? redirect
          : "/";
      router.push(safeRedirect);
    }

    setIsSubmitting(null);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100/80 px-4 font-sans text-zinc-950 dark:from-blue-950/40 dark:via-black dark:to-blue-900/30 dark:text-zinc-50">
      <div className="w-full max-w-md space-y-6 rounded-xl bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:bg-zinc-900/70">
        <h1 className="text-center text-2xl font-semibold tracking-tight">
          登录 / 注册
        </h1>

        {emailConfirmed === "true" && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-950/60 dark:text-green-300">
            邮箱验证成功，你的账号已激活，请使用该邮箱和密码登录。
          </div>
        )}

        {message && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-950/60 dark:text-green-300">
            {message}
          </div>
        )}

        {error && (
          <div
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
            role="alert"
          >
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              邮箱
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-blue-500/0 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              密码
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-blue-500/0 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              placeholder="至少 6 位密码"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleSignUp}
            disabled={isSubmitting !== null}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${
              isSubmitting === "signup"
                ? "cursor-not-allowed bg-zinc-400 opacity-70 dark:bg-zinc-600"
                : "bg-blue-600 hover:bg-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500"
            }`}
          >
            {isSubmitting === "signup" ? "注册中…" : "注册"}
          </button>

          <button
            type="button"
            onClick={handleSignIn}
            disabled={isSubmitting !== null}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium text-blue-700 transition-colors dark:text-blue-300 ${
              isSubmitting === "signin"
                ? "cursor-not-allowed border border-zinc-300 bg-zinc-200/70 dark:border-zinc-600 dark:bg-zinc-800/70"
                : "border border-blue-200 bg-blue-50 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:hover:bg-blue-950/70"
            }`}
          >
            {isSubmitting === "signin" ? "登录中…" : "登录"}
          </button>
        </div>

        <button
          type="button"
          className="w-full text-center text-sm text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
          onClick={() => router.push("/")}
        >
          返回首页
        </button>
      </div>
    </div>
  );
}
