"use client";

import { motion } from "motion/react";

export default function FAQHero() {
  return (
    <section className="relative overflow-hidden bg-[var(--essentium-background)] px-5 pb-14 pt-16 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">

      {/* =========================
          BACKGROUND GLOW - LEFT
      ========================== */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-32
          top-10
          h-72
          w-72
          rounded-full
          bg-[var(--essentium-green-light)]
          blur-3xl
        "
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =========================
          BACKGROUND GLOW - RIGHT
      ========================== */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          top-20
          h-80
          w-80
          rounded-full
          bg-[var(--essentium-green-light)]
          blur-3xl
        "
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =========================
          HERO CONTENT
      ========================== */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">

        {/* TOP ACCENT */}
        <motion.div
          initial={{
            width: 0,
            opacity: 0,
          }}
          animate={{
            width: 48,
            opacity: 1,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mx-auto
            mb-6
            h-[2px]
            rounded-full
            bg-[var(--essentium-green)]
          "
        />

        {/* FAQ */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            font-serif
            text-5xl
            font-normal
            leading-none
            tracking-tight
            text-[var(--essentium-green)]
            sm:text-6xl
            lg:text-7xl
          "
        >
          FAQ
        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="
            mx-auto
            mt-5
            max-w-xl
            text-base
            leading-7
            text-[var(--essentium-text)]
            sm:text-lg
          "
        >
          Find answers to the most frequently asked questions about Essentium
          Phygen.
        </motion.p>

        {/* DECORATIVE LINE */}
        <motion.div
          initial={{
            scaleX: 0,
            opacity: 0,
          }}
          animate={{
            scaleX: 1,
            opacity: 1,
          }}
          transition={{
            duration: 0.8,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mx-auto
            mt-7
            h-px
            w-24
            origin-center
            bg-[#cfe5d4]
          "
        />

      </div>
    </section>
  );
}