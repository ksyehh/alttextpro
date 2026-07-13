"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/app/AuthContext";
import { supabaseClient } from "@/lib/supabaseClient";

interface FeatureItem {
  text: string;
  included: boolean;
}

interface PricingPlan {
  name: string;
  badge: string;
  price: string;
  description: string;
  features: FeatureItem[];
  buttonText: string;
  popular?: boolean;
  popularText?: string;
}

const plans: PricingPlan[] = [
  {
    name: "Free",
    badge: "Free",
    price: "$0",
    description: "Perfect for trying AltTextPro.",
    features: [
      { text: "10 Lifetime Credits", included: true },
      { text: "Basic AI Alt Text Generation", included: true },
      { text: "Commercial Use", included: true },
      { text: "Priority Support", included: false },
      { text: "Monthly Credit Refresh", included: false },
    ],
    buttonText: "Get Started",
  },
  {
    name: "Pro",
    badge: "⭐ Most Popular",
    price: "$9.9 / month",
    description: "Best for creators and businesses.",
    features: [
      { text: "1,000 Credits Every Month", included: true },
      { text: "Credits Refresh Every 30 Days", included: true },
      { text: "Faster Processing Priority", included: true },
      { text: "Priority Email Support", included: true },
      { text: "Early Access to New Features", included: true },
    ],
    buttonText: "Upgrade to Pro",
    popular: true,
    popularText: "Most users save money with Pro.",
  },
  {
    name: "Credit Pack",
    badge: "Credit Pack",
    price: "$5",
    description: "For occasional usage.",
    features: [
      { text: "300 Lifetime Credits", included: true },
      { text: "Never Expire", included: true },
      { text: "Purchase Multiple Times", included: true },
      { text: "Commercial Use", included: true },
      { text: "Monthly Refresh", included: false },
      { text: "Priority Support", included: false },
    ],
    buttonText: "Buy Credits",
  },
];

async function getAccessToken(): Promise<string | null> {
  const { data } = await supabaseClient.auth.getSession();
  return data.session?.access_token ?? null;
}

export function PricingPlans() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const [subscribed, setSubscribed] = useState(false);
  const [meLoading, setMeLoading] = useState(true);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isBuying, setIsBuying] = useState(false);

  const fetchMe = useCallback(async () => {
    if (!user) {
      setSubscribed(false);
      setMeLoading(false);
      return;
    }

    try {
      const { data, error } = await supabaseClient
        .from("user_credits")
        .select("subscription_period_ends_at")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) {
        console.error("Failed to load user_credits:", error);
        setSubscribed(false);
        return;
      }

      if (!data?.subscription_period_ends_at) {
        setSubscribed(false);
        return;
      }

      const periodEnd = new Date(data.subscription_period_ends_at).getTime();
      setSubscribed(periodEnd > Date.now());
    } catch {
      setSubscribed(false);
    } finally {
      setMeLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      setMeLoading(false);
      setSubscribed(false);
      return;
    }
    void fetchMe();
  }, [user, fetchMe]);

  const handleSubscribe = async () => {
    if (!user) {
      router.push("/auth?redirect=/pricing");
      return;
    }

    setIsSubscribing(true);

    try {
      const token = await getAccessToken();
      if (!token) return;

      const res = await fetch("/api/subscriptions/start", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });

      const body = await res.json().catch(() => ({}));

      if (res.status === 409) {
        setSubscribed(true);
        return;
      }

      if (!res.ok) return;

      const data = body;
      window.open(data.checkoutUrl, "_blank", "noopener,noreferrer");
    } catch {
      // ignore
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleBuyCredits = async () => {
    if (!user) {
      router.push("/auth?redirect=/pricing");
      return;
    }

    setIsBuying(true);

    try {
      const token = await getAccessToken();
      if (!token) return;

      const res = await fetch("/api/one-time/start", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });

      const body = await res.json().catch(() => ({}));

      if (!res.ok) return;

      const data = body;
      window.open(data.checkoutUrl, "_blank", "noopener,noreferrer");
    } catch {
      // ignore
    } finally {
      setIsBuying(false);
    }
  };

  const handleGetStarted = () => {
    router.push("/auth?redirect=/pricing");
  };

  const getButtonProps = (planName: string) => {
    if (planName === "Free") {
      const text = !user
        ? "Get Started"
        : subscribed
          ? "Included with Pro"
          : "Current Plan";
      const disabled = user !== null;
      const onClick = !user ? handleGetStarted : undefined;
      return { text, disabled, onClick };
    }

    if (planName === "Pro") {
      const text = !user
        ? "Upgrade to Pro"
        : subscribed
          ? "Current Plan"
          : "Upgrade to Pro";
      const disabled = subscribed || isSubscribing || authLoading || meLoading;
      const onClick = subscribed || authLoading || meLoading ? undefined : handleSubscribe;
      return { text, disabled, onClick };
    }

    if (planName === "Credit Pack") {
      const text = "Buy Credits";
      const disabled = isBuying || authLoading || meLoading;
      const onClick = authLoading || meLoading ? undefined : handleBuyCredits;
      return { text, disabled, onClick };
    }

    return { text: "", disabled: false, onClick: undefined };
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-500 dark:text-zinc-400">
            Choose the plan that fits your needs. Upgrade anytime.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => {
            const buttonProps = getButtonProps(plan.name);

            return (
              <Card
                key={plan.name}
                className={`relative h-full min-h-[520px] overflow-hidden rounded-xl border transition-shadow ${
                  plan.popular
                    ? "border-blue-600 bg-blue-50 shadow-md dark:bg-blue-950/30"
                    : "border-zinc-200 bg-white shadow-sm hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                }`}
              >
                <CardContent className="h-full p-6">
                  <div className="flex flex-col h-full">
                    <div className="flex-1 flex flex-col pb-8">
                      <div className="flex items-center justify-between mb-4">
                        <Badge
                          variant={plan.popular ? "default" : "secondary"}
                          className={`rounded-full ${plan.popular ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                        >
                          {plan.badge}
                        </Badge>
                      </div>

                      <div className="mb-4">
                        <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                          {plan.name}
                        </h3>
                        <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                          {plan.price}
                        </p>
                        <p className="mt-2 text-sm font-normal text-zinc-500 dark:text-zinc-400">
                          {plan.description}
                        </p>
                      </div>

                      <ul className="flex-1 flex flex-col gap-3">
                        {plan.features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-sm"
                          >
                            <span
                              className={`mt-0.5 shrink-0 ${
                                feature.included
                                  ? "text-green-600 dark:text-green-500"
                                  : "text-zinc-400 dark:text-zinc-500"
                              }`}
                            >
                              {feature.included ? "✓" : "✕"}
                            </span>
                            <span
                              className={`${
                                feature.included
                                  ? "text-zinc-600 dark:text-zinc-300"
                                  : "text-zinc-400 dark:text-zinc-500"
                              }`}
                            >
                              {feature.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ height: "84px" }} className="flex flex-col">
                      <Button
                        variant={plan.popular ? "default" : "outline"}
                        className={`w-full rounded-md px-4 py-5 ${plan.popular ? "bg-blue-600 hover:bg-blue-700 text-white" : ""}`}
                        disabled={buttonProps.disabled}
                        onClick={buttonProps.onClick}
                      >
                        {buttonProps.text}
                      </Button>
                      {plan.popularText && (
                        <p className="mt-2 text-center text-xs text-zinc-500 dark:text-zinc-400">
                          {plan.popularText}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
