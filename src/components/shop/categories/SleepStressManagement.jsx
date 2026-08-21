"use client";

import Image from "next/image";
import {
  HeartPulse,
  Atom,
  Sprout,
} from "lucide-react";

export default function SleepStressManagement() {
  return (
    <section className="relative w-full overflow-hidden bg-[#079FBE]">

      {/* =========================
          HERO CONTAINER
      ========================== */}
      <div className="relative min-h-[300px] w-full lg:min-h-[360px]">


        {/* =========================
            RIGHT SIDE IMAGE
        ========================== */}

        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">

          <Image
            src="https://static.wixstatic.com/media/2a37a4_37b121509ee74b49a1b9567f1d1b744f~mv2.jpg/v1/fit/w_1472,h_828,q_90,enc_avif,quality_auto/2a37a4_37b121509ee74b49a1b9567f1d1b744f~mv2.jpg"
            alt="Sleep and Stress Management"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-right"
          />

          {/* BLUE BLEND */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-[#079FBE] via-[#079FBE]/70 to-transparent" />

        </div>


        {/* =========================
            LEFT CONTENT
        ========================== */}

        <div className="relative z-10 flex min-h-[300px] items-center lg:min-h-[360px]">

          <div className="w-[68%] px-6 py-8 sm:px-10 lg:px-16 xl:px-20">


            {/* HEADING */}

            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[50px]">
              SLEEP &amp; STRESS MANAGEMENT
            </h1>


            {/* SUBTITLE */}

            <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white sm:text-base">
              GET QUALITY SLEEP AND WAKE-UP FRESH
            </p>


            {/* =========================
                FEATURES
            ========================== */}

            <div className="mt-7 space-y-3">


              {/* VITAMINS */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                  <HeartPulse
                    size={23}
                    strokeWidth={1.5}
                    className="text-[#527A79]"
                  />

                </div>

                <span className="text-lg font-bold uppercase tracking-wide text-white">
                  VITAMINS
                </span>

              </div>


              {/* MINERALS */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                  <Atom
                    size={23}
                    strokeWidth={1.5}
                    className="text-[#527A79]"
                  />

                </div>

                <span className="text-lg font-bold uppercase tracking-wide text-white">
                  MINERALS
                </span>

              </div>


              {/* HERBAL STRESS BUSTERS */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                  <Sprout
                    size={23}
                    strokeWidth={1.5}
                    className="text-[#527A79]"
                  />

                </div>

                <span className="text-lg font-bold uppercase tracking-wide text-white">
                  HERBAL STRESS BUSTERS
                </span>

              </div>


            </div>

          </div>

        </div>

      </div>

    </section>
  );
}