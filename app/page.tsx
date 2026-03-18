"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "./AuthContext";

const GUEST_TRIAL_KEY = "alttextpro_guest_trial_used";

export default function Home() {
  const { user, session } = useAuth();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [altText, setAltText] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [errorAction, setErrorAction] = useState<{
    href: string;
    label: string;
  } | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied">("idle");
  const [guestTrialUsed, setGuestTrialUsed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const used = window.localStorage.getItem(GUEST_TRIAL_KEY) === "true";
    setGuestTrialUsed(used);
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setErrorMessage("");
      setErrorAction(null);
      setAltText("");
      const file = e.target.files?.[0];
      if (file && file.type.startsWith("image/")) {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setImageFile(file);
        setPreviewUrl(URL.createObjectURL(file));
      }
    },
    [previewUrl]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setErrorMessage("");
      setErrorAction(null);
      setAltText("");
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setImageFile(file);
        setPreviewUrl(URL.createObjectURL(file));
      }
    },
    [previewUrl]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!imageFile) return;

    if (!user && guestTrialUsed) {
      setErrorMessage("免费试用次数已用完。注册后可获得 10 点免费点数继续使用。");
      setErrorAction({ href: "/auth", label: "去注册 / 登录" });
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    setErrorAction(null);

    let errorSet = false;

    try {
      const formData = new FormData();
      formData.append("image", imageFile);

      const headers: HeadersInit = {};
      if (session?.access_token) {
        headers["Authorization"] = `Bearer ${session.access_token}`;
      }

      const response = await fetch("/api/generate-alt", {
        method: "POST",
        body: formData,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 403 && data.code === "no_credits") {
          setErrorMessage("免费点数已用完。升级订阅或购买点数包后可继续使用。");
          setErrorAction({ href: "/pricing", label: "查看定价" });
          errorSet = true;
          return;
        }
        setErrorMessage(data.error || "生成失败，请重试");
        errorSet = true;
        return;
      }

      setAltText(data.altText || "");

      if (!user && typeof window !== "undefined") {
        window.localStorage.setItem(GUEST_TRIAL_KEY, "true");
        setGuestTrialUsed(true);
      }
    } catch {
      if (!errorSet) {
        setErrorMessage("生成失败，请重试");
      }
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, user, guestTrialUsed, session]);

  const handleCopy = useCallback(async () => {
    if (!altText) return;

    try {
      await navigator.clipboard.writeText(altText);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("idle");
    }
  }, [altText]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100/80 px-4 font-sans text-zinc-950 dark:from-blue-950/40 dark:via-black dark:to-blue-900/30 dark:text-zinc-50">
      <div className="w-full max-w-lg space-y-6">
        <h1 className="text-center text-2xl font-semibold tracking-tight">
          Alt Text Pro —— Free AI Alt Text Generator!
        </h1>

        <div
          className="flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-100/50 p-6 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-900/50 dark:hover:border-zinc-500 dark:hover:bg-zinc-900"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => document.getElementById("file-input")?.click()}
        >
          <input
            id="file-input"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
            aria-label="选择图片"
          />
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="预览"
              className="max-h-48 max-w-full rounded-lg object-contain"
            />
          ) : (
            <p className="text-center text-zinc-500 dark:text-zinc-400">
              点击或拖拽图片到此处上传
            </p>
          )}
          <p className="mt-2 text-center text-xs text-zinc-400 dark:text-zinc-500">
            支持 JPG、PNG、WebP 等格式，建议单张 5MB 以内
          </p>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={!imageFile || isLoading}
            className={`rounded-lg px-6 py-2.5 font-medium text-white transition-colors ${
              imageFile && !isLoading
                ? "bg-blue-600 hover:bg-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500"
                : "cursor-not-allowed bg-zinc-400 opacity-60 dark:bg-zinc-600 dark:opacity-60"
            }`}
            aria-label="生成 Alt Text"
          >
            {isLoading ? "生成中…" : "生成 Alt Text"}
          </button>
        </div>

        {errorMessage && (
          <div
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
            role="alert"
          >
            <div className="space-y-3">
              <div className="text-sm">{errorMessage}</div>
              {errorAction && (
                <Link
                  href={errorAction.href}
                  className="inline-flex items-center rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50 dark:border-red-800 dark:bg-red-950/20 dark:text-red-200 dark:hover:bg-red-950/40"
                >
                  {errorAction.label}
                </Link>
              )}
            </div>
          </div>
        )}

        {altText && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Alt Text
            </label>
            <div className="flex gap-2">
              <textarea
                readOnly
                value={altText}
                className="flex-1 rounded-lg border border-zinc-200 bg-white p-3 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                rows={4}
              />
              <button
                type="button"
                onClick={handleCopy}
                className="h-fit rounded-lg border border-zinc-200 bg-white px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                aria-label="复制 Alt Text"
              >
                {copyStatus === "copied" ? "已复制" : "复制"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
