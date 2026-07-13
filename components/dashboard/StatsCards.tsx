"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, Wallet, Crown, Calendar } from "lucide-react";
import type { UserCreditsRow } from "./useUserCredits";

interface StatsCardsProps {
  credits: UserCreditsRow | null;
  isLoading: boolean;
  isPro: boolean;
}

export function StatsCards({ credits, isLoading, isPro }: StatsCardsProps) {

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const cards = [
    {
      icon: CreditCard,
      title: "Subscription Credits",
      value: isLoading ? "..." : `${credits?.subscription_credits_remaining ?? 0}`,
      description: "Refresh every billing cycle",
    },
    {
      icon: Wallet,
      title: "Lifetime Credits",
      value: isLoading ? "..." : `${credits?.permanent_credits ?? 0}`,
      description: "Never expire",
    },
    {
      icon: Crown,
      title: "Current Plan",
      value: isLoading ? "..." : (isPro ? "Pro" : "Free"),
      description: "",
      isPlan: true,
      isHighlight: true,
    },
    {
      icon: Calendar,
      title: "Subscription",
      value: isLoading ? "..." : (formatDate(credits?.subscription_period_ends_at ?? null) || "No active subscription"),
      description: "",
      isSubscription: true,
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <Card
          key={index}
          className="h-full overflow-hidden rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
        >
          <CardContent className="flex flex-col gap-3">
            <card.icon className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {card.title}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <p
                  className={`text-xl font-semibold ${
                    card.isHighlight ? "text-blue-600" : "text-zinc-900 dark:text-zinc-100"
                  }`}
                >
                  {card.value}
                </p>
              </div>
              {card.description && (
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {card.description}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}