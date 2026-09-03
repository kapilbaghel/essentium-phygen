"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Eye,
  MessageCircle,
  Heart,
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
        rounded-[14px]
        border-[1.5px]
        border-[#E6A52F]
        bg-[#003D2B]
        p-3
        shadow-[0_7px_20px_rgba(196,140,35,0.16)]
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-[#D99420]
        hover:shadow-[0_16px_38px_rgba(196,140,35,0.25)]
      "
    >

      {/* =========================================
          CLICKABLE BLOG CONTENT
      ========================================== */}
      <Link
        href={`/blog/${blog.slug}`}
        className="block"
      >
        <div
          className="
            grid
            grid-cols-[1fr_45%]
            gap-3
          "
        >

          {/* =========================================
              LEFT CONTENT
          ========================================== */}
          <div className="flex min-w-0 flex-col">

            {/* DATE / READ TIME */}
            <div
              className="
                mb-3
                flex
                items-center
                text-[9px]
                text-white
              "
            >
              <span>{blog.date}</span>

              <span className="mx-1.5">
                •
              </span>

              <span>{blog.readTime}</span>
            </div>


            {/* TITLE */}
            <h2
              className="
                font-serif
                text-[19px]
                font-semibold
                leading-[1.2]
                text-[#E6A52F]
                transition-colors
                duration-300
                group-hover:text-[#F1C45E]
              "
            >
              {blog.title}
            </h2>


            {/* DESCRIPTION */}
            <p
              className="
                mt-3
                line-clamp-4
                text-[11px]
                leading-[1.55]
                text-white
              "
            >
              {blog.excerpt}
            </p>


            {/* READ MORE */}
            <motion.div
              className="
                mt-auto
                pt-4
                text-[11px]
                font-medium
                text-white
              "
              whileHover={{
                x: 4,
              }}
              transition={{
                duration: 0.25,
              }}
            >
              <span>
                Read more
              </span>

              <span className="ml-2 text-[#E6A52F]">
                →
              </span>
            </motion.div>

          </div>


          {/* =========================================
              BLOG IMAGE
          ========================================== */}
          <div
            className="
              relative
              min-h-[220px]
              overflow-hidden
              rounded-[10px]
            "
          >
            <motion.div
              className="relative h-full w-full"
              whileHover={{
                scale: 1.05,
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
                sizes="
                  (max-width: 768px) 45vw,
                  25vw
                "
                className="object-contain"
              />
            </motion.div>
          </div>

        </div>
      </Link>


      {/* =========================================
          DIVIDER
      ========================================== */}
      <motion.div
        className="
          my-3
          h-px
          w-full
          bg-[#E6A52F]/45
        "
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


      {/* =========================================
          BOTTOM
      ========================================== */}
      <div
        className="
          flex
          items-center
          justify-between
          px-1
        "
      >

        {/* VIEWS / COMMENTS */}
        <div
          className="
            flex
            items-center
            gap-4
            text-[10px]
            text-white
          "
        >

          {/* VIEWS */}
          <div className="flex items-center gap-1.5">
            <Eye
              size={14}
              strokeWidth={1.8}
            />

            <span>
              {blog.views}
            </span>
          </div>


          {/* COMMENTS */}
          <div className="flex items-center gap-1.5">
            <MessageCircle
              size={14}
              strokeWidth={1.8}
            />

            <span>
              {blog.comments}
            </span>
          </div>

        </div>


        {/* HEART */}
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
          className="
            text-white
            transition-colors
            duration-300
            hover:text-[#E6A52F]
          "
          aria-label="Like this blog"
        >
          <Heart
            size={17}
            strokeWidth={1.8}
          />
        </motion.button>

      </div>

    </motion.article>
  );
}