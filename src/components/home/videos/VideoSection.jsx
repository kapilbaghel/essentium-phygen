const videos = [
  {
    id: 1,
    title: "Viopatch Pain Relief",
    category: "Pain Management",
    videoUrl: "https://www.youtube.com/embed/KkivwG9XdjM",
  },

  {
    id: 2,
    title: "Rhuval Oil – Joint Care",
    category: "Joint & Muscle Care",
    videoUrl: "https://www.youtube.com/embed/wmah49YZoMg",
  },

  {
    id: 3,
    title: "No Pain All Gain",
    category: "Customer Experience",
    videoUrl: "https://www.youtube.com/embed/OS5V3HQ-Umk",
  },
];

export default function VideoSection() {
  return (
   <section className="w-full bg-transparent px-5 py-14 md:px-8 md:py-16 lg:px-14 lg:py-20">

      <div className="mx-auto max-w-[1200px]">

        {/* =====================================================
            SECTION HEADING
        ====================================================== */}

        <div className="mb-9 text-center md:mb-11">

          {/* Small Label */}

          <div className="mb-3 flex items-center justify-center gap-3">

            <span className="h-px w-8 bg-[#C9A24D]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.20em] text-[#367968]">
              Watch & Discover
            </span>

            <span className="h-px w-8 bg-[#C9A24D]" />

          </div>


          {/* Heading */}

          <h2 className="text-2xl font-medium tracking-tight text-[#075B3A] md:text-3xl lg:text-[32px]">
            Explore Our Stories
          </h2>


          {/* Description */}

          <p className="mx-auto mt-3 max-w-[600px] text-[12px] leading-6 text-[#657269] md:text-[13px]">
            Discover our products, technology and real experiences through
            stories from the Essentium Phygen community.
          </p>

        </div>


        {/* =====================================================
            VIDEO GRID
        ====================================================== */}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

          {videos.map((video) => (

            <article
              key={video.id}
              className="
                group
                overflow-hidden
                rounded-[18px]
                border
                border-[#E1E9E4]
                bg-white
                shadow-[0_5px_25px_rgba(7,91,58,0.06)]
                transition-all
                duration-500
                hover:-translate-y-1
                hover:border-[#C9A24D]
                hover:shadow-[0_15px_40px_rgba(7,91,58,0.12)]
              "
            >

              {/* =================================================
                  VIDEO
              ================================================== */}

              <div className="relative aspect-video overflow-hidden bg-[#EAF1ED]">

                <iframe
                  src={video.videoUrl}
                  title={video.title}
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    border-0
                  "
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />

              </div>


              {/* =================================================
                  VIDEO CONTENT
              ================================================== */}

              <div className="px-5 py-5">

                {/* Category */}

                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#C9A24D]">
                  {video.category}
                </p>


                {/* Title */}

                <h3 className="text-sm font-medium text-[#075B3A] md:text-[15px]">
                  {video.title}
                </h3>


                {/* Gold Accent */}

                <div className="mt-4 h-px w-8 bg-[#C9A24D] transition-all duration-500 group-hover:w-14" />

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}