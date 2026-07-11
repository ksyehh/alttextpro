"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { ImagePlus } from "lucide-react";
import { useAuth } from "@/app/AuthContext";

const GUEST_TRIAL_KEY = "alttextpro_guest_trial_used";

export function ImageUpload() {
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
      setErrorMessage("Free trial used. Sign up for 10 free credits to continue.");
      setErrorAction({ href: "/auth", label: "Sign Up / Login" });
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
          setErrorMessage("Free credits used. Upgrade subscription or purchase credits.");
          setErrorAction({ href: "/pricing", label: "View Pricing" });
          errorSet = true;
          return;
        }
        setErrorMessage(data.error || "Generation failed, please retry");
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
        setErrorMessage("Generation failed, please retry");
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
    <div className="space-y-8">
      <div
        className="flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 p-10 transition-colors hover:border-blue-400 hover:from-blue-100 hover:to-blue-200 dark:border-blue-700/50 dark:from-blue-950/40 dark:to-blue-900/30 dark:hover:border-blue-600/50 dark:hover:from-blue-950/50 dark:hover:to-blue-900/40"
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
          aria-label="Select image"
        />
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Preview"
            className="max-h-48 max-w-full rounded-lg object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-4">
            <ImagePlus className="h-10 w-10 text-blue-600 dark:text-blue-400" />
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
              Click or drag image here to upload
            </p>
          </div>
        )}
        <p className="mt-2 text-center text-xs text-zinc-400 dark:text-zinc-500">
          Supports JPG, PNG, WebP, GIF. Max 5MB per image
        </p>
      </div>

      <div className="space-y-1">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={!imageFile || isLoading}
          className={`w-full rounded-lg px-6 py-2.5 font-medium transition-colors ${
            imageFile && !isLoading
              ? "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
              : "cursor-not-allowed bg-blue-200 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
          }`}
          aria-label="Generate Alt Text"
        >
          {isLoading ? "Generating…" : "Generate Alt Text"}
        </button>

        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          No sign-up needed. Try it now.
        </p>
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
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between gap-3">
            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Alt Text
            </label>
            <button
              type="button"
              onClick={handleCopy}
              className="shrink-0 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              aria-label="Copy Alt Text"
            >
              {copyStatus === "copied" ? "Copied!" : "Copy"}
            </button>
          </div>
          <textarea
            readOnly
            value={altText}
            className="w-full rounded-lg border border-zinc-200 bg-white p-3 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            rows={4}
          />
        </div>
      )}
    </div>
  );
}