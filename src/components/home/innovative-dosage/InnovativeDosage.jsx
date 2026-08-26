"use client";

import Link from "next/link";

const dosageForms = [
  {
    id: 1,
    title: "TRANSDERMAL PATCHES",

    description:
      "Molecular-tuned with our world leading patented transdermal VIOPATCH technology to enhance pain relief and improve skin absorption with better efficacy and longer-lasting relief.",

    image: [
      // Default / Colorless Image
      "https://static.wixstatic.com/media/2a37a4_346b8626461a495bb7ad3d21b7f7e959~mv2.jpg/v1/fill/w_252,h_331,fp_0.49_0.41,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1%20(1).jpg",

      // Hover / Colorful Image
      "https://static.wixstatic.com/media/2a37a4_2ab23f3769734b3a97d19ede9c4899d5~mv2.jpg/v1/fill/w_252,h_284,fp_0.49_0.41,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1%20hover.jpg",
    ],

    icon: "▣",
    href: "/shop/products/viopatch-feminine-pain-relief-patch-10ct"
  },

  {
    id: 2,
    title: "NUTRACEUTICALS",

    description:
      "Our product development follows a holistic approach to your wellness by harnessing natural plant extracts and nutritional ingredients.",

    image: [
      // Default / Colorless Image
      "https://static.wixstatic.com/media/2a37a4_0f5c5707861f404fa0618c807f825ae4~mv2.jpg/v1/fill/w_252,h_331,fp_0.61_0.41,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2.jpg",

      // Hover / Colorful Image
      "https://static.wixstatic.com/media/2a37a4_8b631ae2aa764271a168a609bb4a8ac0~mv2.jpg/v1/fill/w_252,h_284,fp_0.61_0.41,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2%20hover.jpg",
    ],

    icon: "✧",
    href: "/shop/products/Vittum-Omega-3-Salmon-Fish-Oil",
  },

  {
    id: 3,
    title: "THERAPEUTIC OILS",

    description:
      "We use cutting-edge manufacturing and analytical methodology to provide unique solutions for everyday health and wellness concerns.",

    image: [
      // Default / Colorless Image
      "https://static.wixstatic.com/media/2a37a4_2554392d3e5f4e2297695d0b77c19cb9~mv2.jpg/v1/fill/w_252,h_331,fp_0.48_0.37,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/3.jpg",

      // Hover / Colorful Image
      "https://static.wixstatic.com/media/2a37a4_8d4f7ed47abe48e4a370c02cfbf68c5f~mv2.jpg/v1/fill/w_252,h_284,fp_0.48_0.37,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/3%20hover.jpg",
    ],

    icon: "◉",
    href: "/shop/products/rhuval-oil-joint-pain-relief-oil",
  },
];

export default function InnovativeDosage() {
  return (
    <section
      className="
        w-full
        bg-transparent
        px-5
        py-14
        md:px-8
        md:py-16
        lg:px-14
        lg:py-20
      "
    >
      <div className="mx-auto max-w-[1200px]">

        {/* =====================================================
            SECTION HEADING
        ====================================================== */}

        <div className="mb-9 text-center md:mb-11">

          {/* GOLD LINES */}

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C9A24D]" />

            <span
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.22em]
                text-[#367968]
              "
            >
              Our Approach
            </span>

            <span className="h-px w-10 bg-[#C9A24D]" />
          </div>

          {/* HEADING */}

          <h2
            className="
              text-2xl
              font-medium
              tracking-tight
              text-[#075B3A]
              md:text-3xl
              lg:text-[32px]
            "
          >
            Innovative Dosage Forms for your Health & Wellness
          </h2>
        </div>


        {/* =====================================================
            DOSAGE FORM CARDS
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-6
            md:grid-cols-3
          "
        >

          {dosageForms.map((item) => (

            <article
              key={item.id}
              className="
                group
                relative
                h-[480px]
                overflow-hidden
                rounded-[24px]
                border
                border-white/60
                bg-[#EEF3F0]
                shadow-[0_12px_35px_rgba(7,91,58,0.10)]
                transition-all
                duration-500
                hover:-translate-y-2
                hover:shadow-[0_20px_45px_rgba(7,91,58,0.18)]
                md:h-[500px]
                lg:h-[520px]
              "
            >

              {/* =================================================
                  DEFAULT IMAGE
              ================================================== */}

              <img
                src={item.image[0]}
                alt={item.title}
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                  object-center
                  opacity-100
                  transition-all
                  duration-700
                  ease-out
                  group-hover:scale-105
                  group-hover:opacity-0
                "
              />


              {/* =================================================
                  COLORFUL HOVER IMAGE
              ================================================== */}

              <img
                src={item.image[1]}
                alt={`${item.title} colorful`}
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                  object-center
                  opacity-0
                  scale-100
                  transition-all
                  duration-700
                  ease-out
                  group-hover:scale-105
                  group-hover:opacity-100
                "
              />


              {/* =================================================
                  TOP IMAGE OVERLAY
              ================================================== */}

              <div
                className="
                  absolute
                  inset-0
                  bg-black/[0.03]
                  transition-all
                  duration-500
                  group-hover:bg-black/[0.06]
                "
              />


              {/* =================================================
                  BOTTOM GRADIENT
              ================================================== */}

              <div
                className="
                  absolute
                  inset-x-0
                  bottom-0
                  z-[2]
                  h-[65%]
                  bg-gradient-to-t
                  from-[#10251E]
                  via-[#10251E]/85
                  to-transparent
                  opacity-95
                "
              />


              {/* =================================================
                  TOP RIGHT ICON
              ================================================== */}

              <div
                className="
                  absolute
                  right-4
                  top-4
                  z-10
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-[8px]
                  border
                  border-white/30
                  bg-[#087B68]
                  text-[18px]
                  text-white
                  shadow-[0_6px_18px_rgba(0,0,0,0.18)]
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  group-hover:scale-110
                  group-hover:bg-[#075B3A]
                "
              >
                {item.icon}
              </div>


              {/* =================================================
                  CONTENT
              ================================================== */}

              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  right-0
                  z-10
                  p-5
                  sm:p-6
                "
              >

                {/* TITLE */}

                <h3
                  className="
                    text-[22px]
                    font-medium
                    leading-tight
                    tracking-[-0.02em]
                    text-white
                    sm:text-[25px]
                  "
                >
                  {item.title}
                </h3>


                {/* DESCRIPTION */}

                <p
                  className="
                    mt-3
                    max-w-[430px]
                    text-[12px]
                    leading-[1.65]
                    text-white/90
                    sm:text-[13px]
                  "
                >
                  {item.description}
                </p>


                {/* =================================================
                    EXPLORE BUTTON
                ================================================== */}

                <div className="mt-5 flex justify-end">

                  <Link
                    href={item.href}
                    className="
                      group/explore
                      inline-flex
                      items-center
                      gap-3
                      rounded-full
                      border
                      border-[#55BBA5]
                      bg-[#087B68]/90
                      px-5
                      py-2.5
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-[0.16em]
                      text-white
                      shadow-[0_5px_15px_rgba(0,0,0,0.15)]
                      backdrop-blur-sm
                      transition-all
                      duration-300
                      hover:border-white/70
                      hover:bg-[#075B3A]
                      hover:shadow-[0_8px_20px_rgba(0,0,0,0.20)]
                    "
                  >
                    <span>
                      Explore
                    </span>

                    <span
                      className="
                        text-[17px]
                        leading-none
                        transition-transform
                        duration-300
                        group-hover/explore:translate-x-1
                      "
                    >
                      →
                    </span>
                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}