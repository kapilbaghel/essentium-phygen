const testimonials = [
  {
    id: 1,
    name: "Mr. Ashok",
    text:
      "I've been using Rhuval Oil for a few weeks now, and the relief it provides is truly impressive. I have chronic shoulder and neck pain and this roll-on has made a noticeable difference.",
    rating: 5,
    image: "https://static.wixstatic.com/media/2a37a4_71c1f99732134682b9f7ddc3570997c8~mv2.jpg/v1/fill/w_64,h_64,fp_0.50_0.37,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/testi%201.jpg",
  },

  {
    id: 2,
    name: "Mrs. Preeti",
    text:
      "Rhuval Oil roll-on is extremely convenient to use. The effect is magical whenever I get my routine remedy for backache. It's easy to apply by oneself, and doesn't need anyone else's help.",
    rating: 5,
    image: "https://static.wixstatic.com/media/2a37a4_2db8abb12dd845758aca8dcf44848cc2~mv2.jpg/v1/fill/w_64,h_64,fp_0.55_0.31,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/testi%202.jpg",
  },

  {
    id: 3,
    name: "Mr. Ravi Kumar",
    text:
      "After my replacement of one knee, I started having pain in the other knee. Applying Rhuval Oil regularly to my other knee helped me a lot. I am managing well and able to walk properly.",
    rating: 5,
    image: "https://static.wixstatic.com/media/2a37a4_f0b58a62946143c0bf09a88f4e0903d9~mv2.jpg/v1/fill/w_64,h_64,fp_0.55_0.43,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/testi%203.jpg",
  },

  {
    id: 4,
    name: "Ms. Anubha Deshpande",
    text:
      "Ever UV Guard is my favourite sunscreen and I have been using it for more than two years. It keeps my face free from tan and leaves my skin soft and bright.",
    rating: 5,
    image: "https://static.wixstatic.com/media/2a37a4_1d4ae6010731498e83d2e917068c988c~mv2.jpg/v1/fill/w_64,h_64,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202025-05-03%20at%201_39_edited.jpg",
  },
];

export default function CustomerTestimonials() {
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
              Customer Love
            </span>

            <span className="h-px w-8 bg-[#C9A24D]" />

          </div>


          {/* Heading */}

          <h2 className="text-2xl font-medium tracking-tight text-[#075B3A] md:text-3xl lg:text-[32px]">
            Hear What Our Customers Are Saying
          </h2>

        </div>


        {/* =====================================================
            TESTIMONIAL CARDS
        ====================================================== */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

          {testimonials.map((item) => (

            <article
              key={item.id}
              className="
                group
                flex
                min-h-[230px]
                flex-col
                justify-between
                rounded-[14px]
                border
                border-[#E3EAE5]
                bg-[#F8FAF8]
                p-5
                transition-all
                duration-500
                hover:-translate-y-1
                hover:border-[#C9A24D]
                hover:bg-white
                hover:shadow-[0_12px_30px_rgba(7,91,58,0.08)]
              "
            >

              {/* =================================================
                  QUOTE
              ================================================== */}

              <div>

                <span className="mb-3 block text-2xl leading-none text-[#C9A24D]">
                  “
                </span>

                <p className="text-[11px] leading-[1.7] text-[#657269]">
                  {item.text}
                </p>

              </div>


              {/* =================================================
                  CUSTOMER INFO
              ================================================== */}

              <div className="mt-6">

                <div className="mb-3 h-px w-full bg-[#E5EBE7]" />

                <div className="flex items-center justify-between gap-3">

                  {/* Customer */}

                  <div className="flex items-center gap-3">

                    {item.image &&
                    !item.image.startsWith("CUSTOMER_") ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <div
                        className="
                          flex
                          h-9
                          w-9
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-[#367968]
                          text-[10px]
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

                    <div>

                      <p className="text-[10px] font-semibold text-[#17251D]">
                        {item.name}
                      </p>

                      <p className="mt-0.5 text-[9px] text-[#7A847E]">
                        Verified Customer
                      </p>

                    </div>

                  </div>


                  {/* Rating */}

                  <div className="flex gap-0.5">

                    {[...Array(item.rating)].map((_, index) => (

                      <span
                        key={index}
                        className="text-[12px] text-[#C9A24D]"
                      >
                        ★
                      </span>

                    ))}

                  </div>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}