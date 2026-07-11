"use client";

import { Zap, Search, Eye, Bot } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function CoreFeatures() {
  const features = [
    {
      icon: Zap,
      title: "Fast & Accurate",
      description: "Upload and get results in under 30 seconds. ChatGPT-powered vision understands your images in detail.",
    },
    {
      icon: Search,
      title: "SEO Friendly",
      description: "Generate keyword-rich descriptions that help Google index your images and improve your search rankings.",
    },
    {
      icon: Eye,
      title: "Accessible",
      description: "Meet WCAG and ADA accessibility standards automatically. Make your content available to all users, including those using screen readers.",
    },
    {
      icon: Bot,
      title: "AI Friendly",
      description: "Help ChatGPT, Perplexity, and other AI assistants understand and reference your visual content.",
    },
  ];

  return (
    <section className="bg-blue-50 py-16 sm:py-24 dark:bg-blue-950/30">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <h2 className="mb-10 text-center text-5xl font-bold tracking-tight">
          Why Choose AltTextPro
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group/card flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <CardContent className="flex flex-col gap-4">
                <feature.icon className="h-8 w-8 text-blue-600" />
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {feature.title}
                  </h3>
                  <p className="text-base font-normal leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}