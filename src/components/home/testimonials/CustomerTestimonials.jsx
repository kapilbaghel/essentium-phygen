"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Mr. Ashok",
    text:
      "I've been using Rhuval Oil for a few weeks now, and the relief it provides is truly impressive. I have chronic shoulder and neck pain and this roll-on has made a noticeable difference.",
    rating: 5,
    image:
      "https://static.wixstatic.com/media/2a37a4_71c1f99732134682b9f7ddc3570997c8~mv2.jpg/v1/fill/w_64,h_64,fp_0.50_0.37,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/testi%201.jpg",
  },

  {
    id: 2,
    name: "Mrs. Preeti",
    text:
      "Rhuval Oil roll-on is extremely convenient to use. The effect is magical whenever I get my routine remedy for backache. It's easy to apply by oneself, and doesn't need anyone else's help.",
    rating: 5,
    image:
      "https://static.wixstatic.com/media/2a37a4_2db8abb12dd845758aca8dcf44848cc2~mv2.jpg/v1/fill/w_64,h_64,fp_0.55_0.31,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/testi%202.jpg",
  },

  {
    id: 3,
    name: "Mr. Ravi Kumar",
    text:
      "After my replacement of one knee, I started having pain in the other knee. Applying Rhuval Oil regularly to my other knee helped me a lot. I am managing well and able to walk properly.",
    rating: 5,
    image:
      "https://static.wixstatic.com/media/2a37a4_f0b58a62946143c0bf09a88f4e0903d9~mv2.jpg/v1/fill/w_64,h_64,fp_0.55_0.43,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/testi%203.jpg",
  },

  {
    id: 4,
    name: "Ms. Anubha Deshpande",
    text:
      "Ever UV Guard is my favourite sunscreen and I have been using it for more than two years. It keeps my face free from tan and leaves my skin soft and bright.",
    rating: 5,
    image:
      "https://static.wixstatic.com/media/2a37a4_1d4ae6010731498e83d2e917068c988c~mv2.jpg/v1/fill/w_64,h_64,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202025-05-03%20at%201_39_edited.jpg",
  },
];

export default function CustomerTestimonials() {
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

        {/* ==========================================
            SECTION HEADING
        ========================================== */}

        <div className="mb-9 text-center md:mb-11">

          <div className="mb-3 flex items-center justify-center gap-3">

            <span className="h-px w-8 bg-[#C9A24D]" />

            <span
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.20em]
                text-[#367968]
              "
            >
              Customer Love
            </span>

            <span className="h-px w-8 bg-[#C9A24D]" />

          </div>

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
            Hear What Our Customers Are Saying
          </h2>

        </div>


        {/* ==========================================
            TESTIMONIAL CARDS
        ========================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >

          {testimonials.map((item, index) => (

            <motion.article
              key={item.id}

              initial={{
                opacity: 0,
                y: 30,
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
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}

              whileHover={{
                y: -6,
              }}

              className="
                group
                relative
                flex
                min-h-[390px]
                flex-col
                items-center
                overflow-hidden
                rounded-[22px]
                border
                border-[#DDE8DF]
                bg-gradient-to-b
                from-[#F9FBF9]
                via-[#F5F9F5]
                to-[#EDF5EF]
                px-6
                pb-6
                pt-8
                text-center
                shadow-[0_8px_25px_rgba(7,91,58,0.06)]
                transition-all
                duration-500
                hover:border-[#B9D9C4]
                hover:shadow-[0_18px_40px_rgba(7,91,58,0.12)]
              "
            >

              {/* ======================================
                  SOFT DECORATIVE GLOW
              ======================================= */}

              <div
                className="
                  pointer-events-none
                  absolute
                  -right-16
                  -top-16
                  h-32
                  w-32
                  rounded-full
                  bg-[#DDEEE2]/60
                  blur-3xl
                  transition-all
                  duration-500
                  group-hover:bg-[#CDE6D5]/80
                "
              />


              {/* ======================================
                  CUSTOMER IMAGE
              ======================================= */}

              <div
                className="
                  relative
                  z-10
                  mb-4
                "
              >

                {/* Outer Ring */}

                <div
                  className="
                    flex
                    h-[88px]
                    w-[88px]
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#C9A24D]
                    bg-white
                    p-[4px]
                    shadow-[0_6px_18px_rgba(7,91,58,0.10)]
                    transition-all
                    duration-500
                    group-hover:border-[#9CCDB0]
                    group-hover:shadow-[0_8px_22px_rgba(7,91,58,0.14)]
                  "
                >

                  {item.image &&
                  !item.image.startsWith("CUSTOMER_") ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="
                        h-full
                        w-full
                        rounded-full
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-105
                      "
                    />
                  ) : (
                    <div
                      className="
                        flex
                        h-full
                        w-full
                        items-center
                        justify-center
                        rounded-full
                        bg-[#367968]
                        text-sm
                        font-semibold
                        text-white
                      "
                    >
                      {item.name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                  )}

                </div>

              </div>


              {/* ======================================
                  CUSTOMER NAME
              ======================================= */}

              <div className="relative z-10">

                <h3
                  className="
                    text-[14px]
                    font-semibold
                    tracking-wide
                    text-[#075B3A]
                  "
                >
                  {item.name}
                </h3>

                <p
                  className="
                    mt-1
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.12em]
                    text-[#7A847E]
                  "
                >
                  Verified Customer
                </p>

              </div>


              {/* ======================================
                  QUOTE
              ======================================= */}

              <div className="relative z-10 mt-5 flex-1">

                {/* Quote Mark */}

                <span
                  className="
                    mb-2
                    block
                    text-[28px]
                    font-serif
                    leading-none
                    text-[#C9A24D]
                  "
                >
                  “
                </span>

                {/* Review */}

                <p
                  className="
                    text-[11px]
                    leading-[1.75]
                    text-[#657269]
                  "
                >
                  {item.text}
                </p>

              </div>


              {/* ======================================
                  DIVIDER
              ======================================= */}

              <div
                className="
                  relative
                  z-10
                  mt-5
                  h-px
                  w-[75%]
                  bg-[#DDE7E0]
                  transition-all
                  duration-500
                  group-hover:w-[85%]
                  group-hover:bg-[#B9D9C4]
                "
              />


              {/* ======================================
                  STARS
              ======================================= */}

              <div
                className="
                  relative
                  z-10
                  mt-4
                  flex
                  items-center
                  justify-center
                  gap-1
                "
              >

                {[...Array(item.rating)].map((_, starIndex) => (

                  <span
                    key={starIndex}
                    className="
                      text-[15px]
                      leading-none
                      text-[#C9A24D]
                      transition-all
                      duration-300
                      group-hover:text-[#A98335]
                    "
                  >
                    ★
                  </span>

                ))}

              </div>

            </motion.article>

          ))}

        </div>

      </div>
    </section>
  );
}