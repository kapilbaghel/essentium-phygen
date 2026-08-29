"use client";

import { motion } from "framer-motion";
import {
  Layers3,
  Atom,
  FlaskConical,
  Sprout,
  CheckCircle2,
  ZoomIn,
} from "lucide-react";

const craftItems = [
  {
    id: 1,
    type: "image",
    image:
      "https://static.wixstatic.com/media/2a37a4_565c282956ba4313ad03a76c147f8d58~mv2.jpg/v1/fill/w_374,h_343,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Discover%20our%20craft%201.jpg",
    alt: "Transdermal Patches",
  },

  {
    id: 2,
    type: "text",
    title: "TRANSDERMAL PATCHES",
    description:
      "Molecular-tuned with our world leading patented transdermal VIOPATCH technology to enhance pain relief and improve skin absorption with better efficacy and longer-lasting relief.",

    benefits: [
      "Effective Pain Relief",
      "Deep & Targeted Absorption",
      "Long Lasting Comfort",
    ],

icon: Layers3,
  },

  {
    id: 3,
    type: "image",
    image:
      "https://static.wixstatic.com/media/2a37a4_9b6d76eaa0014c73948e262f7a426d4f~mv2.jpg/v1/fill/w_374,h_343,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Discover%20our%20craft%202%20(1).jpg",
    alt: "Quick Absorb Technology",
  },

  {
    id: 4,
    type: "text",
    title: "QUICK-ABSORB TECHNOLOGY",
    description:
      "Human skin is naturally hydrophobic. Hence it is critical to formulate lipophilic from penetrating through the skin barrier. RHUVAL Oil is formulated with this technology to improve penetration and provide quick relief.",

    benefits: [
      "Fast Action Relief",
      "Penetrates Skin Barrier",
      "Works in Just 26 Seconds",
    ],

 icon: Atom,
  },

  {
    id: 5,
    type: "text",
    title: "OPTIMUM CONCENTRATED EXTRACT",
    description:
      "VITTUM nutraceuticals range is manufactured with plant extracts, ensuring optimal concentration and quality in our in-house research and manufacturing facility.",

    benefits: [
      "Pure Extracts Only",
      "Maximum Potency",
      "Quality You Can Trust",
    ],

   icon: FlaskConical,
  },

  {
    id: 6,
    type: "image",
    image:
      "https://static.wixstatic.com/media/2a37a4_179410b1b3454f459e0fc104b585e25c~mv2.jpg/v1/fill/w_374,h_343,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Discover%20our%20craft%204.jpg",
    alt: "Plant formulation",
  },

  {
    id: 7,
    type: "text",
    title: "PLANT PROFUSION",
    description:
      "EVER Functional Skin Care products are formulated with naturally sourced botanicals, which contain vital nutrients, antioxidants and hydrating agents essential to the nourishment of your skin and hair.",

    benefits: [
      "Natural Botanicals",
      "Nourishes & Hydrates",
      "Healthy Skin & Hair",
    ],

  icon: Sprout,
  },

  {
    id: 8,
    type: "image",
    image:
      "https://static.wixstatic.com/media/2a37a4_f26efd037e184117aa14d644547e6e68~mv2.jpg/v1/fill/w_374,h_343,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Discover%20our%20craft%202.jpg",
    alt: "Plant infused oils",
  },
];

