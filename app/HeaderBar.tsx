"use client";

import Link from "next/link";
import { useAuth } from "./AuthContext";

export function HeaderBar() {
  const { user, isLoading, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className="flex items-center justify-between border-b border-zinc-200 bg-white/80 px-4 py-3 text-sm text-zinc-800 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-100">
      <Link href="/" className="font-semibold tracking-tight">
        Alt Text Pro
      </Link>
      <div className="flex items-center gap-3">
        {isLoading ? (
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            正在获取登录状态…
          </span>
        ) : user ? (
          <>
            <span className="text-xs text-zinc-600 dark:text-zinc-300">
              已登录：{user.email}
            </span>
            <Link
              href="/dashboard"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Dashboard
            </Link>
            <Link
              href="/pricing"
              className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70"
            >
              定价
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              退出登录
            </button>
          </>
        ) : (
          <>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              当前未登录
            </span>
            <Link
              href="/pricing"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              定价
            </Link>
            <Link
              href="/auth"
              className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70"
            >
              登录 / 注册
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

