"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Welcome() {
  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Welcome back 👋
          </h1>
          <p className="mt-2 text-base font-normal leading-relaxed text-zinc-500 dark:text-zinc-400">
            Manage your account and subscription.
            <br />
            Keep generating SEO-friendly alt text with AI.
          </p>
        </div>
        <Link href="/" passHref>
          <Button className="rounded-md px-6 py-3 text-base bg-blue-600 hover:bg-blue-700 text-white">
            Go to Homepage
          </Button>
        </Link>
      </div>
    </section>
  );
}