"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Zap } from "lucide-react";

export default function ProductCard({ product }) {
  const firstImage = product.images?.[0] || "";
  const secondImage = product.images?.[1] || firstImage;

  // Calculate discount automatically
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

  return (
    <article
      className="
        group
        relative
        w-full
        overflow-hidden
        rounded-[18px]
        border
        border-white/70
        bg-[#087F5B]
        p-[8px]
        shadow-[0_5px_18px_rgba(0,80,50,0.12)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[0_12px_28px_rgba(0,80,50,0.18)]
      "
    >

      {/* =========================================
          SALE BADGE
      ========================================== */}

      {product.badge && (
        <span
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
        </span>
      )}

     {/* =========================================
    DISCOUNT BADGE
========================================= */}

{discountPercentage > 0 && (
  <span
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
  </span>
)}


      {/* =========================================
    INNER IMAGE CARD
========================================= */}

<div
  className="
    relative
    aspect-square
    rounded-[30%]
    bg-[#D5EBE3]
  "
>

  {/* =====================================
      IMAGE CLIPPING WRAPPER
  ====================================== */}

  <div
    className="
      absolute
      inset-0
      overflow-hidden
      rounded-[30%]
    "
  >

    {/* PRODUCT LINK / IMAGES */}

    <Link
      href={`/shop/products/${product.slug}`}
      className="
        absolute
        inset-0
        z-10
        block
      "
    >

      {/* FIRST IMAGE */}

      <img
        src={firstImage}
        alt={product.name}
        className="
          absolute
          inset-0
          h-full
          w-full
          object-contain
          p-[10px]
          opacity-100
          transition-all
          duration-500
          ease-out
          group-hover:scale-[1.04]
          group-hover:opacity-0
        "
      />

      {/* SECOND IMAGE */}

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
          group-hover:scale-[1.04]
          group-hover:opacity-100
        "
      />

    </Link>

  </div>


  {/* =====================================
      HEART / WISHLIST
      OUTSIDE CLIPPING WRAPPER
  ====================================== */}

  <button
    type="button"
    aria-label={`Add ${product.name} to wishlist`}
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
      opacity-100
      transition-all
      duration-300
      hover:scale-110
      hover:bg-[#087F5B]
      hover:text-white
    "
  >
    <Heart
      size={15}
      strokeWidth={2}
      className="block"
    />
  </button>

</div>


      {/* =========================================
          PRODUCT CONTENT
      ========================================== */}

      <div
        className="
          px-[8px]
          pb-[7px]
          pt-[8px]
          text-center
        "
      >

        {/* PRODUCT NAME */}

        <h3
          className="
            flex
            min-h-[35px]
            items-center
            justify-center
            text-[11px]
            font-semibold
            leading-[1.35]
            text-white
            sm:text-[12px]
          "
        >
          {product.name}
        </h3>


        {/* DIVIDER */}

        <span
          className="
            mx-auto
            my-[6px]
            block
            h-[1px]
            w-[21px]
            bg-white/80
          "
        />


        {/* =====================================
            PRICE
        ====================================== */}

        <div
          className="
            flex
            items-center
            justify-center
            gap-[8px]
            whitespace-nowrap
          "
        >

          <span
            className="
              text-[15px]
              font-bold
              text-white
              sm:text-[16px]
            "
          >
            {product.price}
          </span>

          <span
            className="
              text-[8px]
              text-white/75
              line-through
              sm:text-[9px]
            "
          >
            {product.oldPrice}
          </span>

        </div>


       {/* =====================================
    ACTION BUTTONS
===================================== */}

<div className="mt-[8px] flex w-full gap-[6px]">

  {/* ADD TO CART */}

  <button
    type="button"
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
  </button>


  {/* BUY NOW */}

  <Link
    href={`/shop/products/${product.slug}`}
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
    <Zap
      size={11}
      strokeWidth={2}
    />

    <span>
      Buy Now
    </span>
  </Link>

</div>

      </div>

    </article>
  );
}