"use client";

import Image from "next/image";

/* =========================================================
   ABOUT PAGE IMAGES
========================================================= */

const aboutImages = {
  technology:
    "https://static.wixstatic.com/media/2a37a4_9a4bf56f31ac4b3aab698c21c03f2505~mv2.jpg/v1/crop/x_503,y_0,w_1937,h_2533/fill/w_232,h_303,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/TECHNOLOGY.jpg",

  people:
    "https://static.wixstatic.com/media/2a37a4_e7576c05c2224202b6f3f43b165eb764~mv2.jpg/v1/crop/x_638,y_0,w_1784,h_2333/fill/w_232,h_303,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/PEOPLE.jpg",

  nutrition:
    "https://static.wixstatic.com/media/2a37a4_6bc67416a65b4809a38504e6e1d9f4cd~mv2.jpg/v1/crop/x_591,y_911,w_1141,h_1492/fill/w_232,h_303,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_400220959_edited.jpg",

  lifestyle:
    "https://static.wixstatic.com/media/2a37a4_ed098e1957c64da699c0e9222736b407~mv2.jpg/v1/fill/w_571,h_325,fp_0.67_0.34,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/About%20us%202.jpg",

  family:
    "https://static.wixstatic.com/media/2a37a4_9ae6ff2dc6cd44ee97349122ae0d7af5~mv2.jpg/v1/fill/w_571,h_325,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/About%20us%201.jpg",
};


/* =========================================================
   FEATURE CARDS
========================================================= */

const focusCards = [
  {
    title: "TECHNOLOGY",
    subtitle: "Research. Innovation. Excellence.",
    image: aboutImages.technology,
    icon: "flask",
  },
  {
    title: "PEOPLE",
    subtitle: "Caring. Trusted. Committed.",
    image: aboutImages.people,
    icon: "leaf",
  },
  {
    title: "NUTRITION",
    subtitle: "Purity. Balance. Wellness.",
    image: aboutImages.nutrition,
    icon: "leaf",
  },
];


/* =========================================================
   BRAND PROMISE ITEMS
========================================================= */

const promiseItems = [
  {
    title: "Pure Ingredients",
    icon: "leaf",
  },
  {
    title: "Transparent Process",
    icon: "flask",
  },
  {
    title: "Quality Assured",
    icon: "shield",
  },
  {
    title: "Customer Focused",
    icon: "users",
  },
];


/* =========================================================
   TECHNOLOGIES
========================================================= */

const technologies = [
  "“TRANSDERMAL PATCHES” for instant and long-lasting relief",
  "“OPTIMUM CONCENTRATED EXTRACT” for increased efficacy",
  "“QUICK-ABSORB TECHNOLOGY” for fast and long-lasting relief",
  "“PLANT PROFUSION” of botanicals rich in vitamins, minerals and antioxidants",
  "“NANO TECHNOLOGY” for faster absorption and zero-toxicity",
];


/* =========================================================
   LEAF ICON
========================================================= */

function LeafIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 4C12 4 6 7 5 14c-.4 3 1.5 5 4 5 7 0 9-8 11-15Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M5 19c2-4 5-7 9-9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}


/* =========================================================
   FLASK ICON
========================================================= */

function FlaskIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 3h6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <path
        d="M10 3v6.2L5.2 17.5A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-3L14 9.2V3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M7.3 16h9.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}


/* =========================================================
   SHIELD ICON
========================================================= */

function ShieldIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3 19 6v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <path
        d="m9 12 2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


/* =========================================================
   USERS ICON
========================================================= */

function UsersIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="9"
        cy="8"
        r="3"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      <path
        d="M3.5 19c.5-3.2 2.4-5 5.5-5s5 1.8 5.5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <path
        d="M16 6.5a2.5 2.5 0 0 1 0 5M18 14c1.5.7 2.4 2 2.7 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}


/* =========================================================
   FEATURE ICON
========================================================= */

function FocusIcon({ type }) {
  if (type === "flask") {
    return <FlaskIcon className="h-7 w-7" />;
  }

  return <LeafIcon className="h-7 w-7" />;
}


/* =========================================================
   PROMISE ICON
========================================================= */

