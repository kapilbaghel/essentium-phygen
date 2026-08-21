"use client";

import Image from "next/image";
import {
  Square,
  Droplets,
  Pill,
} from "lucide-react";

export default function PainManagement() {
  return (
    <section className="relative w-full overflow-hidden bg-[#079FE8]">

      {/* HERO HEIGHT */}
      <div className="relative min-h-[300px] w-full lg:min-h-[330px]">

        {/* =========================
            RIGHT SIDE IMAGE
        ========================== */}

        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">

          <Image
            src="https://static.wixstatic.com/media/2a37a4_2062190176b343ac9b633be3c1e0f5d1~mv2.jpg/v1/fit/w_1471,h_827,q_90,enc_avif,quality_auto/2a37a4_2062190176b343ac9b633be3c1e0f5d1~mv2.jpg"
            alt="Pain Management"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-[right_top]"
          />

          {/* BLUE → IMAGE BLEND */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-[#079FE8] via-[#079FE8]/60 to-transparent" />

        </div>


        {/* =========================
            LEFT CONTENT
        ========================== */}

        <div className="relative z-10 flex min-h-[300px] items-center lg:min-h-[330px]">

          <div className="w-[70%] px-6 py-8 sm:px-10 lg:px-16 xl:px-20">

            {/* HEADING */}

            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-[#30383A] sm:text-5xl lg:text-[50px]">
              PAIN MANAGEMENT
            </h1>


            {/* SUBTITLE */}

            <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-[#30383A] sm:text-base">
              RELIEF, MOBILITY &amp; PROTECTION FOR YOUR JOINTS &amp; MUSCLES
            </p>


            {/* =========================
                FEATURES
            ========================== */}

            <div className="mt-6 space-y-3">


              {/* FEATURE 1 */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                  <Square
                    size={24}
                    strokeWidth={1.5}
                    className="text-[#527A79]"
                  />

                </div>

                <span className="text-base font-bold uppercase tracking-wide text-[#30383A] sm:text-lg">
                  TRANSDERMAL PATCHES
                </span>

              </div>


              {/* FEATURE 2 */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                  <Droplets
                    size={24}
                    strokeWidth={1.5}
                    className="text-[#527A79]"
                  />

                </div>

                <span className="text-base font-bold uppercase tracking-wide text-[#30383A] sm:text-lg">
                  THERAPEUTIC OILS
                </span>

              </div>


              {/* FEATURE 3 */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                  <Pill
                    size={24}
                    strokeWidth={1.5}
                    className="text-[#527A79]"
                  />

                </div>

                <span className="text-base font-bold uppercase tracking-wide text-[#30383A] sm:text-lg">
                  ORAL SUPPLEMENTS
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}