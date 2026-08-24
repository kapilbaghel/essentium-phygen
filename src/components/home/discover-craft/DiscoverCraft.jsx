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
  },

  {
    id: 5,
    type: "text",
    title: "OPTIMUM CONCENTRATED EXTRACT",
    description:
      "VITTUM nutraceuticals range is manufactured with plant extracts, ensuring optimal concentration and quality in our in-house research and manufacturing facility.",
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
  return (
   <section className="w-full bg-transparent px-5 py-14 md:px-8 md:py-16 lg:px-14 lg:py-20">

      <div className="mx-auto max-w-[1200px]">

        {/* =====================================================
            SECTION HEADING
        ====================================================== */}

        <div className="mb-8 text-center md:mb-10">

          {/* Small Label */}

          <div className="mb-3 flex items-center justify-center gap-3">

            <span className="h-px w-8 bg-[#C9A24D]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.20em] text-[#367968]">
              Our Craft
            </span>

            <span className="h-px w-8 bg-[#C9A24D]" />

          </div>


          {/* Heading */}

          <h2 className="text-2xl font-medium tracking-tight text-[#075B3A] md:text-3xl lg:text-[32px]">
            Discover Our Craft
          </h2>

        </div>


        {/* =====================================================
            CRAFT MOSAIC
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            overflow-hidden
            rounded-[16px]
            border
            border-[#E2E9E4]
            bg-transparent
            shadow-[0_5px_25px_rgba(7,91,58,0.06)]
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >

          {craftItems.map((item) => (

            <div
              key={item.id}
              className="
                group
                relative
                aspect-square
                overflow-hidden
                border-b
                border-[#E2E9E4]
                sm:border-r
                lg:border-b
                lg:border-r
              "
            >

              {/* =================================================
                  IMAGE CARD
              ================================================== */}

              {item.type === "image" && (

                <div className="relative h-full w-full overflow-hidden bg-[#EEF3F0]">

                  <img
                    src={item.image}
                    alt={item.alt}
                    className="
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-700
                      ease-out
                      group-hover:scale-[1.04]
                    "
                  />

                  {/* Green Hover Overlay */}

                  <div
                    className="
                      absolute
                      inset-0
                      bg-[#075B3A]/0
                      transition-all
                      duration-500
                      group-hover:bg-[#075B3A]/[0.08]
                    "
                  />

                </div>
              )}


              {/* =================================================
                  TEXT CARD
              ================================================== */}

              {item.type === "text" && (

                <div
                  className="
                    flex
                    h-full
                    w-full
                    flex-col
                    justify-center
                    bg-[#F4F6F3]
                    px-6
                    py-7
                    transition-all
                    duration-500
                    group-hover:bg-[#EDF4F0]
                    lg:px-5
                    xl:px-6
                  "
                >

                  {/* Small Gold Accent */}

                  <span
                    className="
                      mb-4
                      h-[2px]
                      w-8
                      bg-[#C9A24D]
                      transition-all
                      duration-500
                      group-hover:w-12
                    "
                  />


                  {/* Title */}

                  <h3
                    className="
                      mb-4
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-[0.10em]
                      text-[#075B3A]
                      md:text-[11px]
                    "
                  >
                    {item.title}
                  </h3>


                  {/* Description */}

                  <p
                    className="
                      text-[10px]
                      leading-[1.75]
                      text-[#657269]
                      md:text-[11px]
                    "
                  >
                    {item.description}
                  </p>

                </div>
              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}