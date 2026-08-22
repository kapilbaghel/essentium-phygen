"use client";

import { useState } from "react";
import Link from "next/link";
export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);

  const firstImage = product.images?.[0] || "";
  const secondImage = product.images?.[1] || firstImage;

  return (
    <article className="group w-full">

      {/* =====================================================
          PRODUCT IMAGE
      ====================================================== */}

      <div
        className="relative h-[320px] overflow-hidden bg-[#F5F7F5]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >

        {/* BADGE */}

        {product.badge && (
          <span className="absolute left-3 top-3 z-20 bg-[#367968] px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}


        {/* IMAGE 1 */}

   <Link
  href={`/shop/products/${product.slug}`}
  className="absolute inset-0 z-10 block"
>
  {/* IMAGE 1 */}
  <img
    src={firstImage}
    alt={product.name}
    className={`absolute inset-0 h-full w-full object-contain p-5 transition-all duration-500 ${
      isHovered
        ? "scale-105 opacity-0"
        : "scale-100 opacity-100"
    }`}
  />

  {/* IMAGE 2 */}
  <img
    src={secondImage}
    alt={`${product.name} alternate view`}
    className={`absolute inset-0 h-full w-full object-contain p-5 transition-all duration-500 ${
      isHovered
        ? "scale-105 opacity-100"
        : "scale-100 opacity-0"
    }`}
  />
</Link>


        {/* =================================================
            QUICK VIEW
        ================================================== */}

        <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-full bg-white/95 py-3 text-center backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">

          <button
            type="button"
            className="text-xs font-medium uppercase tracking-[0.14em] text-[#075B3A] transition-colors duration-300 hover:text-[#C9A24D]"
          >
            Quick View
          </button>

        </div>

      </div>


      {/* =====================================================
          PRODUCT INFORMATION
      ====================================================== */}

      <div className="pt-5">

        {/* PRODUCT NAME */}

        <h3 className="min-h-[48px] text-[15px] font-medium leading-6 text-[#26352D]">
          {product.name}
        </h3>


        {/* PRICE */}

        <div className="mt-2 flex items-center gap-2">

          <span className="text-sm text-[#777777] line-through">
            {product.oldPrice}
          </span>

          <span className="text-sm font-semibold text-[#367968]">
            {product.price}
          </span>

        </div>

      </div>

    </article>
  );
}