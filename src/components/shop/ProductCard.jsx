"use client";

import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
 

  return (
    <article className="group w-full bg-white">

      {/* =========================
          PRODUCT IMAGE
      ========================== */}
      <div className="relative aspect-square overflow-hidden bg-white">

        {/* SALE / NEW BADGE */}
        {product.badge && (
          <span className="absolute left-0 top-0 z-20 bg-[#4C8074] px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}

        {/* PRODUCT IMAGE */}
    {/* PRODUCT IMAGE */}

<Link
  href={`/shop/products/${product.slug}`}
  className="block h-full w-full"
>
  <Image
    src={product.image}
    alt={product.name}
    fill
    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
    className="object-contain transition-transform duration-500 group-hover:scale-105"
  />
</Link>

      </div>

      {/* =========================
          PRODUCT INFORMATION
      ========================== */}
      <div className="pt-5">

        {/* PRODUCT NAME */}
        <h3 className="text-sm font-normal leading-6 text-[#171717]">
          {product.name}
        </h3>

        {/* PRICE */}
        <div className="mt-1 flex items-center gap-1.5">

          {/* ORIGINAL PRICE */}
          <span className="text-sm text-[#555555] line-through">
            ₹{product.originalPrice.toFixed(2)}
          </span>

          {/* SALE PRICE */}
          <span className="text-sm font-semibold text-[#171717]">
            ₹{product.salePrice.toFixed(2)}
          </span>

        </div>

      </div>

    </article>
  );
}