"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "../AuthContext";
import { useUserCredits } from "@/components/dashboard/useUserCredits";
import { Welcome } from "@/components/dashboard/Welcome";
import { StatsCards } from "@/components/dashboard/StatsCards";

import { AccountInformation } from "@/components/dashboard/AccountInformation";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const { credits, isLoading: isLoadingCredits, error, isPro } = useUserCredits(user);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4 py-10">
        <div className="flex items-center justify-center h-64">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4 py-10">
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            Dashboard
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Please log in to view your account and subscription information.
          </p>
          <Link href="/auth" passHref>
            <Button className="rounded-md px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white">
              Log In / Sign Up
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4 py-8 sm:py-12">
        <div className="space-y-8">
          <Welcome />

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300">
              {error}
            </div>
          )}

          <StatsCards credits={credits} isLoading={isLoadingCredits} isPro={isPro} />

          <AccountInformation user={user} />
        </div>
      </div>
    </div>
  );
}