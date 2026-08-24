const technologies = [
  {
    id: 1,
    number: "01",
    title: "Made with Scientifically Calibrated Botanicals",
    description: "Botanicals formulated with precision",
  },

  {
    id: 2,
    number: "02",
    title: "Clinically Tested",
    description: "Developed with a focus on efficacy",
  },

  {
    id: 3,
    number: "03",
    title: "Patented Technology",
    description: "Innovative delivery for better results",
  },
];

export default function TechnologyStrip() {
  return (
   <section className="w-full bg-transparent px-5 py-8 md:px-8 md:py-9 lg:px-14">

      <div className="mx-auto max-w-[1350px]">

        {/* =====================================================
            TECHNOLOGY CONTENT
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            divide-y
            divide-[#D7E3DC]
            overflow-hidden
            rounded-[18px]
            border
            border-[#DCE8E1]
            bg-white/70
            backdrop-blur-sm
            sm:grid-cols-3
            sm:divide-x
            sm:divide-y-0
          "
        >

          {technologies.map((item) => (

            <div
              key={item.id}
              className="
                group
                relative
                flex
                items-center
                gap-4
                px-5
                py-5
                transition-all
                duration-300
                hover:bg-[#F8FBF9]
                md:px-7
                md:py-6
                lg:px-9
              "
            >

              {/* =================================================
                  NUMBER
              ================================================== */}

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
                  border-[#C9A24D]
                  bg-[#FBF8EF]
                  text-[10px]
                  font-semibold
                  tracking-[0.08em]
                  text-[#075B3A]
                  transition-all
                  duration-300
                  group-hover:bg-[#C9A24D]
                  group-hover:text-white
                "
              >
                {item.number}
              </div>


              {/* =================================================
                  CONTENT
              ================================================== */}

              <div>

                <h3
                  className="
                    text-[12px]
                    font-semibold
                    tracking-[0.03em]
                    text-[#075B3A]
                    md:text-[13px]
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-1
                    text-[10px]
                    leading-5
                    text-[#718078]
                    md:text-[11px]
                  "
                >
                  {item.description}
                </p>

              </div>


              {/* =================================================
                  GOLD ACCENT
              ================================================== */}

              <span
                className="
                  absolute
                  bottom-0
                  left-0
                  h-[2px]
                  w-0
                  bg-[#C9A24D]
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}