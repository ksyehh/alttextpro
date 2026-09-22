"use client";

import { CheckCircle } from "lucide-react";
import { ImageUpload } from "./ImageUpload";

export function Hero({
  hideH1 = false,
  hideTagline = false,
}: {
  hideH1?: boolean;
  hideTagline?: boolean;
}) {
  return (
    <section className="bg-zinc-50 py-12 sm:py-20 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
          <div className="flex flex-col space-y-6">
            <div className="space-y-4">
              {!hideH1 && (
                <h1 className="text-5xl font-bold tracking-tight">
                  Alt Text Pro
                </h1>
              )}
              {!hideTagline && (
                <p className="text-base font-normal leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Generate professional alt text for your images in seconds
                  with our AI-powered tool.
                </p>
              )}
            </div>

            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-blue-600" />
                <span className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                  Try for free, no account required
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-blue-600" />
                <span className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                  Powered by ChatGPT, results are accurate
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-blue-600" />
                <span className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                  Supports JPG / PNG / WebP / GIF
                </span>
              </li>
            </ul>
          </div>

          <div className="flex items-start">
            <div className="w-full">
              <div id="upload">
                <ImageUpload />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
