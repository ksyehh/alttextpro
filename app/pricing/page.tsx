"use client";

import { PricingPlans } from "@/components/pricing/PricingPlans";
import { PricingFAQ } from "@/components/pricing/PricingFAQ";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <PricingPlans />
      <PricingFAQ />
    </div>
  );
}
