"use client";

import FAQHero from "@/components/faq/FAQHero";
import FAQList from "@/components/faq/FAQList";
import { faqData } from "@/data/faqData";

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[var(--essentium-background)]">
      <FAQHero />

      <FAQList faqs={faqData} />
    </main>
  );
}