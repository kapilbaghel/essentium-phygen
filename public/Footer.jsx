"use client";

import Link from "next/link";
import SvgLogo from "./svg-logo2";

export default function Footer() {
  return (
    <footer className="px-3 pb-3 pt-3 sm:px-5 lg:px-6 lg:pt-8">
      <div
        className="
          relative
          mx-auto
          max-w-[1440px]
          overflow-hidden
          rounded-[24px]
          border
          border-[#e6eee7]
          bg-[#f8fcf8]
          shadow-[0_8px_35px_rgba(18,65,43,0.08)]
          transition-shadow
          duration-500
          hover:shadow-[0_12px_45px_rgba(18,65,43,0.12)]
          animate-in
          fade-in
          slide-in-from-bottom-4
          duration-700
          ease-out
        "
      >

        {/* =====================================================
            DECORATIVE LEAF - LEFT
        ====================================================== */}

        <div className="pointer-events-none absolute bottom-[105px] left-[-15px] opacity-45 sm:left-0 [animation:float-leaf-left_6s_ease-in-out_infinite]">
          <svg
            width="125"
            height="170"
            viewBox="0 0 125 170"
            fill="none"
          >
            <path
              d="M5 165C19 137 34 110 61 92"
              stroke="#7cae70"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <path
              d="M20 143C5 132 2 115 5 100C20 104 31 118 28 132"
              fill="#b7d7ae"
              fillOpacity="0.55"
            />

            <path
              d="M32 122C18 108 18 91 24 78C38 84 47 99 43 113"
              fill="#b7d7ae"
              fillOpacity="0.55"
            />

            <path
              d="M48 102C39 84 44 68 54 58C64 68 67 84 58 97"
              fill="#b7d7ae"
              fillOpacity="0.5"
            />

            <path
              d="M15 153C31 153 45 144 52 132C36 128 22 134 15 153Z"
              fill="#9fc997"
              fillOpacity="0.45"
            />

            <path
              d="M38 124C53 127 67 119 74 106C58 102 45 109 38 124Z"
              fill="#9fc997"
              fillOpacity="0.4"
            />
          </svg>
        </div>


        {/* =====================================================
            DECORATIVE LEAF - RIGHT
        ====================================================== */}

        <div className="pointer-events-none absolute bottom-[105px] right-[-15px] rotate-[10deg] opacity-45 sm:right-0 [animation:float-leaf-right_7s_ease-in-out_infinite]">
          <svg
            width="125"
            height="170"
            viewBox="0 0 125 170"
            fill="none"
          >
            <path
              d="M120 165C106 137 91 110 64 92"
              stroke="#7cae70"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <path
              d="M105 143C120 132 123 115 120 100C105 104 94 118 97 132"
              fill="#b7d7ae"
              fillOpacity="0.55"
            />

            <path
              d="M93 122C107 108 107 91 101 78C87 84 78 99 82 113"
              fill="#b7d7ae"
              fillOpacity="0.55"
            />

            <path
              d="M77 102C86 84 81 68 71 58C61 68 58 84 67 97"
              fill="#b7d7ae"
              fillOpacity="0.5"
            />

            <path
              d="M110 153C94 153 80 144 73 132C89 128 103 134 110 153Z"
              fill="#9fc997"
              fillOpacity="0.45"
            />

            <path
              d="M87 124C72 127 58 119 51 106C67 102 80 109 87 124Z"
              fill="#9fc997"
              fillOpacity="0.4"
            />
          </svg>
        </div>


        {/* =====================================================
            MAIN FOOTER
        ====================================================== */}

        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 xl:px-16">

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.4fr] lg:gap-10 xl:gap-14">


            {/* =================================================
                BRAND COLUMN
            ================================================= */}

            <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 [animation-delay:80ms] [animation-fill-mode:backwards]">

              {/* Logo */}

              <Link
                href="/"
                className="inline-flex transition-transform duration-300 hover:scale-105 active:scale-95"
                aria-label="Essentium Phygen Home"
              >
                <SvgLogo />
              </Link>


              {/* Description */}

              <p
                className="
                  mt-7
                  max-w-[340px]
                  text-[14px]
                  leading-7
                  text-[#344139]
                  sm:text-[15px]
                "
              >
                Essentium Phygen is dedicated to your everyday wellness
                with plant-powered formulations, advanced science and
                uncompromising quality.
              </p>


              {/* Brand Features */}

              <div className="mt-8 grid max-w-[360px] grid-cols-2 gap-x-8 gap-y-7">

                {/* Clinically Tested */}

                <Feature
                  icon={<ClinicalIcon />}
                  title="Clinically"
                  subtitle="Tested"
                />

                {/* Botanical Ingredients */}

                <Feature
                  icon={<LeafIcon />}
                  title="Botanical"
                  subtitle="Ingredients"
                />

                {/* Made in India */}

                <Feature
                  icon={<IndiaIcon />}
                  title="Made in"
                  subtitle="India"
                />

                {/* Quality Assured */}

                <Feature
                  icon={<ShieldIcon />}
                  title="Quality"
                  subtitle="Assured"
                />

              </div>

            </div>


            {/* =================================================
                SHOP
            ================================================= */}

            <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 [animation-delay:160ms] [animation-fill-mode:backwards]">
              <FooterColumn title="SHOP">

                <FooterLink href="/shop/pain-management">
                  Pain Management
                </FooterLink>

                <FooterLink href="/shop/skin-hair-care">
                  Skin & Hair Care
                </FooterLink>

                <FooterLink href="/shop/vitamins-supplements">
                  Vitamins & Supplements
                </FooterLink>

                <FooterLink href="/shop/sleep-stress">
                  Sleep & Stress Management
                </FooterLink>

                <FooterLink href="/shop/wellness-combos">
                  Wellness Combos
                </FooterLink>

                <FooterLink href="/shop">
                  Shop All Products
                </FooterLink>

              </FooterColumn>
            </div>


            {/* =================================================
                QUICK LINKS
            ================================================= */}

            <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 [animation-delay:240ms] [animation-fill-mode:backwards]">
              <FooterColumn title="QUICK LINKS">

                <FooterLink href="/about-us">
                  About Us
                </FooterLink>

                <FooterLink href="/our-science">
                  Our Science
                </FooterLink>

                <FooterLink href="/blog">
                  Blog
                </FooterLink>

                <FooterLink href="/faq">
                  FAQ
                </FooterLink>

                <FooterLink href="/contact-us">
                  Contact Us
                </FooterLink>

                <FooterLink href="/store-policy">
                  Store Policy
                </FooterLink>

                <FooterLink href="/shipping-returns">
                  Shipping & Returns
                </FooterLink>

                <FooterLink href="/terms-conditions">
                  Terms & Conditions
                </FooterLink>

              </FooterColumn>
            </div>


            {/* =================================================
                NEWSLETTER
            ================================================= */}

            <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 [animation-delay:320ms] [animation-fill-mode:backwards]">

              <FooterHeading>
                STAY UPDATED
              </FooterHeading>


              <p className="mt-6 max-w-[390px] text-[14px] leading-7 text-[#344139] sm:text-[15px]">
                Subscribe to our newsletter for the latest updates,
                offers and wellness tips.
              </p>


              {/* Newsletter */}

              <form
                onSubmit={(e) => e.preventDefault()}
                className="
                  group
                  mt-7
                  flex
                  h-[58px]
                  w-full
                  max-w-[450px]
                  items-center
                  rounded-full
                  border
                  border-[#dce5dd]
                  bg-white
                  p-1
                  shadow-[0_3px_15px_rgba(18,65,43,0.04)]
                  transition-all
                  duration-300
                  focus-within:border-[#79a98a]
                  focus-within:shadow-[0_6px_22px_rgba(18,65,43,0.1)]
                "
              >

                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="
                    min-w-0
                    flex-1
                    bg-transparent
                    px-5
                    text-[14px]
                    text-[#17251d]
                    outline-none
                    placeholder:text-[#8d9890]
                  "
                />

                <button
                  type="submit"
                  className="
                    group/btn
                    flex
                    h-[50px]
                    shrink-0
                    items-center
                    gap-2
                    rounded-full
                    bg-[#075b3a]
                    px-6
                    text-[14px]
                    font-semibold
                    text-white
                    transition-all
                    duration-300
                    hover:bg-[#06482f]
                    hover:scale-[1.03]
                    active:scale-95
                    sm:px-7
                  "
                >
                  <span>Subscribe</span>

                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5"
                  >
                    <path
                      d="M21 3 10 14"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <path
                      d="m21 3-7 18-4-7-7-4 18-7Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

              </form>


              {/* Divider */}

              <div className="my-8 h-px bg-[#dfe8df]" />


              {/* Benefits */}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <Benefit
                  icon={<TruckIcon />}
                  title="Free Shipping"
                  description="on orders above ₹499"
                />

                <Benefit
                  icon={<OfferIcon />}
                  title="Up to 20% Off"
                  description="on selected products"
                />

                <Benefit
                  icon={<LockIcon />}
                  title="Secure Payments"
                  description="100% safe & secure"
                />

              </div>

            </div>

          </div>

        </div>


        {/* =====================================================
            BOTTOM BAR
        ====================================================== */}

        <div
          className="
            relative
            z-20
            flex
            flex-col
            gap-5
            bg-[#04552f]
            px-6
            py-6
            text-white
            sm:px-10
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:px-14
            xl:px-16
          "
        >

          {/* Copyright + Policies */}

          <div
            className="
              flex
              flex-wrap
              items-center
              gap-x-4
              gap-y-2
              text-[12px]
              sm:text-[13px]
              lg:text-[14px]
            "
          >

            <span>
              © 2025 Essentium Phygen. All Rights Reserved.
            </span>

            <span className="hidden text-white/40 sm:inline">
              |
            </span>

            <Link
              href="/privacy-policy"
              className="transition-all duration-200 hover:text-[#b8e08b] hover:-translate-y-0.5 inline-block"
            >
              Privacy Policy
            </Link>

            <span className="hidden text-white/40 sm:inline">
              |
            </span>

            <Link
              href="/disclaimer"
              className="transition-all duration-200 hover:text-[#b8e08b] hover:-translate-y-0.5 inline-block"
            >
              Disclaimer
            </Link>

          </div>


          {/* Social Media */}

          <div className="flex items-center gap-4">

            <span className="mr-1 text-[13px] sm:text-[14px]">
              Follow us on
            </span>

            <SocialIcon
              href="#"
              label="Instagram"
              icon={<InstagramIcon />}
            />

            <SocialIcon
              href="#"
              label="Facebook"
              icon={<FacebookIcon />}
            />

            <SocialIcon
              href="#"
              label="YouTube"
              icon={<YoutubeIcon />}
            />

            <SocialIcon
              href="#"
              label="LinkedIn"
              icon={<LinkedinIcon />}
            />

          </div>

        </div>

      </div>

      <style jsx global>{`
        @keyframes float-leaf-left {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(-3deg); }
        }
        @keyframes float-leaf-right {
          0%, 100% { transform: translateY(0px) rotate(10deg); }
          50% { transform: translateY(-12px) rotate(13deg); }
        }
      `}</style>
    </footer>
  );
}


/* ============================================================
   FOOTER COLUMN
============================================================ */

function FooterColumn({ title, children }) {
  return (
    <div>

      <FooterHeading>
        {title}
      </FooterHeading>

      <div className="mt-5 space-y-1">
        {children}
      </div>

    </div>
  );
}


/* ============================================================
   FOOTER HEADING
============================================================ */

function FooterHeading({ children }) {
  return (
    <div>

      <h3
        className="
          text-[17px]
          font-bold
          tracking-[-0.01em]
          text-[#075b3a]
          sm:text-[18px]
        "
      >
        {children}
      </h3>

      <div className="mt-3 h-[3px] w-[34px] rounded-full bg-[#69ad55] transition-all duration-500 hover:w-[54px]" />

    </div>
  );
}


/* ============================================================
   FOOTER LINK
============================================================ */

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="
        group
        flex
        items-center
        justify-between
        gap-3
        rounded-lg
        py-2
        text-[14px]
        text-[#303c34]
        transition-all
        duration-200
        hover:pl-1
        hover:text-[#075b3a]
        sm:text-[15px]
      "
    >

      <span className="transition-transform duration-200 group-hover:translate-x-0.5">{children}</span>

      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        className="
          shrink-0
          text-[#429b4d]
          opacity-0
          transition-all
          duration-200
          group-hover:translate-x-1
          group-hover:opacity-100
        "
      >
        <path
          d="m9 5 7 7-7 7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

    </Link>
  );
}


/* ============================================================
   FEATURE
============================================================ */

function Feature({ icon, title, subtitle }) {
  return (
    <div className="group flex items-center gap-3 transition-transform duration-300 hover:-translate-y-0.5">

      <div
        className="
          flex
          h-[43px]
          w-[43px]
          shrink-0
          items-center
          justify-center
          text-[#279447]
          transition-transform
          duration-300
          group-hover:scale-110
          group-hover:rotate-6
        "
      >
        {icon}
      </div>

      <div className="leading-5">
        <p className="text-[13px] font-medium text-[#344139] sm:text-[14px]">
          {title}
        </p>

        <p className="text-[13px] font-medium text-[#344139] sm:text-[14px]">
          {subtitle}
        </p>
      </div>

    </div>
  );
}


/* ============================================================
   BENEFIT
============================================================ */

function Benefit({ icon, title, description }) {
  return (
    <div className="group flex items-center gap-3">

      <div
        className="
          flex
          h-[46px]
          w-[46px]
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-[#e4f5df]
          text-[#168040]
          transition-all
          duration-300
          group-hover:scale-110
          group-hover:rotate-6
          group-hover:bg-[#d7edcf]
        "
      >
        {icon}
      </div>

      <div>

        <p className="text-[13px] font-bold text-[#075b3a] sm:text-[14px]">
          {title}
        </p>

        <p className="mt-0.5 text-[12px] leading-5 text-[#4e5c53] sm:text-[13px]">
          {description}
        </p>

      </div>

    </div>
  );
}


/* ============================================================
   SOCIAL ICON
============================================================ */

function SocialIcon({ href, label, icon }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="
        flex
        h-[40px]
        w-[40px]
        items-center
        justify-center
        rounded-full
        border
        border-white/80
        text-white
        transition-all
        duration-300
        hover:bg-white
        hover:text-[#075b3a]
        hover:scale-110
        hover:-translate-y-1
        hover:rotate-6
        active:scale-95
        sm:h-[42px]
        sm:w-[42px]
      "
    >
      {icon}
    </Link>
  );
}


/* ============================================================
   ICONS
============================================================ */

function ClinicalIcon() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
    >
      <path
        d="M15 5h10M17 5v7l-7 12c-2 4 1 9 5 9h10c4 0 7-5 5-9l-7-12V5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M13 25h14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <path
        d="M20 18v5M17.5 20.5h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}


function LeafIcon() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
    >
      <path
        d="M31 7C20 8 12 13 12 22c0 5 3 8 8 8 8 0 12-9 11-23Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M9 34c5-9 10-15 18-20"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}


function IndiaIcon() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
    >
      <path
        d="M10 31c7-12 14-18 22-21-1 10-7 20-19 21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M17 29c0-7 3-12 9-16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M8 32h25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}


function ShieldIcon() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
    >
      <path
        d="M20 5 31 9v9c0 7-4.6 12.4-11 16-6.4-3.6-11-9-11-16V9l11-4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      <path
        d="m15 20 3.2 3.2L25 16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


function TruckIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <circle
        cx="7"
        cy="18"
        r="1.7"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <circle
        cx="18"
        cy="18"
        r="1.7"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}


function OfferIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M4 7.5 7.5 4 20 16.5 16.5 20 4 7.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <circle
        cx="8"
        cy="8"
        r="1.2"
        fill="currentColor"
      />

      <path
        d="m10 15 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}


function LockIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="5"
        y="10"
        width="14"
        height="10"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      <path
        d="M8 10V7a4 4 0 0 1 8 0v3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <circle
        cx="12"
        cy="15"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}


/* ============================================================
   SOCIAL ICONS
============================================================ */

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.7"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.7"
      />

      <circle
        cx="17.5"
        cy="6.7"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}


function FacebookIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.6v8"
        fill="currentColor"
      />
    </svg>
  );
}


function YoutubeIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="3"
        y="6"
        width="18"
        height="12"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      <path
        d="m10 9 5 3-5 3V9Z"
        fill="currentColor"
      />
    </svg>
  );
}


function LinkedinIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M6 8v10M6 5.5v.1M10 18V8h4v1.5c.9-1.2 2.1-2 4-2 3 0 4 2 4 5.5V18h-4v-4.6c0-1.7-.3-2.6-1.7-2.6-1.4 0-2.3.9-2.3 2.8V18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
