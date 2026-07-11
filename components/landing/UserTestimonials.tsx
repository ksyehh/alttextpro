"use client";

import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function UserTestimonials() {
  const testimonials = [
    {
      quote: "No setup needed — I just uploaded my image and got a description more accurate than anything I would have written myself.",
      author: "Independent Blogger",
    },
    {
      quote: "I no longer have to write alt text for every product image manually. My SEO has noticeably improved since I started using AltTextPro.",
      author: "E-commerce Seller",
    },
    {
      quote: "It handles all kinds of images perfectly — screenshots, photos, graphics. A huge time saver for our content team.",
      author: "Social Media Manager",
    },
  ];

  return (
    <section className="bg-zinc-50 py-16 sm:py-24 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <h2 className="mb-10 text-center text-5xl font-bold tracking-tight">
          What Our Users Say
        </h2>

        <div className="grid gap-4 sm:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <CardContent className="flex flex-col gap-4">
                <Quote className="h-5 w-5 text-blue-600" />
                <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                  "{testimonial.quote}"
                </p>
                <div className="mt-auto">
                  <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    — {testimonial.author}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}