"use client";

import Image from "next/image";

export default function ProductCard() {
  const image1 =
    "https://static.wixstatic.com/media/5b5a16_c245949b8dad49828361bfe6b8eca52e~mv2.jpg/v1/fill/w_370,h_370,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/5b5a16_c245949b8dad49828361bfe6b8eca52e~mv2.jpg";

  const image2 =
    "https://static.wixstatic.com/media/5b5a16_fab27062b19444d795a277f4706d8fc2~mv2.jpg/v1/fill/w_370,h_370,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/5b5a16_fab27062b19444d795a277f4706d8fc2~mv2.jpg";

  return (
    <article className="group w-full bg-white">

      {/* =========================
          PRODUCT IMAGE
      ========================== */}

      <div className="relative aspect-square overflow-hidden bg-white">

        {/* NEW BADGE */}

        <span className="absolute left-0 top-0 z-20 bg-[#4C8074] px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white">
          NEW
        </span>


        {/* NORMAL IMAGE */}

        <Image
          src={image1}
          alt="Viopatch Knee Pain Relief Patch 10ct"
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain transition-opacity duration-500 group-hover:opacity-0"
        />


        {/* HOVER IMAGE */}

        <Image
          src={image2}
          alt="Viopatch Knee Pain Relief Patch alternate view"
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

      </div>


      {/* =========================
          PRODUCT INFORMATION
      ========================== */}

      <div className="pt-5">

        {/* PRODUCT NAME */}

        <h3 className="text-sm font-normal leading-6 text-[#171717]">
          Viopatch Knee Pain Relief Patch 10ct
        </h3>


        {/* PRICE */}

        <div className="mt-1 flex items-center gap-1.5">

          {/* ORIGINAL PRICE */}

          <span className="text-sm text-[#555555] line-through">
            ₹600.00
          </span>


          {/* SALE PRICE */}

          <span className="text-sm text-[#171717]">
            ₹450.00
          </span>

        </div>

      </div>

    </article>
  );
}