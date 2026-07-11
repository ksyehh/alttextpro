"use client";

import { ShoppingBag, PenLine, Share2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function UserSegments() {
  const segments = [
    {
      id: "ecommerce",
      icon: ShoppingBag,
      title: "E-commerce Sellers",
      painPoint: "Product images with no alt text hurt your SEO.",
      solution: "Generate keyword-rich alt text for every product image in seconds. Improve your visibility in Google Image Search, reach more potential customers, and drive more organic traffic to your store.",
    },
    {
      id: "creators",
      icon: PenLine,
      title: "Content Creators & Bloggers",
      painPoint: "Every post has images. Every image needs a description.",
      solution: "Upload, generate, and copy SEO-friendly alt text with a single click. Save valuable writing time while making every article more accessible and easier for search engines to understand.",
    },
    {
      id: "social",
      icon: Share2,
      title: "Social Media Managers",
      painPoint: "Managing dozens of images across platforms with no time to write descriptions.",
      solution: "Generate accurate alt text for every image in seconds and keep your content consistent across every platform. Improve accessibility, strengthen your brand voice, and eliminate repetitive manual work.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-zinc-900">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <h2 className="mb-10 text-center text-5xl font-bold tracking-tight">
          Built for Everyone Who Works with Images
        </h2>

        <Tabs defaultValue="ecommerce">
          <TabsList className="grid w-full grid-cols-3">
            {segments.map((segment) => (
              <TabsTrigger key={segment.id} value={segment.id} className="text-lg">
                {segment.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {segments.map((segment) => (
            <TabsContent key={segment.id} value={segment.id}>
              <Card className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
                <CardContent className="flex flex-col gap-4 px-8 py-5">
                  <div className="flex items-start gap-3">
                    <segment.icon className="h-6 w-6 flex-shrink-0 text-blue-600" />
                    <div>
                      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {segment.title}
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3">
                      <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                        <strong className="font-semibold">Pain Point:</strong> {segment.painPoint}
                      </p>
                    </div>
                    <div className="rounded-lg bg-blue-50 p-3 dark:bg-blue-950/30">
                      <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                        <strong className="font-semibold">Solution:</strong> {segment.solution}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}