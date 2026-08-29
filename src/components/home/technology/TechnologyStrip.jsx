import { Leaf, Microscope, ShieldCheck } from "lucide-react";

const technologies = [
  {
    id: 1,
    number: "01",
    title: "Made with Scientifically Calibrated Botanicals",
    description: "Botanicals formulated with precision",
    icon: Leaf,
  },

  {
    id: 2,
    number: "02",
    title: "Clinically Tested",
    description: "Developed with a focus on efficacy",
    icon: Microscope,
  },

  {
    id: 3,
    number: "03",
    title: "Patented Technology",
    description: "Innovative delivery for better results",
    icon: ShieldCheck,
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
           relative
grid
grid-cols-1
overflow-hidden
rounded-[24px]
border
border-[#0B7658]/30
bg-[#073F2C]
shadow-[0_18px_45px_rgba(7,91,58,0.18)]
sm:grid-cols-3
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
  gap-5
  px-6
  py-8
  md:px-7
  md:py-10
  lg:px-9
  md:border-r
md:border-[#C9A24D]/30
last:border-r-0
"
            >

              {/* =================================================
                  NUMBER
              ================================================== */}

              <div
  className="
    flex
    h-[76px]
    w-[76px]
    shrink-0
    items-center
    justify-center
    rounded-full
    border
    border-[#C9A24D]
    text-[#C9A24D]
    transition-all
    duration-300
    group-hover:scale-105
  "
>
  <item.icon
    size={34}
    strokeWidth={1.5}
  />
</div>

              {/* =================================================
                  CONTENT
              ================================================== */}

             <div className="min-w-0">

  <p
    className="
      mb-2
      text-[16px]
      font-semibold
      tracking-[0.04em]
      text-[#C9A24D]
    "
  >
    {item.number}
  </p>

  <h3
    className="
      text-[15px]
      font-semibold
      leading-[1.35]
      text-white
      md:text-[16px]
      lg:text-[18px]
    "
  >
    {item.title}
  </h3>

  <p
    className="
      mt-2
      text-[11px]
      leading-5
      text-white/65
      md:text-[12px]
    "
  >
    {item.description}
  </p>

</div>


              {/* =================================================
                  GOLD ACCENT
              ================================================== */}

              {/* <span
                className="
                  absolute
                  bottom-0
                  left-0
                  h-[2px]
                  w-0
                  bg-[green]
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              /> */}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}