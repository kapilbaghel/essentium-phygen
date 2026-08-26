"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProductCard({
  product,
  isSectionVisible = false,
  index = 0,
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 50,
        scale: 0.96,
      }}
      animate={
        isSectionVisible
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
            }
          : {
              opacity: 0,
              y: 50,
              scale: 0.96,
            }
      }
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -5,
      }}
      className="
        group
        w-full
        bg-white
        transition-shadow
        duration-300
        hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]
      "
    >
      {/* =========================
          PRODUCT IMAGE
      ========================== */}
      <div className="relative aspect-square overflow-hidden bg-white">

        {/* SALE / NEW BADGE */}
        {product.badge && (
          <motion.span
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={
              isSectionVisible
                ? {
                    opacity: 1,
                    scale: 1,
                  }
                : {
                    opacity: 0,
                    scale: 0.7,
                  }
            }
            transition={{
              duration: 0.4,
              delay: index * 0.12 + 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              absolute
              left-0
              top-0
              z-20
              bg-[#4C8074]
              px-3
              py-1
              text-[11px]
              font-medium
              uppercase
              tracking-wide
              text-white
            "
          >
            {product.badge}
          </motion.span>
        )}

        {/* PRODUCT IMAGE */}
        <Link
          href={`/shop/products/${product.slug}`}
          className="block h-full w-full"
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={
              isSectionVisible
                ? {
                    opacity: 1,
                    scale: 1,
                  }
                : {
                    opacity: 0,
                    scale: 0.9,
                  }
            }
            transition={{
              duration: 0.8,
              delay: index * 0.12 + 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative h-full w-full"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="
                object-contain
                transition-transform
                duration-500
                ease-out
                group-hover:scale-105
              "
            />
          </motion.div>
        </Link>
      </div>

      {/* =========================
          PRODUCT INFORMATION
      ========================== */}
      <div className="pt-5">

        {/* PRODUCT NAME */}
        <motion.h3
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={
            isSectionVisible
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {
                  opacity: 0,
                  y: 15,
                }
          }
          transition={{
            duration: 0.5,
            delay: index * 0.12 + 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            text-sm
            font-normal
            leading-6
            text-[#171717]
          "
        >
          {product.name}
        </motion.h3>

        {/* PRICE */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={
            isSectionVisible
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {
                  opacity: 0,
                  y: 10,
                }
          }
          transition={{
            duration: 0.5,
            delay: index * 0.12 + 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-1
            flex
            items-center
            gap-1.5
          "
        >
          <span className="text-sm text-[#555555] line-through">
            ₹{product.originalPrice.toFixed(2)}
          </span>

          <span className="text-sm font-semibold text-[#171717]">
            ₹{product.salePrice.toFixed(2)}
          </span>
        </motion.div>
      </div>
    </motion.article>
  );
}