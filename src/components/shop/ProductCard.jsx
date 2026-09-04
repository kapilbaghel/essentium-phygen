"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({
  product,
  isSectionVisible = true,
  index = 0,
  isSearchMatch = false,
}) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
  const savedWishlist = JSON.parse(
    localStorage.getItem("wishlist") || "[]"
  );

  const exists = savedWishlist.some(
    (item) => item.slug === product.slug
  );

  setIsWishlisted(exists);
}, [product.slug]);


  const salePrice = Number(product.salePrice || product.price || 0);

  const originalPrice = Number(
    product.originalPrice || product.oldPrice || 0
  );

  const discountPercentage =
    originalPrice > salePrice
      ? Math.round(
          ((originalPrice - salePrice) / originalPrice) * 100
        )
      : 0;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 40,
        scale: 0.97,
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
              y: 40,
              scale: 0.97,
            }
      }
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -5,
      }}
     className={`
  group
  relative
  w-full
  overflow-hidden
  rounded-[20px]
  border
  border-[#DDEBE1]
  bg-white
  shadow-[0_6px_20px_rgba(7,91,58,0.08)]
  transition-all
  duration-300
  hover:border-[#6FB89F]
  hover:shadow-[0_16px_38px_rgba(7,91,58,0.15)]
  ${
    isSearchMatch
      ? "ring-2 ring-[#173F8A] shadow-[0_0_20px_rgba(23,63,138,0.20)]"
      : ""
  }
`}
    >

      {/* =================================
          TOP GREEN STRIP
      ================================== */}

      <div
        className="
          absolute
          left-0
          right-0
          top-0
          z-30
          h-[7px]
          bg-[#39B99A]
        "
      />


      {/* =================================
          PRODUCT IMAGE AREA
      ================================== */}

      <div
        className="
          relative
          mt-[7px]
          aspect-square
          overflow-hidden
          rounded-t-[18px]
          bg-[#F7FAF8]
        "
      >

        {/* =================================
            NEW / SALE BADGE
        ================================== */}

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
              delay: index * 0.1 + 0.2,
            }}
            className="
              absolute
              left-3
              top-3
              z-20
              rounded-md
              bg-white
              px-2.5
              py-1
              text-[10px]
              font-bold
              uppercase
              tracking-wide
              text-[#15906F]
              shadow-[0_3px_10px_rgba(0,0,0,0.10)]
            "
          >
            {product.badge}
          </motion.span>
        )}


        {/* =================================
            DISCOUNT BADGE
        ================================== */}

        {discountPercentage > 0 && (
          <div
            className="
              absolute
              right-3
              top-3
              z-20
              flex
              h-[50px]
              w-[50px]
              flex-col
              items-center
              justify-center
              rounded-full
              border
              border-[#D8E8DE]
              bg-white
              text-center
              text-[#075B3A]
              shadow-[0_4px_14px_rgba(0,0,0,0.12)]
              transition-transform
              duration-300
              group-hover:scale-105
            "
          >
            <span className="text-[10px] font-bold leading-none">
              {discountPercentage}%
            </span>

            <span className="mt-1 text-[8px] font-bold uppercase leading-none">
              OFF
            </span>
          </div>
        )}


        {/* =================================
            PRODUCT IMAGE + HOVER IMAGE
        ================================== */}

        <Link
          href={`/shop/products/${product.slug}`}
          className="absolute inset-0 z-10 block"
        >

          {/* FIRST IMAGE */}

          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="
              (max-width: 640px) 100vw,
              (max-width: 1024px) 50vw,
              25vw
            "
            className="
              object-contain
              p-5
              opacity-100
              transition-all
              duration-500
              ease-out
              group-hover:scale-[1.035]
              group-hover:opacity-0
            "
          />


          {/* HOVER IMAGE */}

          {product.hoverImage && (
            <Image
              src={product.hoverImage}
              alt={`${product.name} alternate view`}
              fill
              sizes="
                (max-width: 640px) 100vw,
                (max-width: 1024px) 50vw,
                25vw
              "
              className="
                object-contain
                p-5
                opacity-0
                transition-all
                duration-500
                ease-out
                group-hover:scale-[1.035]
                group-hover:opacity-100
              "
            />
          )}

        </Link>


        {/* =================================
            WISHLIST
        ================================== */}

        <button
  type="button"
 onClick={() => {
  const savedWishlist = JSON.parse(
    localStorage.getItem("wishlist") || "[]"
  );

  if (isWishlisted) {
    // REMOVE
    const updatedWishlist = savedWishlist.filter(
      (item) => item.slug !== product.slug
    );

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    setIsWishlisted(false);
  } else {
    // ADD
    const alreadyAdded = savedWishlist.some(
      (item) => item.slug === product.slug
    );

    if (!alreadyAdded) {
      const updatedWishlist = [
        ...savedWishlist,
        product,
      ];

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      );
    }

    setIsWishlisted(true);
  }

  window.dispatchEvent(
    new Event("wishlist-updated")
  );
}}

  aria-label={`Add ${product.name} to wishlist`}
  className={`
  absolute
  bottom-3
  right-3
  z-30
  flex
  h-9
  w-9
  items-center
  justify-center
  rounded-full
  border
  shadow-[0_4px_14px_rgba(0,0,0,0.12)]
  transition-all
  duration-300
  hover:scale-110
  ${
    isWishlisted
      ? "border-[#075B3A] bg-[#075B3A] text-white"
      : "border-[#D8E8DE] bg-white text-[#075B3A] hover:bg-[#075B3A] hover:text-white"
  }
`}
>

<Heart
  size={16}
  strokeWidth={1.8}
  fill={isWishlisted ? "currentColor" : "none"}
/>

</button>
      </div>


      {/* =================================
          PRODUCT CONTENT
      ================================== */}

      <div className="px-4 pb-4 pt-4">

        {/* PRODUCT NAME */}

        <motion.h3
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
            delay: index * 0.1 + 0.3,
          }}
          className="
            min-h-[42px]
            text-[13px]
            font-semibold
            leading-5
            text-[#075B3A]
          "
        >
          {product.name}
        </motion.h3>


        {/* SMALL GOLD DIVIDER */}

        <div className="my-2 flex justify-start">
          <span className="h-[2px] w-7 rounded-full bg-[#C9A24D]" />
        </div>


        {/* =================================
            PRICE
        ================================== */}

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
            delay: index * 0.1 + 0.4,
          }}
          className="
            flex
            items-center
            gap-2
          "
        >

          {/* SALE PRICE */}

          <span className="text-lg font-bold text-[#075B3A]">
            ₹{salePrice.toFixed(2)}
          </span>


          {/* ORIGINAL PRICE */}

          {originalPrice > 0 && (
            <span
              className="
                text-[11px]
                text-[#8A948F]
                line-through
              "
            >
              ₹{originalPrice.toFixed(2)}
            </span>
          )}

        </motion.div>


        {/* =================================
            ACTION AREA
        ================================== */}
<div
  className="
    mt-4
    grid
    grid-cols-2
    items-center
    border-t
    border-[#E5EEE8]
    pt-3
  "
>
  {/* ADD TO CART */}

<div className="flex justify-start">
  <AddToCartButton
    product={product}
    variant="card"
  />
</div>

  {/* BUY NOW */}
<Link
  href={`/shop/products/${product.slug}`}
  className="
    flex
    h-[32px]
    w-[125px]
    items-center
    justify-center
    gap-1.5
    rounded-[6px]
    px-3
    py-2
    text-[10px]
    font-medium
    text-[#15906F]
    transition-all
    duration-300
    hover:bg-[#EAF6EC]
    hover:text-[#075B3A]
  "
>
  <Zap
    size={13}
    strokeWidth={1.7}
  />

  <span>
    Buy Now
  </span>
</Link>

</div>
      </div>

    </motion.article>
  );
}