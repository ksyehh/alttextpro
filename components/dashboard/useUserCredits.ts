"use client";

import { useEffect, useState } from "react";
import { supabaseClient } from "@/lib/supabaseClient";
import type { User } from "@supabase/supabase-js";

export interface UserCreditsRow {
  permanent_credits: number;
  subscription_credits_remaining: number;
  subscription_period_ends_at: string | null;
}

export function useUserCredits(user: User | null) {
  const [credits, setCredits] = useState<UserCreditsRow | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetchCredits = async () => {
      setIsLoading(true);
      setError(null);
      const { data, error } = await supabaseClient
        .from("user_credits")
        .select(
          "permanent_credits, subscription_credits_remaining, subscription_period_ends_at"
        )
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) {
        console.error("Failed to load user_credits:", error);
        setError("Failed to load credits information.");
      } else {
        const periodEndStr = data?.subscription_period_ends_at ?? null;
        const isPro =
          periodEndStr &&
          new Date(periodEndStr).getTime() > Date.now();

        setCredits(
          data
            ? {
                permanent_credits: data.permanent_credits ?? 0,
                subscription_credits_remaining:
                  data.subscription_credits_remaining ?? 0,
                subscription_period_ends_at: periodEndStr,
              }
            : {
                permanent_credits: 0,
                subscription_credits_remaining: 0,
                subscription_period_ends_at: null,
              }
        );
        setIsPro(isPro);
      }

      setIsLoading(false);
    };

    void fetchCredits();
  }, [user]);

  return { credits, isLoading, error, isPro };
}