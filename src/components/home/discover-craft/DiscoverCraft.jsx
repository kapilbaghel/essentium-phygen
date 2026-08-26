"use client";

import { motion } from "framer-motion";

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

    icon: "▣",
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

    icon: "✧",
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

    icon: "✦",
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

    icon: "❧",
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
                rounded-[20px]
                border
                border-[#E1E9E3]
                bg-white
                shadow-[0_8px_28px_rgba(7,91,58,0.07)]
                transition-all
                duration-500
                hover:-translate-y-[2px]
                hover:shadow-[0_14px_38px_rgba(7,91,58,0.11)]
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
    min-h-[260px]
    overflow-hidden
    bg-[#E7F0EA]
    md:min-h-[300px]
    lg:min-h-[325px]
    ${row.imageLeft ? "md:order-1" : "md:order-2"}
  `}
>

                <img
                  src={row.image.image}
                  alt={row.image.alt}
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-[1.045]
                  "
                />


                {/* IMAGE OVERLAY */}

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
    group-hover:opacity-80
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

{/* SOFT WHITE HIGHLIGHT */}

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


                {/* IMAGE NUMBER */}

                <div
                  className="
                    absolute
                    left-4
                    top-4
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/70
                    bg-white/85
                    text-[10px]
                    font-semibold
                    text-[#075B3A]
                    shadow-sm
                    backdrop-blur-sm
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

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
                  bg-[#FAFBF9]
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
    h-11
    w-11
    shrink-0
    items-center
    justify-center
    rounded-full
    border
    border-[#DCE8DF]
    bg-white
    text-[18px]
    text-[#53a22e]
    shadow-[0_3px_10px_rgba(7,91,58,0.05)]
    transition-all
    duration-500

    group-hover:border-[#B8DCC5]
    group-hover:bg-[#E8F4EC]
    group-hover:text-[#08785F]
    group-hover:shadow-[0_4px_14px_rgba(7,91,58,0.10)]
  "
>
  {row.content.icon}
</div>


                  {/* GOLD LINE */}

               <span
  className="
    h-[2px]
    w-8
    bg-[#70c94da2]
    transition-all
    duration-500
    group-hover:w-12
    group-hover:bg-[#9CCDB0]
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
                    text-[#075B3A]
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
                    text-[#657269]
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
                    border-[#E2E8E3]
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
                            ? "border-l border-[#E2E8E3]"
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
                        ✓
                      </span>


                      {/* BENEFIT TEXT */}

                      <span
                        className="
                          text-[8px]
                          font-semibold
                          leading-[1.35]
                          text-[#356B5B]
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