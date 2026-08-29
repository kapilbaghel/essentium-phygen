"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductCard({ product, index = 0 }) {
  const firstImage = product.images?.[0] || "";
  const secondImage = product.images?.[1] || firstImage;

  // =========================================
  // CALCULATE DISCOUNT AUTOMATICALLY
  // =========================================

  const currentPrice = Number(
    String(product.price || "").replace(/[^\d.]/g, "")
  );

  const originalPrice = Number(
    String(product.oldPrice || "").replace(/[^\d.]/g, "")
  );

  const discountPercentage =
    originalPrice > currentPrice
      ? Math.round(
          ((originalPrice - currentPrice) / originalPrice) * 100
        )
      : 0;

  // =========================================
  // STAGGER DELAY
  // =========================================

  const staggerDelay = index * 0.12;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 35,
        scale: 0.98,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.18,
      }}
      transition={{
        duration: 0.65,
        delay: staggerDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -5,
      }}
      className="
  group
  relative
  w-full
  overflow-hidden
  rounded-[20px]
  border
  border-[#DDE8DF]
  bg-white
  shadow-[0_8px_25px_rgba(8,127,91,0.10)]
  transition-all
  duration-300
  hover:-translate-y-1
  hover:shadow-[0_15px_30px_rgba(8,127,91,0.16)]
"
    >

      {/* =========================================
          SALE / NEW BADGE
      ========================================== */}

      {product.badge && (
        <motion.span
          initial={{
            opacity: 0,
            scale: 0.7,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: staggerDelay + 0.15,
          }}
          className="
            absolute
            left-[14px]
            top-[14px]
            z-[100]
            rounded-[5px]
            bg-white
            px-[8px]
            py-[4px]
            text-[8px]
            font-bold
            uppercase
            tracking-wide
            text-[#087F5B]
            shadow-[0_2px_6px_rgba(0,0,0,0.10)]
          "
        >
          {product.badge}
        </motion.span>
      )}

      {/* =========================================
          DISCOUNT BADGE
      ========================================== */}

      {discountPercentage > 0 && (
        <motion.span
          initial={{
            opacity: 0,
            scale: 0.7,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.45,
            delay: staggerDelay + 0.2,
          }}
          className="
            absolute
            right-[14px]
            top-[14px]
            z-[100]
            flex
            h-[48px]
            w-[48px]
            items-center
            justify-center
            rounded-full
            border
            border-[#DDE8DF]
            bg-white
            text-center
            text-[10px]
            font-bold
            leading-[1.1]
            text-[#087F5B]
            shadow-[0_3px_10px_rgba(0,0,0,0.18)]
          "
        >
          {discountPercentage}%
          <br />
          OFF
        </motion.span>
      )}

      {/* =========================================
          INNER IMAGE CARD
      ========================================== */}

      <div
 className="
  relative
  aspect-square
  overflow-hidden
  rounded-t-[20px]
  bg-gradient-to-b
 from-[#62B995]
  via-[#DDF2E8]
  to-white
"
>

        {/* =====================================
            IMAGE WRAPPER
        ====================================== */}

        <div
         className="
  absolute
  inset-0
  overflow-hidden
"
        >

          {/* PRODUCT LINK */}

          <Link
            href={`/shop/products/${product.slug}`}
            className="
              absolute
              inset-0
              z-10
              block
            "
          >

            {/* =================================
                FIRST IMAGE
            ================================= */}

            <motion.img
              src={firstImage}
              alt={product.name}
              initial={{
                opacity: 0,
                scale: 0.94,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: staggerDelay + 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                absolute
                inset-0
                h-full
                w-full
                object-contain
                p-[10px]
                group-hover:scale-[1.01]
                transition-all
                duration-500
                ease-out
                // group-hover:scale-[1.04]
                group-hover:opacity-0
              "
            />

            {/* =================================
                SECOND IMAGE
            ================================= */}

            <img
              src={secondImage}
              alt={`${product.name} alternate view`}
              className="
                absolute
                inset-0
                h-full
                w-full
                object-contain
                p-[10px]
                opacity-0
                transition-all
                duration-500
                ease-out
               group-hover:scale-[1.01]
                group-hover:opacity-100
              "
            />

          </Link>

        </div>


        {/* =====================================
            HEART / WISHLIST
        ====================================== */}

        <motion.button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          initial={{
            opacity: 0,
            scale: 0.75,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.4,
            delay: staggerDelay + 0.3,
          }}
          whileHover={{
            scale: 1.1,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="
            absolute
            bottom-[10px]
            right-[10px]
            z-[100]
            flex
            h-[30px]
            w-[30px]
            items-center
            justify-center
            rounded-full
            border
            border-[#DDE8DF]
            bg-white
            text-[#087F5B]
            shadow-[0_3px_10px_rgba(0,0,0,0.20)]
            transition-colors
            duration-300
            hover:bg-[#087F5B]
            hover:text-white
          "
        >
          <Heart
            size={15}
            strokeWidth={2}
          />
        </motion.button>

      </div>


      {/* =========================================
          PRODUCT CONTENT
      ========================================== */}

 

<div
  className="
    bg-white
    px-[14px]
    pb-[12px]
    pt-[12px]
    text-left
  "
>

  {/* PRODUCT NAME */}

  <motion.h3
    initial={{
      opacity: 0,
      y: 12,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{
      once: true,
    }}
    transition={{
      duration: 0.45,
      delay: staggerDelay + 0.28,
    }}
    title={product.name}
   className="
  block
  w-full
  truncate
  whitespace-nowrap
  overflow-hidden
  text-left
  text-[11px]
  font-semibold
  leading-[1.35]
  text-[#075B3A]
  sm:text-[12px]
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
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{
      once: true,
    }}
    transition={{
      duration: 0.45,
      delay: staggerDelay + 0.38,
    }}
    className="
      mt-[8px]
      flex
      items-center
      justify-start
      gap-[8px]
      whitespace-nowrap
    "
  >

    <span
      className="
        text-[15px]
        font-bold
       text-[#075B3A]
        sm:text-[16px]
      "
    >
      {product.price}
    </span>

    <span
      className="
        text-[8px]
      text-[#6B7F76]
        line-through
        sm:text-[9px]
      "
    >
      {product.oldPrice}
    </span>

  </motion.div>


        {/* =====================================
            ACTION BUTTONS
        ====================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            delay: staggerDelay + 0.44,
          }}
          className="
            mt-[8px]
            flex
            w-full
            gap-[6px]
          "
        >

          {/* ADD TO CART */}

          <motion.button
            type="button"
            whileHover={{
              y: -2,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="
              flex
              h-[32px]
              min-w-0
              flex-1
              items-center
              justify-center
              gap-[4px]
              rounded-[7px]
              border
              border-white
              bg-white
              px-[4px]
              text-[9px]
              font-semibold
              text-[#087F5B]
              transition-all
              duration-300
              hover:bg-[#EFF8EB]
              hover:shadow-[0_3px_8px_rgba(0,0,0,0.10)]
            "
          >
            <ShoppingBag
              size={11}
              strokeWidth={1.8}
            />

            <span>
              Add to Cart
            </span>
          </motion.button>


          {/* BUY NOW */}

          <motion.div
            className="min-w-0 flex-1"
            whileHover={{
              y: -2,
            }}
            whileTap={{
              scale: 0.97,
            }}
          >
            <Link
              href={`/shop/products/${product.slug}`}
              className="
                flex
                h-[32px]
                w-full
                items-center
                justify-center
                gap-[4px]
                rounded-[7px]
                border
                border-white
                bg-white
                px-[4px]
                text-[9px]
                font-semibold
                text-[#087F5B]
                transition-all
                duration-300
                hover:bg-[#EFF8EB]
                hover:shadow-[0_3px_8px_rgba(0,0,0,0.10)]
              "
            >
              <Zap
                size={11}
                strokeWidth={2}
              />

              <span>
                Buy Now
              </span>
            </Link>
          </motion.div>

        </motion.div>

      </div>

    </motion.article>
  );
}