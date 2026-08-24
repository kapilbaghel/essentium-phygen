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
        rounded-[14px]
        border-[1.5px]
        border-[#E6A52F]
        bg-[#FFF4CC]
        shadow-[0_7px_20px_rgba(196,140,35,0.16)]
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-[#D99420]
        hover:shadow-[0_16px_38px_rgba(196,140,35,0.25)]
      "
    >

      {/* =========================================
          BLOG IMAGE
      ========================================== */}

      <div
        className="
          relative
          aspect-[4/3]
          w-full
          overflow-hidden
          bg-[#FFF1C2]
        "
      >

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
            sizes="
              (max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              33vw
            "
            className="object-cover"
          />

        </motion.div>

      </div>


      {/* =========================================
          CONTENT
      ========================================== */}

      <div
        className="
          bg-gradient-to-br
          from-[#FFF7D9]
          via-[#FFF2C8]
          to-[#FFE9B5]
          px-4
          py-5
        "
      >

        {/* =========================================
            DATE / READ TIME
        ========================================== */}

        <div
          className="
            mb-4
            flex
            items-center
            justify-between
            text-[10px]
            text-black
          "
        >

          <div className="flex items-center gap-1">

            <span>{blog.date}</span>

            <span>•</span>

            <span>{blog.readTime}</span>

          </div>


          {/* MORE */}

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
            className="text-black"
          >

            <MoreVertical
              size={15}
              strokeWidth={1.8}
            />

          </motion.button>

        </div>


        {/* =========================================
            TITLE
        ========================================== */}

        <h2
          className="
            min-h-[70px]
            font-serif
            text-[18px]
            font-semibold
            leading-[1.25]
            text-black
            transition-colors
            duration-300
            group-hover:text-[#A86600]
          "
        >
          {blog.title}
        </h2>


        {/* =========================================
            DESCRIPTION
        ========================================== */}

        <p
          className="
            mt-3
            min-h-[72px]
            text-[12px]
            leading-[1.6]
            text-black
          "
        >
          {blog.excerpt}
        </p>


        {/* =========================================
            DIVIDER
        ========================================== */}

        <motion.div
          className="
            my-5
            h-px
            w-full
            bg-[#D99A2B]/45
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

        <div className="flex items-center justify-between">

          {/* VIEWS / COMMENTS */}

          <div
            className="
              flex
              items-center
              gap-4
              text-[10px]
              text-black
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
              text-black
              transition-colors
              duration-300
              hover:text-[#A86600]
            "
            aria-label="Like this blog"
          >

            <Heart
              size={17}
              strokeWidth={1.8}
            />

          </motion.button>

        </div>

      </div>

    </motion.article>
  );
}