export default function DiscoverCraft() {
  // ==========================================
  // CREATE 4 ALTERNATING ROWS
  // ==========================================

  const rows = [
    {
      image: craftItems[0],
      content: craftItems[1],
      imageLeft: true,
    },

    {
      image: craftItems[2],
      content: craftItems[3],
      imageLeft: false,
    },

    {
      image: craftItems[5],
      content: craftItems[4],
      imageLeft: true,
    },

    {
      image: craftItems[7],
      content: craftItems[6],
      imageLeft: false,
    },
  ];

  return (
    <section
      className="
        w-full
        bg-transparent
        px-4
        py-12
        sm:px-6
        md:px-8
        lg:px-12
        lg:py-16
      "
    >
      <div className="mx-auto max-w-[1200px]">

        {/* ==========================================
            SECTION HEADING
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-9 text-center md:mb-11"
        >

          {/* LABEL */}

          <div className="mb-3 flex items-center justify-center gap-3">

            <span className="h-px w-9 bg-[#C9A24D]" />

            <span
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.22em]
                text-[#367968]
              "
            >
              Our Craft
            </span>

            <span className="h-px w-9 bg-[#C9A24D]" />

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
            Discover Our Craft
          </h2>


          {/* SMALL DESCRIPTION */}

          <p
            className="
              mx-auto
              mt-3
              max-w-[560px]
              text-[11px]
              leading-[1.7]
              text-[#657269]
              md:text-[12px]
            "
          >
            Discover the science, technology and natural ingredients
            behind our innovative wellness solutions.
          </p>

        </motion.div>


        {/* ==========================================
            FEATURE ROWS
        ========================================== */}

        <div className="space-y-4 md:space-y-5">

          {rows.map((row, index) => (

            <motion.div
              key={row.content.id}
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
  group
  grid
  grid-cols-1
  overflow-hidden
  rounded-[24px]
  border
  border-[#B7D79F]
  bg-[#073F2C]
  shadow-[0_12px_35px_rgba(7,91,58,0.12)]
  transition-all
  duration-500
  hover:-translate-y-[2px]
  hover:shadow-[0_18px_45px_rgba(7,91,58,0.18)]
  md:grid-cols-2
"
            >

              {/* =====================================
                  IMAGE
              ====================================== */}

       <div
  className={`
    group/image
    relative
    min-h-[280px]
    overflow-hidden
    bg-[#DDEEDC]
    md:min-h-[320px]
    lg:min-h-[345px]
    ${row.imageLeft ? "md:order-1" : "md:order-2"}
  `}
>

  {/* IMAGE */}
  <div className="absolute inset-[3px] overflow-hidden rounded-[20px]">

    <img
      src={row.image.image}
      alt={row.image.alt}
      className="
        h-full
        w-full
        object-cover
        object-center
        transition-transform
        duration-700
        ease-out
        group-hover/image:scale-[1.015]
      "
    />

    {/* SOFT GREEN TINT */}
    <div
      className="
        pointer-events-none
        absolute
        inset-0
        bg-gradient-to-br
        from-[#DDEDE3]/20
        via-transparent
        to-[#075B3A]/20
        mix-blend-multiply
        opacity-60
        transition-opacity
        duration-500
        group-hover/image:opacity-80
      "
    />

    {/* BOTTOM GREEN SHADE */}
    <div
      className="
        pointer-events-none
        absolute
        inset-x-0
        bottom-0
        h-[35%]
        bg-gradient-to-t
        from-[#075B3A]/20
        to-transparent
      "
    />

     <div
    className="
      pointer-events-none
      absolute
      inset-0
      bg-gradient-to-tr
      from-transparent
      via-white/5
      to-white/20
      opacity-70
    "
  />

  </div>


  {/* ANGLED IMAGE SHAPE */}

  <div
  className={`
    pointer-events-none
    absolute
    top-[-1px]
    bottom-[-1px]
    z-10
    hidden
    w-[72px]
    md:block
    ${
      row.imageLeft
        ? `
          right-[-2px]
          bg-[#073F2C]
          [clip-path:polygon(100%_0,100%_100%,0_50%)]
        `
        : `
          left-[-2px]
          bg-[#073F2C]
          [clip-path:polygon(0_0,100%_50%,0_100%)]
        `
    }
  `}
 />
</div>


              {/* =====================================
                  CONTENT
              ====================================== */}

              <div
                className={`
                  flex
                  min-h-[260px]
                  flex-col
                  justify-center
                bg-[#073F2C]
                  px-6
                  py-7
                  sm:px-8
                  md:min-h-[300px]
                  md:px-9
                  lg:min-h-[325px]
                  lg:px-10
                  ${row.imageLeft ? "md:order-2" : "md:order-1"}
                `}
              >

                {/* =================================
                    ICON + GOLD LINE
                ================================= */}

                <div className="mb-4 flex items-center gap-3">

                  {/* ICON */}

                  <div
  className="
  flex
  h-14
  w-14
  shrink-0
  items-center
  justify-center
  rounded-full
  border
  border-[#C9A24D]/70
  bg-[#073F2C]
  text-[#C9A24D]
  shadow-[0_0_20px_rgba(201,162,77,0.08)]
  transition-all
  duration-500
  group-hover:scale-105
  group-hover:border-[#DCEB9F]
  group-hover:text-[#DCEB9F]
"
>
<row.content.icon
  size={27}
  strokeWidth={1.5}
/>


</div>


                  {/* GOLD LINE */}

               <span
  className="
    h-[2px]
    w-8
    bg-[#C9A24D]
    transition-all
    duration-500
    group-hover:w-12
    group-hover:bg-[#C9A24D]
  "
/>

                </div>


                {/* =================================
                    TITLE
                ================================= */}

                <h3
                  className="
                    max-w-[480px]
                    text-[15px]
                    font-semibold
                    uppercase
                    leading-[1.35]
                    tracking-[0.08em]
                   text-white
                    sm:text-[17px]
                    lg:text-[18px]
                  "
                >
                  {row.content.title}
                </h3>


                {/* =================================
                    DESCRIPTION
                ================================= */}

                <p
                  className="
                    mt-3
                    max-w-[500px]
                    text-[11px]
                    leading-[1.75]
                   text-white/70
                    sm:text-[12px]
                    lg:text-[12px]
                  "
                >
                  {row.content.description}
                </p>


                {/* =================================
                    BENEFITS
                ================================= */}

                <div
  className="
    mt-5
    grid
    grid-cols-3
    border-t
    border-[#C9A24D]/50
    pt-4
  "
>

                  {row.content.benefits.map((benefit, benefitIndex) => (

                    <div
                      key={benefit}
                      className={`
                        flex
                        items-start
                        gap-2
                        px-2
                        first:pl-0
                        ${
                          benefitIndex !== 0
  ? ""
  : ""
                        }
                      `}
                    >

                      {/* BENEFIT ICON */}

                      <span
                        className="
                          mt-[1px]
                          flex
                          h-6
                          w-6
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-[#EDF5EF]
                          text-[10px]
                          text-[#08785F]
                        "
                      >



                      <CheckCircle2
  size={17}
  strokeWidth={1.5}
  className="shrink-0 text-[#C9A24D]"
/>


                      </span>


                      {/* BENEFIT TEXT */}

                      <span
                        className="
                          text-[8px]
                          font-semibold
                          leading-[1.35]
                         text-white/75
                          sm:text-[9px]
                        "
                      >
                        {benefit}
                      </span>

                    </div>

                  ))}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}