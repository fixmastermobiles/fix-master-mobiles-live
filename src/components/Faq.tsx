"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does a typical mobile repair take?",
    answer:
      "Most repairs, including screen replacements, battery replacements, and charging port repairs, are completed the same day. Complex motherboard or water damage repairs may require additional diagnostic time.",
  },
  {
    question: "Do you provide a warranty on repairs?",
    answer:
      "Yes. We provide warranty coverage on eligible repairs and replacement parts, ensuring complete peace of mind and confidence in our workmanship.",
  },
  {
    question: "Will my data be safe during the repair process?",
    answer:
      "In most cases, your personal data remains completely safe during repairs. However, we always recommend backing up important files and photos before bringing in your device.",
  },
  {
    question: "Which smartphone brands do you repair?",
    answer:
      "We repair a wide range of devices including Apple iPhone, Samsung Galaxy, OnePlus, Xiaomi, Oppo, Vivo, Realme, Google Pixel, Huawei, and many other leading smartphone brands.",
  },
  {
    question: "What should I do if my phone has water damage?",
    answer:
      "Immediately power off the device and avoid charging it. Bring it to our repair center as soon as possible to maximize the chances of successful recovery and prevent further corrosion.",
  },
  {
    question: "Can you fix phones that won't turn on?",
    answer:
      "Yes. Our technicians perform advanced diagnostics to identify whether the issue is caused by the battery, charging system, motherboard, software failure, or another internal component.",
  },
];

export default function FAQSection() {
  // Set to 0 to keep the first FAQ open by default
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-10 lg:py-20 bg-slate-50/50">
      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-purple-600 sm:text-sm">
            Support Center
          </p>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Everything you need to know about our mobile repair services,
            turnaround times, warranty coverage, and device support.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-purple-500 bg-purple-50/50 shadow-[0_4px_20px_rgba(168,85,247,0.08)]"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex w-full items-center justify-between px-6 py-5 text-left md:px-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-1"
                  aria-expanded={isOpen}
                >
                  {/* Question remains its original color */}
                  <h3 className="pr-4 text-base font-semibold text-slate-900 md:text-lg">
                    {faq.question}
                  </h3>

                  <div
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                      isOpen ? "bg-purple-100 text-purple-600" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {/* Answer displays in purple */}
                    <p className="px-6 pb-6 text-base leading-relaxed text-purple-800 md:px-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}