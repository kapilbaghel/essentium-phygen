"use client";

import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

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
  "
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

        {sortedProducts.map((product, index) => (
  <ProductCard
    key={product.id || product.slug}
    product={product}
    isSectionVisible={true}
    index={index}
  />
))}

      </div>

    </section>
  );
}