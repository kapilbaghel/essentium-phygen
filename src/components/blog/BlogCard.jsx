"use client";

import Image from "next/image";
import {
  Eye,
  MessageCircle,
  Heart,
  MoreVertical,
} from "lucide-react";
import { motion } from "motion/react";

export default function BlogCard({ blog }) {
  return (
    <motion.article
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group
        overflow-hidden
        border
        border-[#e1ebe4]
        bg-white
        transition-shadow
        duration-500
        hover:shadow-[0_18px_45px_rgba(7,91,58,0.10)]
      "
    >
      {/* =========================
          IMAGE
      ========================== */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <motion.div
          className="relative h-full w-full"
          whileHover={{
            scale: 1.06,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </motion.div>
      </div>

      {/* =========================
          CONTENT
      ========================== */}
      <div className="px-4 py-5">

        {/* =========================
            DATE / READ TIME
        ========================== */}
        <div className="mb-4 flex items-center justify-between text-[10px] text-gray-500">
          
          <div className="flex items-center gap-1">
            <span>{blog.date}</span>
            <span>•</span>
            <span>{blog.readTime}</span>
          </div>

          {/* MORE BUTTON */}
          <motion.button
            type="button"
            whileHover={{
              rotate: 90,
              scale: 1.1,
            }}
            transition={{
              duration: 0.25,
            }}
            aria-label="More options"
          >
            <MoreVertical
              size={15}
              strokeWidth={1.5}
            />
          </motion.button>

        </div>

        {/* =========================
            TITLE
        ========================== */}
        <h2
          className="
            min-h-[70px]
            font-serif
            text-[18px]
            leading-[1.25]
            text-[var(--essentium-text)]
            transition-colors
            duration-300
            group-hover:text-[var(--essentium-green)]
          "
        >
          {blog.title}
        </h2>

        {/* =========================
            DESCRIPTION
        ========================== */}
        <p
          className="
            mt-3
            min-h-[72px]
            text-[12px]
            leading-[1.55]
            text-gray-600
          "
        >
          {blog.excerpt}
        </p>

        {/* =========================
            DIVIDER
        ========================== */}
        <motion.div
          className="my-5 h-px w-full bg-[#e5ebe6]"
          initial={{
            scaleX: 0.7,
            opacity: 0.5,
          }}
          whileInView={{
            scaleX: 1,
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          style={{
            transformOrigin: "left",
          }}
        />

        {/* =========================
            BOTTOM
        ========================== */}
        <div className="flex items-center justify-between">

          {/* =========================
              VIEWS / COMMENTS
          ========================== */}
          <div
            className="
              flex
              items-center
              gap-3
              text-[10px]
              text-gray-500
            "
          >

            {/* VIEWS */}
            <div className="flex items-center gap-1">
              <Eye
                size={13}
                strokeWidth={1.5}
              />

              <span>
                {blog.views}
              </span>
            </div>

            {/* COMMENTS */}
            <div className="flex items-center gap-1">
              <MessageCircle
                size={13}
                strokeWidth={1.5}
              />

              <span>
                {blog.comments}
              </span>
            </div>

          </div>

          {/* =========================
              HEART
          ========================== */}
          <motion.button
            type="button"
            whileHover={{
              scale: 1.18,
            }}
            whileTap={{
              scale: 0.82,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 15,
            }}
            className="text-[var(--essentium-green)]"
            aria-label="Like this blog"
          >
            <Heart
              size={15}
              strokeWidth={1.5}
            />
          </motion.button>

        </div>
      </div>
    </motion.article>
  );
}