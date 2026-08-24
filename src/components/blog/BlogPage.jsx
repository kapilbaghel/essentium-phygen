"use client";

import { motion } from "motion/react";
import BlogHeader from "./BlogHeader";
import BlogGrid from "./BlogGrid";
import { blogs } from "./data/blogs";

export default function BlogPage() {
  return (
    <main
      className="
        relative
        min-h-screen
        w-full
        overflow-hidden
        bg-cover
        bg-center
        bg-repeat
      "
      style={{
        backgroundImage: "url('/images/website-background.png')",
      }}
    >

      {/* =========================
          TOP DECORATIVE GLOW
      ========================== */}

      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          -top-32
          h-80
          w-80
          rounded-full
          bg-[var(--essentium-green-light)]
          opacity-70
          blur-3xl
        "
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =========================
          BOTTOM DECORATIVE GLOW
      ========================== */}

      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-40
          -left-40
          h-96
          w-96
          rounded-full
          bg-[var(--essentium-green-light)]
          opacity-50
          blur-3xl
        "
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =========================
          BLOG CONTENT
      ========================== */}

      <motion.section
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
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1100px]
          px-5
          py-12
          lg:px-0
        "
      >

        <BlogHeader />

        <BlogGrid blogs={blogs} />

      </motion.section>

    </main>
  );
}