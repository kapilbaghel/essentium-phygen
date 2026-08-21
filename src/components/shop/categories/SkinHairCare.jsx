"use client";

import Image from "next/image";

export default function SkinHairCare() {
  return (
    <section className="relative w-full overflow-hidden bg-[#079FE8]">
      <div className="relative min-h-[300px] w-full lg:min-h-[330px]">

        {/* =========================
            RIGHT SIDE IMAGE
        ========================== */}

        <div className="absolute inset-y-0 right-0 w-[58%] overflow-hidden">
          <Image
            src="https://static.wixstatic.com/media/2a37a4_bf3f462f14834a79b36818157eb6d1e1~mv2.jpg/v1/fit/w_1472,h_828,q_90,enc_avif,quality_auto/2a37a4_bf3f462f14834a79b36818157eb6d1e1~mv2.jpg"
            alt="Functional Skin Care"
            fill
            priority
            sizes="58vw"
          className="object-cover object-[right_top]"
          />

          {/* Blue Blend */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#079FE8] via-[#079FE8]/40 to-transparent" />
        </div>


        {/* =========================
            LEFT BLUE CONTENT
        ========================== */}

        <div className="relative z-10 flex min-h-[300px] items-center lg:min-h-[330px]">

          <div className="w-[65%] px-8 py-8 sm:px-10 lg:px-16 xl:px-20">

            {/* Heading */}

            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              FUNCTIONAL SKIN CARE
            </h1>


            {/* Subtitle */}

            <p className="mt-3 text-base font-semibold uppercase tracking-wide text-white sm:text-lg">
              FOR YOUR HEALTHY GLOWING SKIN
            </p>


            {/* =========================
                FEATURES
            ========================== */}

            <div className="mt-6 space-y-3">

              {/* Feature 1 */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-6 w-6 text-[#0877C9]"
                  >
                    <path
                      d="M7 17L17 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    <path
                      d="M8.5 6.5L10 5L19 14L17.5 15.5L8.5 6.5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />

                    <path
                      d="M5 19L8 16"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <span className="text-sm font-bold uppercase tracking-wide text-white sm:text-base lg:text-lg">
                  ANTI-AGEING SERUMS &amp; CREAMS
                </span>

              </div>


              {/* Feature 2 */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-6 w-6 text-[#0877C9]"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <path
                      d="M12 2V5M12 19V22M2 12H5M19 12H22"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <span className="text-sm font-bold uppercase tracking-wide text-white sm:text-base lg:text-lg">
                  SUN PROTECTION CREAMS
                </span>

              </div>


              {/* Feature 3 */}

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-6 w-6 text-[#0877C9]"
                  >
                    <circle
                      cx="12"
                      cy="10"
                      r="5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <path
                      d="M8 15.5C6.5 17 6 19 6 21"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />

                    <path
                      d="M16 15.5C17.5 17 18 19 18 21"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />

                    <path
                      d="M9 9.5H15M10 12H14"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <span className="text-sm font-bold uppercase tracking-wide text-white sm:text-base lg:text-lg">
                  CLEANSERS FOR SKIN &amp; HAIR
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}