"use client";

import { motion } from "motion/react";
import FAQItem from "./FAQItem";

export default function FAQList({ faqs }) {
  return (
    <section className="relative bg-[var(--essentium-background)] px-5 pb-20 sm:px-6 lg:pb-28">
      
      <div className="mx-auto max-w-4xl">

        {/* SECTION HEADING */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-8 text-center sm:mb-10"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--essentium-green)]">
            Frequently Asked Questions
          </p>

          <h2 className="mt-3 font-serif text-2xl text-[var(--essentium-text)] sm:text-3xl">
            Everything you need to know
          </h2>
        </motion.div>

        {/* FAQ ITEMS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.08,
          }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="space-y-3"
        >
          {faqs.map((faq) => (
            <FAQItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}