"use client";

import Link from "next/link";
import {
  Layers3,
  Pill,
  Droplets,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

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

   icon: Layers3,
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

    icon: Pill,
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

    icon: Droplets,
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
      flex
    h-[580px]
      flex-col
      overflow-hidden
      rounded-[24px]
      border
      border-[#B7D79F]
      bg-[#073F2C]
      shadow-[0_15px_40px_rgba(7,91,58,0.14)]
      transition-all
      duration-500
      hover:-translate-y-1
      hover:shadow-[0_22px_50px_rgba(7,91,58,0.20)]
      md:h-[560px]
      lg:h-[580px]
    "
  >

    {/* =====================================================
        IMAGE AREA
    ====================================================== */}

    <div
      className="
        relative
        h-[54%]
        shrink-0
        overflow-hidden
        bg-[#EEF3F0]
      "
    >

      {/* DEFAULT IMAGE */}

      <img
        src={item.image[0]}
        alt={item.title}
       className="
  absolute
  inset-0
  h-full
  w-full
  object-cover
object-[center_70%]
 scale-100
  opacity-100
  transition-all
  duration-700
  ease-out
 group-hover:scale-[1.015]
  group-hover:opacity-0
"
      />


      {/* HOVER IMAGE */}

    <img
  src={item.image[1]}
  alt={`${item.title} colorful`}
  className="
  absolute
  inset-0
  h-full
  w-full
  object-cover
  object-[center_70%]
  scale-[1.035]
  opacity-0
  transition-all
  duration-700
  ease-out
  group-hover:scale-[1.02]
  group-hover:opacity-100
"
/>


      {/* SOFT IMAGE OVERLAY */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-[2]
          bg-gradient-to-b
          from-transparent
          via-transparent
          to-[#073F2C]/25
        "
      />


      {/* =================================================
          TOP RIGHT LAYERS ICON
      ================================================== */}

      <div
        className="
          absolute
          right-4
          top-4
          z-20
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-[10px]
          border
          border-[#C9A24D]
          bg-[#087B68]
          text-white
          shadow-[0_8px_22px_rgba(0,0,0,0.20)]
          transition-all
          duration-300
          group-hover:scale-105
        "
      >
        <item.icon
          size={20}
          strokeWidth={1.8}
        />
      </div>


      {/* =================================================
          CURVED TRANSITION
      ================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          bottom-[-32px]
          left-[-10%]
          z-10
          h-[75px]
          w-[120%]
          rounded-[50%]
          bg-[#073F2C]
          border-t
          border-[#C9A24D]
        "
      />

    </div>


    {/* =====================================================
        CONTENT AREA
    ====================================================== */}

    <div
      className="
        relative
        z-20
        flex
        flex-1
        flex-col
        bg-[#073F2C]
        px-5
        pb-5
        pt-1
        sm:px-6
      "
    >

      {/* ICON + GOLD LINE */}

      <div className="mb-3 flex items-center gap-3">

        <div
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            border
            border-[#C9A24D]
            bg-transparent
            text-[#C9A24D]
            transition-all
            duration-300
            group-hover:scale-105
          "
        >
          <item.icon
            size={19}
            strokeWidth={1.6}
          />
        </div>

        <span
          className="
            h-[2px]
            w-9
            bg-[#C9A24D]
            transition-all
            duration-500
            group-hover:w-12
          "
        />

      </div>


      {/* TITLE */}

      <h3
        className="
          text-[19px]
          font-semibold
          leading-tight
          tracking-[-0.01em]
          text-white
          sm:text-[21px]
        "
      >
        {item.title}
      </h3>


      {/* DESCRIPTION */}

      <p
        className="
          mt-3
          max-w-[430px]
          text-[11px]
          leading-[1.7]
          text-white/70
          sm:text-[12px]
        "
      >
        {item.description}
      </p>


      {/* =================================================
          BENEFITS
      ================================================== */}

      <div
        className="
          mt-auto
          border-t
          border-[#C9A24D]/50
          pt-4
        "
      >

        <div
          className="
            grid
            grid-cols-3
            gap-2
          "
        >

          {[
            "Effective Pain Relief",
            "Deep & Targeted Absorption",
            "Long Lasting Comfort",
          ].map((benefit) => (
            <div
              key={benefit}
              className="
                flex
                items-start
                gap-1.5
              "
            >

              <CheckCircle2
                size={15}
                strokeWidth={1.5}
                className="
                  mt-[1px]
                  shrink-0
                  text-[#C9A24D]
                "
              />

              <span
                className="
                  text-[9px]
                  leading-[1.4]
                  text-white/75
                "
              >
                {benefit}
              </span>

            </div>
          ))}

        </div>

      </div>


      {/* =================================================
          EXPLORE
      ================================================== */}

    <div className="mt-auto flex justify-end pt-4">

        <Link
          href={item.href}
          className="
            group/explore
            inline-flex
            items-center
            gap-2.5
            rounded-full
            border
            border-[#C9A24D]
            bg-transparent
            px-5
            py-2.5
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.15em]
            text-white
            transition-all
            duration-300
            hover:bg-[#087B68]
            hover:shadow-[0_8px_22px_rgba(201,162,77,0.15)]
          "
        >

          Explore

          <ArrowRight
            size={15}
            strokeWidth={1.5}
            className="
              text-[#C9A24D]
              transition-transform
              duration-300
              group-hover/explore:translate-x-1
            "
          />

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