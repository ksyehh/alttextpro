"use client";

import { Hero } from "@/components/landing/Hero";
import { TrustBadges } from "@/components/landing/TrustBadges";
import { CoreFeatures } from "@/components/landing/CoreFeatures";
import { UserSegments } from "@/components/landing/UserSegments";
import { UserTestimonials } from "@/components/landing/UserTestimonials";
import { CTA } from "@/components/landing/CTA";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBadges />
      <CoreFeatures />
      <UserSegments />
      <UserTestimonials />
      <CTA />
      -
    </div>
  );
}