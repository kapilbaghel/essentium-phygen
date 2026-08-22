"use client";

import { motion } from "motion/react";

export default function BlogHeader() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 18,
        filter: "blur(6px)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mb-8"
    >
      {/* Subtle Brand Glow */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-8
          -top-8
          h-24
          w-24
          rounded-full
          bg-[var(--essentium-green-light)]
          opacity-60
          blur-2xl
        "
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Brand Accent */}
      <motion.div
        initial={{
          width: 0,
          opacity: 0,
        }}
        animate={{
          width: 38,
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
          delay: 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          relative
          mb-3
          h-[2px]
          rounded-full
          bg-[var(--essentium-green)]
        "
      />

      {/* Existing Content */}
      <h1
        className="
          relative
          text-[15px]
          font-normal
          text-[var(--essentium-green)]
        "
      >
        All Posts
      </h1>

      {/* Subtle Bottom Line */}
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
          delay: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          mt-4
          h-px
          w-full
          origin-left
          bg-[#e5ebe6]
        "
      />
    </motion.div>
  );
}