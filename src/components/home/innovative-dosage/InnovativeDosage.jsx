const dosageForms = [
  {
    id: 1,
    title: "TRANSDERMAL PATCHES",

    description:
      "Molecular-tuned with our world leading patented transdermal VIOPATCH technology to enhance pain relief and improve skin absorption with better efficacy and longer-lasting relief.",

    image: [
      // Colorless / Default Image
      "https://static.wixstatic.com/media/2a37a4_346b8626461a495bb7ad3d21b7f7e959~mv2.jpg/v1/fill/w_252,h_331,fp_0.49_0.41,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1%20(1).jpg",

      // Colorful / Hover Image
      "https://static.wixstatic.com/media/2a37a4_2ab23f3769734b3a97d19ede9c4899d5~mv2.jpg/v1/fill/w_252,h_284,fp_0.49_0.41,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1%20hover.jpg",
    ],

    icon: "▣",
  },

  {
    id: 2,
    title: "NUTRACEUTICALS",

    description:
      "Our product development follows a holistic approach to your wellness by harnessing natural plant extracts and nutritional ingredients.",

    image: [
      // Colorless / Default Image
      "https://static.wixstatic.com/media/2a37a4_0f5c5707861f404fa0618c807f825ae4~mv2.jpg/v1/fill/w_252,h_331,fp_0.61_0.41,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2.jpg",

      // Colorful / Hover Image
      "https://static.wixstatic.com/media/2a37a4_8b631ae2aa764271a168a609bb4a8ac0~mv2.jpg/v1/fill/w_252,h_284,fp_0.61_0.41,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2%20hover.jpg",
    ],

    icon: "✧",
  },

  {
    id: 3,
    title: "THERAPEUTIC OILS",

    description:
      "We use cutting-edge manufacturing and analytical methodology to provide unique solutions for everyday health and wellness concerns.",

    image: [
      // Colorless / Default Image
      "https://static.wixstatic.com/media/2a37a4_2554392d3e5f4e2297695d0b77c19cb9~mv2.jpg/v1/fill/w_252,h_331,fp_0.48_0.37,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/3.jpg",

      // Colorful / Hover Image
      "https://static.wixstatic.com/media/2a37a4_8d4f7ed47abe48e4a370c02cfbf68c5f~mv2.jpg/v1/fill/w_252,h_284,fp_0.48_0.37,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/3%20hover.jpg",
    ],

    icon: "◉",
  },
];

export default function InnovativeDosage() {
  return (
   <section className="w-full bg-transparent px-5 py-14 md:px-8 md:py-16 lg:px-14 lg:py-20">

      <div className="mx-auto max-w-[1200px]">

        {/* =====================================================
            SECTION HEADING
        ====================================================== */}

        <div className="mb-9 text-center md:mb-11">

          {/* Small Gold Line */}

          <div className="mb-4 flex items-center justify-center gap-3">

            <span className="h-px w-10 bg-[#C9A24D]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#367968]">
              Our Approach
            </span>

            <span className="h-px w-10 bg-[#C9A24D]" />

          </div>


          {/* Main Heading */}

          <h2 className="text-2xl font-medium tracking-tight text-[#075B3A] md:text-3xl lg:text-[32px]">
            Innovative Dosage Forms for your Health & Wellness
          </h2>

        </div>


        {/* =====================================================
            DOSAGE FORM CARDS
        ====================================================== */}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">

          {dosageForms.map((item) => (

            <article
              key={item.id}
              className="
                group
                relative
                overflow-hidden
                rounded-[18px]
                border
                border-[#E4EAE5]
                bg-transparent
                shadow-[0_4px_20px_rgba(7,91,58,0.06)]
                transition-all
                duration-500
                hover:-translate-y-1
                hover:border-[#C9A24D]
                hover:shadow-[0_12px_35px_rgba(7,91,58,0.12)]
              "
            >

              {/* =================================================
                  IMAGE AREA
              ================================================== */}

              <div className="relative h-[310px] overflow-hidden bg-[#EEF3F0]">

                {/* =================================================
                    COLORLESS IMAGE
                    DEFAULT STATE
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
                    opacity-100
                    transition-all
                    duration-700
                    ease-out
                    group-hover:scale-[1.03]
                    group-hover:opacity-0
                  "
                />


                {/* =================================================
                    COLORFUL IMAGE
                    HOVER STATE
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
                    opacity-0
                    transition-all
                    duration-700
                    ease-out
                    group-hover:scale-[1.03]
                    group-hover:opacity-100
                  "
                />


                {/* =================================================
                    ICON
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
                    rounded-[6px]
                    border
                    border-white/50
                    bg-[#367968]
                    text-lg
                    text-white
                    shadow-md
                    transition-all
                    duration-300
                    group-hover:bg-[#C9A24D]
                  "
                >
                  {item.icon}
                </div>


                {/* =================================================
                    IMAGE OVERLAY
                ================================================== */}

                <div
                  className="
                    absolute
                    inset-x-0
                    bottom-0
                    h-20
                    bg-gradient-to-t
                    from-[#075B3A]/20
                    to-transparent
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

              </div>


              {/* =================================================
                  CONTENT
              ================================================== */}

              <div className="px-5 pb-6 pt-5">

                <p className="text-[12px] leading-[1.7] text-[#657269]">
                  {item.description}
                </p>

              </div>


              {/* =================================================
                  BOTTOM TITLE
              ================================================== */}

              <div className="border-t border-[#E7ECE8] bg-[#367968] px-5 py-3.5 text-center transition-colors duration-300 group-hover:bg-[#075B3A]">

                <h3 className="text-[11px] font-semibold tracking-[0.14em] text-white">
                  {item.title}
                </h3>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}