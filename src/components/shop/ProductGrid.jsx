"use client";

import Link from "next/link";
import { ChevronDown, Heart } from "lucide-react";
import { useMemo, useState } from "react";

export default function ProductGrid({ products = [] }) {
  const [sortOpen, setSortOpen] = useState(false);
  const [sortValue, setSortValue] = useState("Sort by");

  const handleSort = (value) => {
    setSortValue(value);
    setSortOpen(false);
  };

  /* =====================================================
     SORT PRODUCTS
  ====================================================== */

  const sortedProducts = useMemo(() => {
    const sorted = [...products];

    switch (sortValue) {
      case "Newest":
        return sorted.reverse();

      case "Price (low to high)":
        return sorted.sort(
          (a, b) => Number(a.salePrice) - Number(b.salePrice)
        );

      case "Price (high to low)":
        return sorted.sort(
          (a, b) => Number(b.salePrice) - Number(a.salePrice)
        );

      case "Name A-Z":
        return sorted.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

      case "Name Z-A":
        return sorted.sort((a, b) =>
          b.name.localeCompare(a.name)
        );

      default:
        return sorted;
    }
  }, [products, sortValue]);

  return (
    <section
      className="
        w-full
        min-h-screen
        bg-cover
        bg-center
        bg-repeat
      "
      style={{
        backgroundImage: "url('/images/website-background.png')",
      }}
    >

      {/* =====================================================
          TOP SORT AREA
      ====================================================== */}

      <div
        className="
          mx-auto
          flex
          max-w-[1230px]
          justify-end
          px-5
          pt-5
          sm:px-8
          lg:px-0
        "
      >

        <div className="relative w-[150px] sm:w-[170px]">

          {/* SORT BUTTON */}

          <button
            type="button"
            onClick={() => setSortOpen((prev) => !prev)}
            className="
              flex
              h-[36px]
              w-full
              items-center
              justify-between
              rounded-[5px]
              border-[1.5px]
              border-[#173F8A]
              bg-white/95
              px-3
              text-[13px]
              font-medium
              text-[#173F8A]
              shadow-[0_2px_8px_rgba(23,63,138,0.08)]
              transition-all
              duration-200
              hover:bg-[#F5FAFF]
            "
          >

            <span>
              {sortValue}
            </span>

            <ChevronDown
              size={17}
              strokeWidth={1.8}
              className={`
                transition-transform
                duration-200
                ${sortOpen ? "rotate-180" : ""}
              `}
            />

          </button>


          {/* SORT OPTIONS */}

          {sortOpen && (
            <div
              className="
                absolute
                right-0
                top-[41px]
                z-[300]
                w-full
                overflow-hidden
                rounded-[5px]
                border
                border-[#173F8A]
                bg-white
                shadow-[0_8px_20px_rgba(23,63,138,0.15)]
              "
            >

              {[
                "Sort by",
                "Newest",
                "Price (low to high)",
                "Price (high to low)",
                "Name A-Z",
                "Name Z-A",
              ].map((option) => (

                <button
                  key={option}
                  type="button"
                  onClick={() => handleSort(option)}
                  className="
                    block
                    w-full
                    px-4
                    py-2.5
                    text-left
                    text-[12px]
                    text-[#173F8A]
                    transition-colors
                    duration-200
                    hover:bg-[#EAF7FA]
                  "
                >
                  {option}
                </button>

              ))}

            </div>
          )}

        </div>

      </div>


      {/* =====================================================
          PRODUCT GRID
      ====================================================== */}

      <div
        className="
          mx-auto
          grid
          max-w-[1230px]
          grid-cols-1
          gap-x-5
          gap-y-5
          px-5
          pb-16
          pt-5
          sm:grid-cols-2
          sm:px-8
          lg:grid-cols-4
          lg:px-0
        "
      >

        {sortedProducts.map((product) => {

          /* =========================================
             PRICES
          ========================================== */

          const salePrice = Number(
            product.salePrice || product.price || 0
          );

          const originalPrice = Number(
            product.originalPrice ||
              product.oldPrice ||
              0
          );


          /* =========================================
             DISCOUNT %
          ========================================== */

          const discountPercentage =
            originalPrice > salePrice
              ? Math.round(
                  ((originalPrice - salePrice) /
                    originalPrice) *
                    100
                )
              : 0;


          return (

            <article
              key={product.id}
              className="
                group
                relative
                w-full
                overflow-hidden
                rounded-[16px]
                border-[1.5px]
                border-[#173F8A]
                bg-[#E6F7F9]
                p-[7px]
                shadow-[0_4px_14px_rgba(23,63,138,0.10)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_10px_25px_rgba(23,63,138,0.18)]
              "
            >

              {/* =================================================
                  NEW / SALE BADGE
              ================================================== */}

              {product.badge && (

                <span
                  className="
                    absolute
                    left-[13px]
                    top-[13px]
                    z-[100]
                    rounded-[5px]
                    border
                    border-[#D8E4EA]
                    bg-white
                    px-[8px]
                    py-[4px]
                    text-[8px]
                    font-bold
                    uppercase
                    tracking-wide
                    text-[#173F8A]
                    shadow-[0_2px_7px_rgba(0,0,0,0.12)]
                  "
                >
                  {product.badge}
                </span>

              )}


              {/* =================================================
                  DISCOUNT BADGE
              ================================================== */}

              {discountPercentage > 0 && (

                <div
                  className="
                    absolute
                    right-[13px]
                    top-[13px]
                    z-[100]
                    flex
                    h-[47px]
                    w-[47px]
                    flex-col
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#D7E4E8]
                    bg-white
                    text-center
                    text-[#173F8A]
                    shadow-[0_3px_10px_rgba(0,0,0,0.15)]
                    transition-transform
                    duration-300
                    group-hover:scale-105
                  "
                >

                  <span
                    className="
                      text-[10px]
                      font-bold
                      leading-none
                    "
                  >
                    {discountPercentage}%
                  </span>

                  <span
                    className="
                      mt-[3px]
                      text-[7px]
                      font-bold
                      uppercase
                      leading-none
                    "
                  >
                    OFF
                  </span>

                </div>

              )}


              {/* =================================================
                  PRODUCT IMAGE AREA
              ================================================== */}

              <div
                className="
                  relative
                  aspect-square
                  overflow-hidden
                  rounded-[25%]
                  bg-[#D8F0F2]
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

                  {/* FIRST IMAGE */}

                  <img
                    src={product.image}
                    alt={product.name}
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-contain
                      p-[9px]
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

                    <img
                      src={product.hoverImage}
                      alt={`${product.name} alternate view`}
                      className="
                        absolute
                        inset-0
                        h-full
                        w-full
                        object-contain
                        p-[9px]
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


                {/* =================================================
                    WISHLIST HEART
                ================================================== */}

                <button
                  type="button"
                  aria-label={`Add ${product.name} to wishlist`}
                  className="
                    absolute
                    bottom-[9px]
                    right-[9px]
                    z-[100]
                    flex
                    h-[29px]
                    w-[29px]
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#D4E1E8]
                    bg-white
                    text-[#173F8A]
                    shadow-[0_3px_9px_rgba(0,0,0,0.16)]
                    transition-all
                    duration-300
                    hover:scale-110
                    hover:bg-[#173F8A]
                    hover:text-white
                  "
                >

                  <Heart
                    size={14}
                    strokeWidth={1.8}
                  />

                </button>

              </div>


              {/* =================================================
                  PRODUCT CONTENT
              ================================================== */}

              <div
                className="
                  px-[7px]
                  pb-[8px]
                  pt-[8px]
                  text-center
                "
              >

                {/* PRODUCT NAME */}

                <Link
                  href={`/shop/products/${product.slug}`}
                  className="
                    flex
                    min-h-[34px]
                    items-center
                    justify-center
                    text-center
                    text-[10px]
                    font-semibold
                    leading-[1.35]
                    text-[#173F8A]
                    transition-colors
                    duration-300
                    hover:text-[#0C2F70]
                    sm:text-[11px]
                  "
                >
                  {product.name}
                </Link>


                {/* SMALL DIVIDER */}

                <span
                  className="
                    mx-auto
                    my-[5px]
                    block
                    h-[1px]
                    w-[20px]
                    bg-[#173F8A]
                  "
                />


                {/* =================================================
                    PRICE
                ================================================== */}

                <div
                  className="
                    flex
                    items-center
                    justify-center
                    gap-[7px]
                    whitespace-nowrap
                  "
                >

                  {/* SALE PRICE */}

                  <span
                    className="
                      text-[14px]
                      font-bold
                      text-[#173F8A]
                      sm:text-[15px]
                    "
                  >
                    ₹{salePrice.toFixed(2)}
                  </span>


                  {/* ORIGINAL PRICE */}

                  {originalPrice > 0 && (

                    <span
                      className="
                        text-[8px]
                        text-[#49648F]
                        line-through
                        sm:text-[9px]
                      "
                    >
                      ₹{originalPrice.toFixed(2)}
                    </span>

                  )}

                </div>

              </div>

            </article>

          );

        })}

      </div>

    </section>
  );
}