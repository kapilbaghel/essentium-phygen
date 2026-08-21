"use client";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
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
    <section className="w-full bg-white">

      {/* =====================================================
          SORT DROPDOWN
      ====================================================== */}

      <div className="mx-auto flex max-w-[1230px] justify-end px-5 pt-8 sm:px-8 lg:px-0">

        <div className="relative w-[200px]">

          {/* SORT BUTTON */}

          <button
            type="button"
            onClick={() => setSortOpen((prev) => !prev)}
            className="flex h-[40px] w-full items-center justify-between border border-[#777] bg-white px-3 text-[16px] text-[#222] transition-colors hover:border-[#333]"
          >
            <span>{sortValue}</span>

            <ChevronDown
              size={19}
              strokeWidth={1.5}
              className={`transition-transform duration-200 ${
                sortOpen ? "rotate-180" : ""
              }`}
            />
          </button>


          {/* SORT OPTIONS */}

          {sortOpen && (
            <div className="absolute right-0 top-[40px] z-50 w-full border border-[#999] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]">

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
                  className="block w-full px-6 py-3 text-left text-[15px] text-[#222] transition-colors hover:bg-[#f4f4f4]"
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

      <div className="mx-auto grid max-w-[1230px] grid-cols-1 gap-x-5 gap-y-10 px-5 pb-20 pt-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-0">

        {sortedProducts.map((product) => (
          <Link
            key={product.id}
            href={`/shop/products/${product.slug}`}
              className="group block min-w-0"
          >

            {/* =================================================
                PRODUCT IMAGE
            ================================================= */}

            <div className="relative aspect-square overflow-hidden bg-[#EEF4F2]">

              {/* SALE BADGE */}

              {product.badge && (
                <span className="absolute left-0 top-0 z-20 bg-[#397568] px-3 py-1 text-sm font-medium text-white">
                  {product.badge}
                </span>
              )}


              {/* IMAGE WRAPPER */}

              <div className="absolute inset-0">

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
                    opacity-100
                    transition-opacity
                    duration-500
                    ease-in-out
                    group-hover:opacity-0
                  "
                />


                {/* SECOND IMAGE — HOVER */}

                {product.hoverImage && (
                  <img
                    src={product.hoverImage}
                    alt=""
                    aria-hidden="true"
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-contain
                      opacity-0
                      transition-opacity
                      duration-500
                      ease-in-out
                      group-hover:opacity-100
                    "
                  />
                )}

              </div>

            </div>


            {/* =================================================
                PRODUCT NAME
            ================================================= */}

            <h3 className="mt-4 text-[16px] leading-6 text-[#222]">
              {product.name}
            </h3>


            {/* =================================================
                PRICE
            ================================================= */}

            <div className="mt-2 flex items-center gap-1 text-[15px]">

              {/* ORIGINAL PRICE */}

              {product.originalPrice !== null &&
                product.originalPrice !== undefined && (
                  <span className="text-[#444] line-through">
                    ₹{Number(product.originalPrice).toFixed(2)}
                  </span>
                )}

              {/* SALE PRICE */}

              <span className="text-[#222]">
                ₹{Number(product.salePrice).toFixed(2)}
              </span>

            </div>

          </Link>
        ))}

      </div>

    </section>
  );
}