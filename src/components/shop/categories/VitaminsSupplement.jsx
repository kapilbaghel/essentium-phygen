"use client";

import Image from "next/image";
import {
  Atom,
  FlaskConical,
  Sprout,
} from "lucide-react";

export default function VitaminsSupplement() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F58A00]">
      <div className="relative min-h-[320px] w-full lg:min-h-[350px]">

        {/* RIGHT IMAGE */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[55%]">

          <Image
  src="https://static.wixstatic.com/media/2a37a4_64b0b000879542619b161278472eb676~mv2.jpg/v1/fit/w_950,h_534,q_90,enc_avif,quality_auto/2a37a4_64b0b000879542619b161278472eb676~mv2.jpg"
  alt="Active Daily Nutrition"
  fill
  priority
  sizes="(max-width: 1024px) 100vw, 55vw"
  className="object-cover object-[center_5%]"
/>

          {/* IMAGE BLEND */}
          <div className="absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-[#F58A00] via-[#F58A00]/80 to-transparent" />

        </div>

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex min-h-[320px] w-full flex-col justify-center px-6 py-10 sm:px-10 md:px-14 lg:min-h-[350px] lg:w-[60%] lg:px-16">

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[52px]">
            ACTIVE DAILY NUTRITION
          </h1>

          <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white sm:text-base">
            ORAL SUPPLEMENTS FOR YOUR ACTIVE-HEALTHY LIFESTYLE
          </p>

          {/* FEATURES */}
          <div className="mt-7 space-y-3">

            {/* Vitamins & Minerals */}
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white">
                <Atom
                  size={24}
                  strokeWidth={1.5}
                  className="text-[#59696B]"
                />
              </div>

              <span className="text-lg font-semibold text-white sm:text-xl">
                VITAMINS & MINERALS
              </span>
            </div>

            {/* Antioxidants */}
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white">
                <FlaskConical
                  size={24}
                  strokeWidth={1.5}
                  className="text-[#59696B]"
                />
              </div>

              <span className="text-lg font-semibold text-white sm:text-xl">
                ANTIOXIDANTS
              </span>
            </div>

            {/* Herbal Formulations */}
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white">
                <Sprout
                  size={24}
                  strokeWidth={1.5}
                  className="text-[#59696B]"
                />
              </div>

              <span className="text-lg font-semibold text-white sm:text-xl">
                HERBAL FORMULATIONS
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}