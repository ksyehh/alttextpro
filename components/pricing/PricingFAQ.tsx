"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string[];
}

const faqs: FAQItem[] = [
  {
    question: "What's the difference between Pro and Credit Packs?",
    answer: [
      "Pro is a monthly subscription that gives you 1,000 credits every 30 days.",
      "Credit Packs are purchased once and never expire.",
    ],
  },
  {
    question: "Do my credits expire?",
    answer: [
      "Your Pro credits refresh every 30 days.",
      "Credits from Credit Packs and the Free plan never expire.",
    ],
  },
  {
    question: "Which credits are used first?",
    answer: [
      "If you have both subscription credits and lifetime credits, subscription credits are always used first.",
      "This helps you avoid wasting your monthly allowance.",
    ],
  },
  {
    question: "Can I buy multiple Credit Packs?",
    answer: [
      "Yes.",
      "You can purchase as many Credit Packs as you need. All lifetime credits are added to your balance.",
    ],
  },
  {
    question: "Can I cancel my Pro subscription anytime?",
    answer: [
      "Yes.",
      "You can cancel your subscription at any time. Your benefits remain available until the end of your current billing period.",
    ],
  },
  {
    question: "Can I upgrade later?",
    answer: [
      "Absolutely.",
      "You can start with the Free plan and upgrade to Pro or purchase Credit Packs whenever you need more credits.",
    ],
  },
];

export function PricingFAQ() {
  return (
    <section className="py-16 sm:py-24 bg-blue-50 dark:bg-blue-950/30">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <div className="mb-10 text-center">
          <h2 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-500 dark:text-zinc-400">
            Everything you need to know before purchasing.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion defaultValue="faq-1">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index + 1}`}>
                <AccordionTrigger
                  className="text-zinc-900 dark:text-zinc-100"
                  value={`faq-${index + 1}`}
                >
                  <span className="text-base font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent value={`faq-${index + 1}`}>
                  {faq.answer.map((paragraph, pIndex) => (
                    <p key={pIndex} className="mb-2 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
