"use client";

import ProductCard from "@/components/shop/ProductCard";

export default function ProductGrid() {
  return (
    <section className="bg-white px-6 py-12 md:px-10 lg:px-16">

      <div className="mx-auto max-w-[1300px]">

        {/* SORT */}

        <div className="mb-8 flex justify-end">

          <button
            type="button"
            className="flex min-w-[140px] items-center justify-between border border-[#B8B8B8] bg-white px-3 py-2 text-sm text-[#333333]"
          >
            <span>Sort by</span>

            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </button>

        </div>


        {/* PRODUCT GRID */}

        <div className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">

          <ProductCard />

        </div>

      </div>

    </section>
  );
}