function PromiseIcon({ type }) {
  if (type === "flask") {
    return <FlaskIcon className="h-6 w-6" />;
  }

  if (type === "shield") {
    return <ShieldIcon className="h-6 w-6" />;
  }

  if (type === "users") {
    return <UsersIcon className="h-6 w-6" />;
  }

  return <LeafIcon className="h-6 w-6" />;
}


/* =========================================================
   ABOUT COMPONENT
========================================================= */

export default function About() {
  return (
    <main
  className="overflow-hidden text-[#173A2A] bg-cover bg-center bg-repeat"
  style={{
    backgroundImage: "url('/images/website-background.png')",
  }}
>


      {/* =====================================================
          HERO / INTRO
      ===================================================== */}

     <section className="relative overflow-hidden bg-transparent">


        {/* Background Glow */}

        <div className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#E1EEDC] opacity-80 blur-2xl" />

        <div className="pointer-events-none absolute -right-40 top-20 h-[400px] w-[400px] rounded-full bg-[#E6F0E0] opacity-90 blur-3xl" />


        {/* Left Botanical Decoration */}

        <div className="pointer-events-none absolute -left-4 top-24 hidden opacity-50 lg:block">

          <svg
            width="170"
            height="260"
            viewBox="0 0 170 260"
            fill="none"
          >

            <path
              d="M20 245C45 190 70 130 120 40"
              stroke="#9FC39A"
              strokeWidth="1.2"
            />

            <path
              d="M38 200C20 175 12 155 10 130"
              stroke="#9FC39A"
              strokeWidth="1.2"
            />

            <path
              d="M53 168C35 150 30 130 31 111"
              stroke="#9FC39A"
              strokeWidth="1.2"
            />

            <path
              d="M70 130C58 106 60 85 68 66"
              stroke="#9FC39A"
              strokeWidth="1.2"
            />

            <path
              d="M91 94C84 72 91 52 104 36"
              stroke="#9FC39A"
              strokeWidth="1.2"
            />

          </svg>

        </div>


        {/* Right Botanical */}

        <div className="pointer-events-none absolute -right-8 top-16 hidden opacity-60 lg:block">

          <LeafIcon className="h-40 w-40 rotate-[-20deg] text-[#A9C99F]" />

        </div>


        <div className="relative z-10 mx-auto max-w-[1250px] px-5 pb-16 pt-14 md:px-8 lg:px-10 lg:pb-20 lg:pt-16">


          {/* Heading */}

          <div className="mx-auto max-w-4xl text-center">

            <div className="flex items-center justify-center gap-4">

              <span className="h-px w-10 bg-[#C9A24D]" />

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#075B3A]">
                About Us
              </p>

              <span className="h-px w-10 bg-[#C9A24D]" />

            </div>


            <h1 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.035em] text-[#075B3A] sm:text-5xl lg:text-6xl">

              Science.

              <span className="text-[#4D8D52]">
                {" "}Nature.
              </span>

              <span className="italic">
                {" "}Wellness.
              </span>

            </h1>


            <p className="mt-4 text-sm text-[#647269] md:text-base">
              The Power of Nature, Backed by Science
            </p>


            <div className="mt-5 flex items-center justify-center gap-3">

              <span className="h-px w-12 bg-[#C9A24D]" />

              <LeafIcon className="h-5 w-5 text-[#C9A24D]" />

              <span className="h-px w-12 bg-[#C9A24D]" />

            </div>

          </div>


          {/* =================================================
              THREE FEATURE CARDS
          ================================================= */}

          <div className="mt-12 grid gap-7 md:grid-cols-3">

            {focusCards.map((card) => (

              <div
                key={card.title}
                className="group relative overflow-hidden rounded-[28px] border border-white bg-white p-2 shadow-[0_16px_45px_rgba(25,72,43,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_55px_rgba(25,72,43,0.14)]"
              >


                {/* Image */}

                <div className="relative h-[310px] overflow-hidden rounded-[22px]">

                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

                </div>


                {/* Floating Icon */}

                <div className="relative z-10 mx-auto -mt-8 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#C9A24D] bg-white text-[#1F863D] shadow-[0_8px_20px_rgba(20,70,40,0.12)]">

                  <FocusIcon type={card.icon} />

                </div>


                <div className="px-4 pb-5 pt-3 text-center">

                  <h2 className="text-base font-semibold tracking-wide text-[#075B3A]">
                    {card.title}
                  </h2>

                  <p className="mt-1 text-xs text-[#68746D]">
                    {card.subtitle}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          BOTANICAL SCIENCE
      ===================================================== */}

      <section className="relative px-5 py-14 md:px-8 lg:px-10 lg:py-20">

        <div className="mx-auto max-w-[1150px]">

          <div className="relative overflow-hidden rounded-[32px] border border-[#E3ECE2] bg-white px-6 py-10 shadow-[0_15px_45px_rgba(25,72,43,0.05)] md:px-12 lg:px-16 lg:py-14">


            {/* Background Glow */}

            <div className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-[#EAF4E6] blur-2xl" />

            <div className="pointer-events-none absolute -bottom-28 -left-20 h-60 w-60 rounded-full bg-[#F0F6EC] blur-2xl" />


            <div className="relative z-10">


              {/* Heading */}

              <div className="text-center">

                <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#173A2A] md:text-3xl">

                  PIONEERING BOTANICAL SCIENCE

                  <span className="block">
                    FOR YOUR HEALTH &amp; WELLNESS
                  </span>

                </h2>


                <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-[#1F863D]">

                  AT ESSENTIUM PHYGEN,

                  <span className="normal-case tracking-normal text-[#657269]">
                    {" "}
                    Powered by Nature, Backed by Science
                  </span>

                </p>


                <div className="mx-auto mt-5 flex items-center justify-center gap-3">

                  <span className="h-px w-12 bg-[#C9A24D]" />

                  <LeafIcon className="h-5 w-5 text-[#C9A24D]" />

                  <span className="h-px w-12 bg-[#C9A24D]" />

                </div>

              </div>


              {/* Description */}

              <div className="mx-auto mt-8 max-w-4xl space-y-5 text-center text-sm leading-7 text-[#5F6D64]">

                <p>
                  We bring the best of nature and the advances of modern
                  science to create high-quality, innovative products that
                  promote overall health and well-being.
                </p>

                <p>
                  With a deep commitment to purity, efficacy, and
                  sustainability, our products are carefully formulated using
                  natural ingredients backed by scientific research. From
                  herbal extracts to nutraceuticals, every product we offer is
                  designed to support a healthier, more vibrant life.
                </p>

                <p>
                  At Essentium Phygen, we believe in the power of nature,
                  enhanced by science, to deliver real results. Whether you&apos;re
                  looking to boost immunity, improve energy, or support overall
                  wellness, our solutions are here to help you live better,
                  naturally.
                </p>

              </div>


              {/* Purpose */}

              <div className="mx-auto mt-10 max-w-3xl text-center">

                <div className="flex items-center justify-center gap-3">

                  <span className="h-px w-10 bg-[#C9A24D]" />

                  <h3 className="text-lg font-medium text-[#173A2A]">
                    OUR PURPOSE
                  </h3>

                  <span className="h-px w-10 bg-[#C9A24D]" />

                </div>


                <p className="mt-4 text-sm leading-7 text-[#5F6D64]">
                  We aim to bridge the gap between traditional herbal knowledge
                  and modern innovation, creating solutions that are not only
                  effective but also safe and sustainable. Our mission is to
                  help you make informed choices for a healthier tomorrow.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BRAND PROMISE
      ===================================================== */}

     <section className="bg-transparent px-5 py-14 md:px-8 lg:px-10 lg:py-20">

        <div className="mx-auto grid max-w-[1250px] overflow-hidden rounded-[32px] bg-white shadow-[0_15px_45px_rgba(25,72,43,0.06)] lg:grid-cols-2">


          {/* TEXT */}

          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">

            <div className="flex items-center gap-3">

              <span className="h-px w-10 bg-[#C9A24D]" />

              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#075B3A]">
                Our Brand Promise
              </span>

            </div>


            <h2 className="mt-5 text-3xl font-medium leading-tight text-[#075B3A] md:text-4xl">

              Quality You Can

              <span className="italic text-[#4D8D52]">
                {" "}Trust
              </span>

            </h2>


            <p className="mt-6 text-sm leading-7 text-[#5F6D64]">
              We are committed to the safety and effectiveness of our products
              through usage of only unadulterated and safe natural ingredients
              in our formulations. Our commitment extends to every step of
              customer interaction including the mention of accurate
              information on the product label to empower you in making
              informed health choices.
            </p>


            <p className="mt-4 text-sm leading-7 text-[#5F6D64]">
              We believe in the significance, effectiveness, safety and usage
              of right ingredients as we continuously strive to promote healthy
              living through healthy-active diet and active lifestyle.
            </p>


            {/* Promise Items */}

            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">

              {promiseItems.map((item) => (

                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E4ECE2] bg-[#FAFCF9] px-3 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_10px_25px_rgba(25,72,43,0.08)]"
                >

                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF4E6] text-[#1F863D]">

                    <PromiseIcon type={item.icon} />

                  </div>


                  <p className="mt-3 text-[11px] font-medium leading-4 text-[#294337]">
                    {item.title}
                  </p>

                </div>

              ))}

            </div>

          </div>


          {/* IMAGE 4 */}

          <div className="relative min-h-[360px] lg:min-h-[520px]">

            <Image
              src={aboutImages.lifestyle}
              alt="Healthy active lifestyle"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#075B3A]/10 to-transparent" />

          </div>

        </div>

      </section>


      {/* =====================================================
          TECHNOLOGY SECTION
      ===================================================== */}

      <section className="px-5 py-14 md:px-8 lg:px-10 lg:py-20">

        <div className="mx-auto grid max-w-[1250px] overflow-hidden rounded-[32px] bg-white shadow-[0_15px_45px_rgba(25,72,43,0.06)] lg:grid-cols-2">


          {/* IMAGE 5 */}

          <div className="relative min-h-[340px] lg:min-h-[470px]">

            <Image
              src={aboutImages.family}
              alt="Family enjoying a healthy lifestyle"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#F8FBF6]/10" />

          </div>


          {/* CONTENT */}

          <div className="relative flex flex-col justify-center overflow-hidden bg-[#F8FBF6] p-8 md:p-12 lg:p-14">


            {/* Decorative Leaf */}

            <div className="pointer-events-none absolute -bottom-10 -right-8 opacity-20">

              <LeafIcon className="h-48 w-48 rotate-[-25deg] text-[#1F863D]" />

            </div>


            <div className="relative z-10">

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-[#C9A24D]" />

                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#075B3A]">
                  Innovation
                </span>

              </div>


              <h2 className="mt-5 max-w-lg text-3xl font-medium leading-tight text-[#075B3A] md:text-4xl">

                Innovative Technologies

                <span className="block">

                  for Maximum

                  <span className="italic text-[#4D8D52]">
                    {" "}Health Benefits
                  </span>

                </span>

              </h2>


              {/* Technology List */}

              <div className="mt-8 space-y-4">

                {technologies.map((technology, index) => (

                  <div
                    key={technology}
                    className="flex items-start gap-4"
                  >

                    <div className="relative flex shrink-0 flex-col items-center">

                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F2E4] text-[#1F863D]">

                        <span className="text-xs font-semibold">
                          {index + 1}
                        </span>

                      </div>


                      {index !== technologies.length - 1 && (

                        <span className="absolute top-8 h-7 w-px bg-[#C9DCC5]" />

                      )}

                    </div>


                    <p className="pt-1 text-sm leading-6 text-[#53635A]">
                      {technology}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL BRAND STATEMENT
      ===================================================== */}

   <section className="relative bg-transparent px-5 py-14 text-center md:px-8">

        <div className="mx-auto max-w-3xl">

          <LeafIcon className="mx-auto h-8 w-8 text-[#1F863D]" />


          <h2 className="mt-4 text-2xl font-medium text-[#075B3A] md:text-3xl">
            Nature at the heart. Science in every solution.
          </h2>


          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#5F6D64]">
            Essentium Phygen combines the wisdom of nature with modern
            scientific innovation to support healthier, more active living.
          </p>

        </div>

      </section>

    </main>
  );
}