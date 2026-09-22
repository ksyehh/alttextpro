"use client";

import Link from "next/link";
import { useScenario } from "./test-scenarios/use-scenario";

export function Footer() {
  const s = useScenario();
  const r = s.render ?? {};

  return (
    <footer className="border-t border-zinc-200 bg-white/50 py-8 dark:border-zinc-800 dark:bg-zinc-950/50">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <Link
              href="/"
              className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              AltTextPro.com
            </Link>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Generate SEO-friendly alt text for your images with AI.
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Contact Us: support@alttextpro.com
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              href={r.brokenNavHref ?? "/about"}
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors duration-200 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              About Us
            </Link>
            {!r.skipPrivacyLink && (
              <Link
                href="/privacy"
                className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors duration-200 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Privacy Policy
              </Link>
            )}
            <Link
              href="/terms"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors duration-200 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Terms of Service
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
            © 2026 AltTextPro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
