"use client";

export default function ContactForm() {
  return (
    <div
      className="
        relative
        min-h-screen
        w-full
        bg-cover
        bg-center
        bg-repeat
        bg-fixed
      "
      style={{
        backgroundImage: "url('/images/website-background.png')",
      }}
    >

      {/* =====================================================
          GLOBAL BACKGROUND OVERLAY
      ====================================================== */}

   <div
  className="
    pointer-events-none
    fixed
    inset-0
    z-0
    bg-[#F3F8EF]/20
  "
/>


      {/* =====================================================
          ALL CONTACT PAGE CONTENT
      ====================================================== */}

      <div className="relative z-10">


        {/* =====================================================
            HERO SECTION
        ====================================================== */}

        <section className="relative overflow-hidden bg-transparent">

          {/* Decorative Shapes */}

          <div
            className="
              pointer-events-none
              absolute
              -left-32
              -top-24
              h-80
              w-80
              rounded-full
              bg-[#DDEED7]/45
              blur-3xl
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -right-40
              top-20
              h-[420px]
              w-[420px]
              rounded-full
              bg-[#E4F0DF]/45
              blur-3xl
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              bottom-0
              left-[35%]
              h-32
              w-32
              rounded-full
              border
              border-[#D6E7D1]/60
            "
          />


          {/* HERO CONTENT */}

          <div
            className="
              relative
              z-10
              mx-auto
              grid
              min-h-[520px]
              max-w-[1350px]
              items-center
              gap-14
              px-6
              py-16
              md:px-10
              lg:grid-cols-[1.05fr_0.95fr]
              lg:px-16
              lg:py-20
            "
          >

            {/* =================================================
                LEFT CONTENT
            ================================================= */}

            <div>

              {/* Label */}

              <div className="flex items-center gap-3">

                <span className="h-[2px] w-10 bg-[#1F863D]" />

                <span
                  className="
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.25em]
                    text-[#1F863D]
                  "
                >
                  Contact Us
                </span>

              </div>


              {/* Heading */}

              <h1
                className="
                  mt-6
                  max-w-2xl
                  text-[48px]
                  font-semibold
                  leading-[1.02]
                  tracking-[-0.04em]
                  text-[#075B3A]
                  sm:text-[58px]
                  lg:text-[72px]
                "
              >
                We&apos;re Here

                <span className="block text-[#4D9A61]">
                  to Help
                </span>
              </h1>


              {/* Gold Accent */}

              <div className="mt-7 flex items-center gap-2">

                <span className="h-[2px] w-14 bg-[#C9A24D]" />

                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24D]" />

              </div>


              {/* Description */}

              <p
                className="
                  mt-7
                  max-w-xl
                  text-base
                  leading-7
                  text-[#5B685F]
                  md:text-lg
                "
              >
                Have a question or need assistance? We&apos;re here to help.
                Reach out to us and we&apos;ll get back to you as soon as possible.
              </p>


              {/* CTA */}

              <a
                href="#contact-form"
                className="
                  group
                  mt-9
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  bg-[#075B3A]
                  px-7
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-[0_12px_28px_rgba(7,91,58,0.15)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#06482F]
                  hover:shadow-[0_18px_35px_rgba(7,91,58,0.22)]
                "
              >
                Get In Touch

                <span
                  className="
                    flex
                    h-6
                    w-6
                    items-center
                    justify-center
                    rounded-full
                    bg-white/10
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M5 12h14"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    <path
                      d="m13 6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

              </a>

            </div>


            {/* =================================================
                RIGHT HERO VISUAL
            ================================================= */}

            <div className="relative min-h-[400px]">

              {/* CONTACT IMAGE */}

              <div
                className="
                  absolute
                  inset-0
                  z-0
                  flex
                  items-center
                  justify-center
                "
              >
                <img
                  src="/images/contact-img.png"
                  alt="Online customer support"
                  className="
                    h-full
                    w-full
                    object-contain
                    rounded-[24px]
                    opacity-90
                  "
                />
              </div>


              {/* Small Green Dot */}

              <div
                className="
                  absolute
                  bottom-[20%]
                  left-[12%]
                  h-3
                  w-3
                  rounded-full
                  bg-[#1F863D]
                "
              />


              {/* Botanical Leaf */}

              <div
                className="
                  absolute
                  bottom-[8%]
                  left-[25%]
                  h-20
                  w-10
                  rotate-[28deg]
                  rounded-[100%_0_100%_0]
                  border
                  border-[#A9C8A0]
                "
              />

              <div
                className="
                  absolute
                  bottom-[11%]
                  left-[29%]
                  h-20
                  w-px
                  rotate-[28deg]
                  bg-[#A9C8A0]
                "
              />

            </div>

          </div>

        </section>


        {/* =====================================================
            QUICK CONTACT CARDS
        ====================================================== */}

        <section className="relative z-20 -mt-7 px-5 md:px-8 lg:px-14">

          <div className="mx-auto grid max-w-[1250px] gap-5 md:grid-cols-3">


            {/* VISIT US */}

            <div
              className="
                group
                rounded-[26px]
                border
                border-[#E3ECE4]
                bg-white/90
                p-6
                shadow-[0_12px_35px_rgba(18,65,43,0.06)]
                backdrop-blur-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-white
                hover:shadow-[0_20px_40px_rgba(18,65,43,0.11)]
              "
            >

              <div className="flex items-start gap-4">

                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#EAF5E6]
                    text-[#075B3A]
                    transition-all
                    duration-300
                    group-hover:bg-[#075B3A]
                    group-hover:text-white
                  "
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M20 10.5C20 15.5 12 21 12 21S4 15.5 4 10.5a8 8 0 1 1 16 0Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <circle
                      cx="12"
                      cy="10.5"
                      r="2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>

                <div>

                  <p
                    className="
                      text-[11px]
                      font-semibold
                      uppercase
                      tracking-[0.15em]
                      text-[#1F863D]
                    "
                  >
                    Location
                  </p>

                  <h2 className="mt-1 text-lg font-semibold text-[#075B3A]">
                    Visit Us
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#657269]">
                    104, Tower A, Business Zone,
                    <br />
                    Sector 50, Gurgaon - 122018
                  </p>

                </div>

              </div>

            </div>


            {/* EMAIL */}

            <div
              className="
                group
                rounded-[26px]
                border
                border-[#E3ECE4]
                bg-white/90
                p-6
                shadow-[0_12px_35px_rgba(18,65,43,0.06)]
                backdrop-blur-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-white
                hover:shadow-[0_20px_40px_rgba(18,65,43,0.11)]
              "
            >

              <div className="flex items-start gap-4">

                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#EAF5E6]
                    text-[#075B3A]
                    transition-all
                    duration-300
                    group-hover:bg-[#075B3A]
                    group-hover:text-white
                  "
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <path
                      d="m4 7 8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>

                  <p
                    className="
                      text-[11px]
                      font-semibold
                      uppercase
                      tracking-[0.15em]
                      text-[#1F863D]
                    "
                  >
                    Write To Us
                  </p>

                  <h2 className="mt-1 text-lg font-semibold text-[#075B3A]">
                    Email Us
                  </h2>

                  <p className="mt-2 text-sm text-[#657269]">
                    support@essentiumphygen.com
                  </p>

                </div>

              </div>

            </div>


            {/* CALL */}

            <div
              className="
                group
                rounded-[26px]
                border
                border-[#E3ECE4]
                bg-white/90
                p-6
                shadow-[0_12px_35px_rgba(18,65,43,0.06)]
                backdrop-blur-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-white
                hover:shadow-[0_20px_40px_rgba(18,65,43,0.11)]
              "
            >

              <div className="flex items-start gap-4">

                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#EAF5E6]
                    text-[#075B3A]
                    transition-all
                    duration-300
                    group-hover:bg-[#075B3A]
                    group-hover:text-white
                  "
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M6.5 4h3l1.5 4-2 1.5a14 14 0 0 0 5.5 5.5l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.3 19.5 4.5 13.7 4.5 6c0-1.1.9-2 2-2Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>

                  <p
                    className="
                      text-[11px]
                      font-semibold
                      uppercase
                      tracking-[0.15em]
                      text-[#1F863D]
                    "
                  >
                    Speak With Us
                  </p>

                  <h2 className="mt-1 text-lg font-semibold text-[#075B3A]">
                    Call Us
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#657269]">
                    +91 98711 44221
                    <br />
                    Mon – Sat | 9:30 AM – 6:30 PM
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            CONTACT FORM + MAP
        ====================================================== */}

        <section
          id="contact-form"
          className="px-5 py-16 md:px-8 lg:px-14 lg:py-20"
        >

          <div
            className="
              mx-auto
              max-w-[1250px]
              overflow-hidden
              rounded-[32px]
              border
              border-[#E4ECE5]
              bg-white/90
              shadow-[0_20px_55px_rgba(18,65,43,0.07)]
              backdrop-blur-sm
            "
          >

            <div className="grid lg:grid-cols-[0.9fr_1.4fr]">

              {/* LEFT INFORMATION */}

              <div className="bg-[#F1F7EE]/90 p-8 md:p-10 lg:p-12">

                <p
                  className="
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-[#1F863D]
                  "
                >
                  Get In Touch
                </p>

                <h2
                  className="
                    mt-3
                    max-w-sm
                    text-3xl
                    font-semibold
                    leading-tight
                    text-[#075B3A]
                    md:text-4xl
                  "
                >
                  We&apos;d love to hear from you.
                </h2>

                <div className="mt-5 h-[2px] w-10 bg-[#C9A24D]" />


                {/* ADDRESS */}

                <div className="mt-8">

                  <div className="flex items-start gap-3">

                    <div
                      className="
                        mt-0.5
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-white
                        text-[#075B3A]
                        shadow-sm
                      "
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M20 10.5C20 15.5 12 21 12 21S4 15.5 4 10.5a8 8 0 1 1 16 0Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        <circle
                          cx="12"
                          cy="10.5"
                          r="2.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                      </svg>
                    </div>

                    <div>

                      <h3 className="font-semibold text-[#075B3A]">
                        Address
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#657269]">
                        Eliph Nutrition Private Limited
                        <br />
                        104, Tower A, Business Zone,
                        <br />
                        Sector 50, Gurgaon - 122018
                        <br />
                        India
                      </p>

                    </div>

                  </div>


                  {/* MAP */}

                  <div
                    className="
                      mt-6
                      overflow-hidden
                      rounded-2xl
                      border
                      border-[#D9E5DA]
                      bg-white
                      shadow-sm
                    "
                  >
                    <iframe
                      title="Essentium Phygen Location"
                      src="https://www.google.com/maps?q=Sector%2050%20Gurgaon%20Haryana&output=embed"
                      width="100%"
                      height="245"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                </div>


                {/* EMAIL */}

                <div className="mt-7 flex items-start gap-3">

                  <div
                    className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-white
                      text-[#075B3A]
                      shadow-sm
                    "
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />

                      <path
                        d="m4 7 8 6 8-6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div>

                    <h3 className="font-semibold text-[#075B3A]">
                      Email
                    </h3>

                    <p className="mt-1 text-sm text-[#657269]">
                      support@essentiumphygen.com
                    </p>

                  </div>

                </div>


                {/* TELEPHONE */}

                <div className="mt-6 flex items-start gap-3">

                  <div
                    className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-white
                      text-[#075B3A]
                      shadow-sm
                    "
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M6.5 4h3l1.5 4-2 1.5a14 14 0 0 0 5.5 5.5l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.3 19.5 4.5 13.7 4.5 6c0-1.1.9-2 2-2Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div>

                    <h3 className="font-semibold text-[#075B3A]">
                      Telephone
                    </h3>

                    <p className="mt-1 text-sm text-[#657269]">
                      +91 124 4372180
                    </p>

                  </div>

                </div>


                {/* WHATSAPP */}

                <div className="mt-6 flex items-start gap-3">

                  <div
                    className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-white
                      text-[#075B3A]
                      shadow-sm
                    "
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.2A8 8 0 1 1 20 11.5Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M9 9.5c.3 1.5 1.5 3 3.5 4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div>

                    <h3 className="font-semibold text-[#075B3A]">
                      WhatsApp
                    </h3>

                    <p className="mt-1 text-sm text-[#657269]">
                      +91 98711 44221
                    </p>

                  </div>

                </div>

              </div>


              {/* =================================================
                  RIGHT FORM
              ================================================= */}

              <div className="bg-white/80 p-8 md:p-10 lg:p-12">

                <p
                  className="
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-[#1F863D]
                  "
                >
                  Send Us A Message
                </p>

                <h2 className="mt-3 text-3xl font-semibold text-[#075B3A] md:text-4xl">
                  How can we help?
                </h2>

                <div className="mt-5 h-[2px] w-10 bg-[#C9A24D]" />


                <form className="mt-9 space-y-6">

                  {/* NAME */}

                  <div className="grid gap-5 md:grid-cols-2">

                    <div>

                      <label className="mb-2 block text-sm font-medium text-[#26352D]">
                        First Name *
                      </label>

                      <input
                        type="text"
                        placeholder="Enter your first name"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-[#DCE5DD]
                          bg-[#FCFDFC]
                          px-4
                          text-sm
                          text-[#26352D]
                          outline-none
                          transition
                          focus:border-[#1F863D]
                          focus:bg-white
                          focus:ring-4
                          focus:ring-[#1F863D]/10
                        "
                      />

                    </div>


                    <div>

                      <label className="mb-2 block text-sm font-medium text-[#26352D]">
                        Last Name *
                      </label>

                      <input
                        type="text"
                        placeholder="Enter your last name"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-[#DCE5DD]
                          bg-[#FCFDFC]
                          px-4
                          text-sm
                          text-[#26352D]
                          outline-none
                          transition
                          focus:border-[#1F863D]
                          focus:bg-white
                          focus:ring-4
                          focus:ring-[#1F863D]/10
                        "
                      />

                    </div>

                  </div>


                  {/* EMAIL */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-[#26352D]">
                      Email *
                    </label>

                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-[#DCE5DD]
                        bg-[#FCFDFC]
                        px-4
                        text-sm
                        text-[#26352D]
                        outline-none
                        transition
                        focus:border-[#1F863D]
                        focus:bg-white
                        focus:ring-4
                        focus:ring-[#1F863D]/10
                      "
                    />

                  </div>


                  {/* PHONE */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-[#26352D]">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-[#DCE5DD]
                        bg-[#FCFDFC]
                        px-4
                        text-sm
                        text-[#26352D]
                        outline-none
                        transition
                        focus:border-[#1F863D]
                        focus:bg-white
                        focus:ring-4
                        focus:ring-[#1F863D]/10
                      "
                    />

                  </div>


                  {/* MESSAGE */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-[#26352D]">
                      Message *
                    </label>

                    <textarea
                      rows={6}
                      placeholder="Tell us how we can help..."
                      className="
                        w-full
                        resize-none
                        rounded-xl
                        border
                        border-[#DCE5DD]
                        bg-[#FCFDFC]
                        px-4
                        py-4
                        text-sm
                        text-[#26352D]
                        outline-none
                        transition
                        focus:border-[#1F863D]
                        focus:bg-white
                        focus:ring-4
                        focus:ring-[#1F863D]/10
                      "
                    />

                  </div>


                  {/* BUTTON */}

                  <button
                    type="submit"
                    className="
                      group
                      inline-flex
                      items-center
                      gap-3
                      rounded-full
                      bg-[#075B3A]
                      px-9
                      py-3.5
                      text-sm
                      font-semibold
                      text-white
                      shadow-[0_10px_25px_rgba(7,91,58,0.15)]
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:bg-[#06482F]
                      hover:shadow-[0_15px_30px_rgba(7,91,58,0.22)]
                    "
                  >
                    SEND MESSAGE

                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    >
                      <path
                        d="M5 12h14"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                      <path
                        d="m13 6 6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                  </button>

                </form>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            RETAIL AVAILABILITY
        ====================================================== */}

        <section
          className="
            relative
            overflow-hidden
            bg-transparent
            px-5
            py-16
            md:px-8
            lg:px-14
            lg:py-20
          "
        >

          {/* Decorative Elements */}

          <div
            className="
              pointer-events-none
              absolute
              -left-24
              top-10
              h-56
              w-56
              rounded-full
              bg-[#DDEED7]/45
              blur-3xl
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -right-24
              bottom-0
              h-72
              w-72
              rounded-full
              bg-[#E4F0DF]/45
              blur-3xl
            "
          />


          <div className="relative z-10 mx-auto max-w-[1250px]">

            {/* SECTION HEADING */}

            <div className="mx-auto max-w-2xl text-center">

              <div className="flex items-center justify-center gap-3">

                <span className="h-[2px] w-10 bg-[#C9A24D]" />

                <span
                  className="
                    text-[11px]
                    font-semibold
                    uppercase
                    tracking-[0.25em]
                    text-[#1F863D]
                  "
                >
                  Retail Availability
                </span>

                <span className="h-[2px] w-10 bg-[#C9A24D]" />

              </div>

              <h2
                className="
                  mt-4
                  text-3xl
                  font-semibold
                  tracking-[-0.03em]
                  text-[#075B3A]
                  md:text-4xl
                  lg:text-[42px]
                "
              >
                Find Us Near You
              </h2>

              <p
                className="
                  mx-auto
                  mt-4
                  max-w-xl
                  text-sm
                  leading-6
                  text-[#657269]
                  md:text-base
                "
              >
                Our products are available at retail outlets near you and
                through leading online platforms.
              </p>

            </div>


            {/* PLATFORM CARDS */}

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">

              {/* AMAZON */}

              <a
                href="#"
                aria-label="Buy on Amazon"
                className="
                  group
                  relative
                  flex
                  min-h-[150px]
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-[26px]
                  border
                  border-[#DCE8DD]
                  bg-white/90
                  px-8
                  py-7
                  shadow-[0_12px_35px_rgba(18,65,43,0.06)]
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#C9A24D]/50
                  hover:bg-white
                  hover:shadow-[0_20px_45px_rgba(18,65,43,0.12)]
                "
              >

                <span
                  className="
                    absolute
                    left-0
                    top-0
                    h-[3px]
                    w-0
                    bg-[#C9A24D]
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />

                <div
                  className="
                    flex
                    h-full
                    w-full
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#FAFCF9]/90
                    px-5
                    transition-colors
                    duration-300
                    group-hover:bg-[#F3F8EF]
                  "
                >
                  <img
                    src="/images/amazon-logo.png"
                    alt="Amazon"
                    className="
                      max-h-[82px]
                      max-w-[235px]
                      object-contain
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  />
                </div>

              </a>


              {/* BLINKIT */}

              <a
                href="#"
                aria-label="Buy on Blinkit"
                className="
                  group
                  relative
                  flex
                  min-h-[150px]
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-[26px]
                  border
                  border-[#DCE8DD]
                  bg-white/90
                  px-8
                  py-7
                  shadow-[0_12px_35px_rgba(18,65,43,0.06)]
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#C9A24D]/50
                  hover:bg-white
                  hover:shadow-[0_20px_45px_rgba(18,65,43,0.12)]
                "
              >

                <span
                  className="
                    absolute
                    left-0
                    top-0
                    h-[3px]
                    w-0
                    bg-[#C9A24D]
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />

                <div
                  className="
                    flex
                    h-full
                    w-full
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#FAFCF9]/90
                    px-5
                    transition-colors
                    duration-300
                    group-hover:bg-[#F3F8EF]
                  "
                >
                  <img
                    src="/images/blinkit-logo.png"
                    alt="Blinkit"
                    className="
                      max-h-[105px]
                      max-w-[145px]
                      object-contain
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  />
                </div>

              </a>


              {/* FLIPKART */}

              <a
                href="#"
                aria-label="Buy on Flipkart"
                className="
                  group
                  relative
                  flex
                  min-h-[150px]
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-[26px]
                  border
                  border-[#DCE8DD]
                  bg-white/90
                  px-8
                  py-7
                  shadow-[0_12px_35px_rgba(18,65,43,0.06)]
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#C9A24D]/50
                  hover:bg-white
                  hover:shadow-[0_20px_45px_rgba(18,65,43,0.12)]
                "
              >

                <span
                  className="
                    absolute
                    left-0
                    top-0
                    h-[3px]
                    w-0
                    bg-[#C9A24D]
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />

                <div
                  className="
                    flex
                    h-full
                    w-full
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#FAFCF9]/90
                    px-5
                    transition-colors
                    duration-300
                    group-hover:bg-[#F3F8EF]
                  "
                >
                  <img
                    src="/images/flipkart-logo.png"
                    alt="Flipkart"
                    className="
                      max-h-[100px]
                      max-w-[245px]
                      object-contain
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  />
                </div>

              </a>

            </div>


            {/* BOTTOM NOTE */}

            <div className="mt-8 flex items-center justify-center gap-2 text-center">

              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24D]" />

              <p className="text-xs font-medium tracking-wide text-[#657269]">
                Shop conveniently, wherever you are.
              </p>

              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24D]" />

            </div>

          </div>

        </section>

      </div>

    </div>
  );
}