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
<main className="overflow-hidden text-[#173A2A]">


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

           <div className="mt-15 flex items-center justify-center gap-4">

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

        <div className="mt-12 grid gap-4 md:grid-cols-3">

  {focusCards.map((card, index) => (

    <div
      key={card.title}
      className="
        group
        relative
        overflow-hidden
        rounded-[16px]
        border
        border-[#4D806B]
        bg-[#003F2D]
        p-3
        shadow-[0_12px_30px_rgba(0,45,30,0.18)]
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#C9A24D]
        hover:shadow-[0_20px_40px_rgba(0,45,30,0.28)]
      "
    >

      {/* IMAGE */}
      <div
        className="
          relative
          mx-auto
          aspect-square
          w-full
          max-w-[190px]
          overflow-hidden
          rounded-full
          border
          border-[#C9A24D]
          p-[2px]
        "
      >

        <div className="relative h-full w-full overflow-hidden rounded-full">

          <Image
            src={card.image}
            alt={card.title}
            fill
            sizes="(max-width: 768px) 70vw, 190px"
            priority
            className="
              object-cover
              transition-transform
              duration-700
              group-hover:scale-105
            "
          />

        </div>

      </div>


      {/* FLOATING ICON */}
      <div
        className="
          relative
          z-10
          mx-auto
          -mt-7
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          border-2
          border-[#C9A24D]
          bg-[#F8F7ED]
          text-[#075B3A]
          shadow-[0_5px_15px_rgba(0,0,0,0.25)]
        "
      >
        <FocusIcon type={card.icon} />
      </div>


      {/* CONTENT */}
      <div className="px-2 pb-3 pt-2 text-center">

        {/* TITLE */}
        <h2
          className="
            text-sm
            font-semibold
            tracking-[0.02em]
            text-white
          "
        >
          {card.title}
        </h2>


        {/* GOLD DIVIDER */}
        <div className="my-2 flex items-center justify-center gap-2">

          <span className="h-px w-10 bg-[#C9A24D]" />

          <LeafIcon
            className="
              h-3
              w-3
              text-[#C9A24D]
            "
          />

          <span className="h-px w-10 bg-[#C9A24D]" />

        </div>


        {/* SUBTITLE */}
        <p
          className="
            mx-auto
            max-w-[180px]
            text-[10px]
            leading-4
            text-[#D9E5DD]
          "
        >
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

      {/* =====================================================
    BOTANICAL SCIENCE
===================================================== */}

<section className="relative px-5 py-14 md:px-8 lg:px-10 lg:py-20">

  <div className="mx-auto max-w-[1250px]">

    {/* MAIN PREMIUM CARD */}
  <div className="relative overflow-hidden rounded-[24px] border border-[#D8B45A] bg-[#FCFCF7] px-6 py-10 shadow-[0_20px_50px_rgba(25,72,43,0.12)] md:px-12 lg:px-16 lg:py-14">

      {/* TOP RIGHT DECORATIVE LEAF */}
      <div className="pointer-events-none absolute -right-5 -top-5 opacity-[0.18]">
        <LeafIcon
          className="
            h-32
            w-32
            rotate-[-20deg]
            text-[#C9A24D]
          "
        />
      </div>

      {/* BOTTOM LEFT DECORATIVE LEAF */}
      <div className="pointer-events-none absolute -bottom-10 -left-8 opacity-[0.12]">
        <LeafIcon
          className="
            h-40
            w-40
            rotate-[25deg]
            text-[#4D8D52]
          "
        />
      </div>

      {/* SOFT BACKGROUND GLOW */}
      <div
        className="
          pointer-events-none
          absolute
          -right-24
          top-20
          h-64
          w-64
          rounded-full
          bg-[#EAF2E5]
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-24
          -left-24
          h-64
          w-64
          rounded-full
          bg-[#F1E8CC]
          opacity-40
          blur-3xl
        "
      />

      <div className="relative z-10">

        {/* =========================================
            HEADING
        ========================================= */}

        <div className="mx-auto max-w-4xl text-center">

    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#064C38] md:text-3xl lg:text-[34px]">
  INNOVATIVE DOSAGE FORMS
</h2>

<h3 className="mt-1 text-xl font-medium tracking-[0.03em] text-[#C49A45] md:text-2xl">
  FOR YOUR HEALTH &amp; WELLNESS
</h3>

          {/* GOLD DIVIDER */}
         <div className="mx-auto mt-5 flex items-center justify-center gap-3">

  <span className="h-px w-20 bg-[#C9A24D]" />

  <LeafIcon className="h-5 w-5 text-[#C9A24D]" />

  <span className="h-px w-20 bg-[#C9A24D]" />

</div>

    <p className="mt-5 text-sm font-medium text-[#53645B] md:text-base">
  ESSENTIUM is focused on a ‘Healthy Life for all’.
</p>

        </div>


        {/* =========================================
            CONTENT
        ========================================= */}

     <div className="mx-auto mt-10 max-w-[1080px] space-y-7">

  {/* ITEM 1 */}
  <div className="flex items-start gap-4">

    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#064C38]" />

    <p className="text-sm leading-7 text-[#111111] md:text-[15px]">
      Every day we face health challenges like air and water pollution,
      unhealthy food which may be either high or deficit in calories,
      sedentary lifestyle, poor posture, and stress in our personal and
      professional lives. As life expectancy rises, more and more people
      face issues such as joint pain, neck and back pain, skin ailments,
      weight gain, stress and sleep disorders, gastric trouble and low
      energy levels.
    </p>

  </div>


  {/* ITEM 2 */}
  <div className="flex items-start gap-4">

    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#064C38]" />

    <p className="text-sm leading-7 text-[#111111] md:text-[15px]">
      As our name suggests, ‘ESSENTIUM PHYGEN’ is focusing on alleviating
      ‘Essential’ health concerns using ‘Phytology’, the science of plants.
      Our Team of scientists and technologists is innovating to transform
      technology into meaningful therapies to meet the modern health needs
      of your contemporary lifestyle.
    </p>

  </div>


  {/* ITEM 3 */}
  <div className="flex items-start gap-4">

    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#064C38]" />

    <p className="text-sm leading-7 text-[#111111] md:text-[15px]">
      ESSENTIUM uses cutting edge Manufacturing and Analytical
      Methodologies to provide unique solutions to your daily health
      concerns. ESSENTIUM brings you a wide range of high-quality premium
      health products in easy-to-use innovative dosage forms covering a
      wide range of health conditions.
    </p>

  </div>


  {/* ITEM 4 */}
  <div className="flex items-start gap-4">

    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#064C38]" />

    <p className="text-sm leading-7 text-[#111111] md:text-[15px]">
      At ESSENTIUM we believe in promoting healthy living through natural
      therapies, balanced nutrition, and an active lifestyle. Join us in
      embracing a healthier, more vibrant future!
    </p>

  </div>

</div>

      </div>

    </div>

  </div>

</section>

{/* =========================================
    OUR FOUNDERS
========================================= */}


<section className="relative px-5 py-10 md:px-8 lg:px-10 lg:py-14">

  <div className="mx-auto max-w-[1150px]">

    {/* MAIN FOUNDER CARD */}
    <div
      className="
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-[#C9A24D]
        bg-[#003F2D]
        px-6
        py-10
        shadow-[0_20px_50px_rgba(0,45,30,0.25)]
        md:px-12
        md:py-12
        lg:px-16
        lg:py-14
      "
    >

      {/* INNER GOLD BORDER */}
      <div
        className="
          pointer-events-none
          absolute
          inset-[8px]
          rounded-[22px]
          border
          border-[#C9A24D]/50
        "
      />

      {/* TOP RIGHT BOTANICAL */}
      <div
        className="
          pointer-events-none
          absolute
          -right-8
          -top-8
          opacity-30
        "
      >
        <LeafIcon
          className="
            h-44
            w-44
            rotate-[-20deg]
            text-[#C9A24D]
          "
        />
      </div>

      {/* BOTTOM LEFT BOTANICAL */}
      <div
        className="
          pointer-events-none
          absolute
          -bottom-10
          -left-8
          opacity-25
        "
      >
        <LeafIcon
          className="
            h-44
            w-44
            rotate-[25deg]
            text-[#C9A24D]
          "
        />
      </div>


      {/* CONTENT */}
      <div className="relative z-10">

        {/* HEADING */}
        <div className="text-center">

          <h2
            className="
              text-3xl
              font-semibold
              tracking-[0.02em]
              text-[#F8F7ED]
              md:text-4xl
            "
          >
            OUR FOUNDERS
          </h2>

          {/* GOLD DIVIDER */}
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">

            <span className="h-px w-12 bg-[#C9A24D]" />

            <LeafIcon
              className="h-5 w-5 text-[#C9A24D]"
            />

            <span className="h-px w-12 bg-[#C9A24D]" />

          </div>

        </div>


        {/* MESSAGE AREA */}
        <div className="mx-auto mt-8 max-w-[950px]">

          <div className="relative">

            {/* LARGE QUOTE */}
            <div
              className="
                absolute
                -left-2
                -top-7
                font-serif
                text-6xl
                leading-none
                text-[#C9A24D]
                md:-left-8
                md:-top-8
                md:text-8xl
              "
            >
              “
            </div>


            {/* MESSAGE */}
            <p
              className="
                relative
                pl-10
                text-left
                text-sm
                leading-7
                text-[#F8F7ED]/90
                md:pl-14
                md:text-[15px]
                md:leading-8
              "
            >
              With over 100 years of combined senior leadership experience in
              multinational corporations, our Founders bring a unique blend of
              local insights and global best practices to ESSENTIUM PHYGEN,
              positioning us as one of India&apos;s most exciting consumer health
              brands. Their diverse expertise in Pharmaceuticals, Biotechnology,
              and Engineering fuels their ability to drive innovation, delivering
              cutting-edge dosage forms that prioritize the well-being of our
              consumers.
            </p>


            {/* SIGNATURE */}
            <div className="mt-7 flex justify-end">

              <div className="text-right">

                <div className="flex items-center justify-end gap-3">

                  <span className="h-px w-8 bg-[#C9A24D]" />

                  <span
                    className="
                      font-serif
                      text-lg
                      italic
                      text-[#D9B65D]
                      md:text-xl
                    "
                  >
                    The Founders
                  </span>

                </div>

                <div className="mt-2 flex justify-end">
                  <span className="h-px w-24 bg-[#C9A24D]/70" />
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* =====================================================
          BRAND PROMISE
      ===================================================== */}

     <section className="bg-transparent px-5 py-14 md:px-8 lg:px-10 lg:py-20">

      <div className="mx-auto grid max-w-[1250px] overflow-hidden rounded-[28px] border border-[#E3ECE2] bg-[#FCFCF7] shadow-[0_20px_50px_rgba(25,72,43,0.08)] lg:grid-cols-[1.05fr_0.95fr]">


          {/* TEXT */}

          <div className="flex flex-col justify-center bg-[#064C38] p-7 md:p-10 lg:p-12 xl:p-14">

            <div className="flex items-center gap-3">

              <span className="h-px w-10 bg-[#C9A24D]" />

             <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Our Brand Promise
              </span>

            </div>


          <h2 className="mt-5 text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-white md:text-4xl lg:text-[42px]">

              Quality You Can

         <span className="italic text-[#D9B65D]">
  {" "}Trust
</span>

            </h2>


        <p className="mt-6 max-w-[620px] text-sm leading-7 text-white/80 md:text-[14px]">
              We are committed to the safety and effectiveness of our products
              through usage of only unadulterated and safe natural ingredients
              in our formulations. Our commitment extends to every step of
              customer interaction including the mention of accurate
              information on the product label to empower you in making
              informed health choices.
            </p>


      <p className="mt-4 max-w-[620px] text-sm leading-7 text-white/80 md:text-[14px]">
              We believe in the significance, effectiveness, safety and usage
              of right ingredients as we continuously strive to promote healthy
              living through healthy-active diet and active lifestyle.
            </p>


     

          </div>


          {/* IMAGE 4 */}

        <div className="relative min-h-[360px] lg:min-h-[500px]">

            <Image
              src={aboutImages.lifestyle}
              alt="Healthy active lifestyle"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
             className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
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

          <div className="relative flex flex-col justify-center overflow-hidden bg-[#064C38] p-8 md:p-12 lg:p-14">


            {/* Decorative Leaf */}

            <div className="pointer-events-none absolute -bottom-10 -right-8 opacity-20">

              <LeafIcon className="h-48 w-48 rotate-[-25deg] text-[#C9A24D]" />

            </div>


            <div className="relative z-10">

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-[#C9A24D]" />

               <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white">
                  Innovation
                </span>

              </div>


             <h2 className="mt-5 max-w-lg text-3xl font-medium leading-tight text-white md:text-4xl">

                Innovative Technologies

                <span className="block">

                  for Maximum

                 <span className="italic text-[#D9B65D]">
                    {" "}Health Benefits
                  </span>

                </span>

              </h2>


              {/* Technology List */}

           <div className="mt-8 space-y-0">

                {technologies.map((technology, index) => (

               <div
  key={technology}
  className="flex h-14 items-center gap-4"
>

                    <div className="relative flex shrink-0 flex-col items-center">

                     <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A24D]/60 bg-white/10 text-[#C9A24D]">
                        <span className="text-xs font-semibold">
                          {index + 1}
                        </span>

                      </div>


                      {index !== technologies.length - 1 && (

                  <span className="absolute left-1/2 top-8 h-6 w-px -translate-x-1/2 bg-[#C9A24D]/40" />

                      )}

                    </div>


                   <p className="text-sm leading-6 text-white/80">
  <strong className="font-semibold text-white">
    {technology.match(/^“[^”]+”/)?.[0]}
  </strong>
  {technology.replace(/^“[^”]+”\s*/, " ")}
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

          {/* <LeafIcon className="mx-auto h-8 w-8 text-[#1F863D]" /> */}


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