"use client";

import Link from "next/link";
import SvgLogo from "./svg-logo2";
import { motion } from "motion/react";

export default function Footer() {
  return (
 <footer
  className="
    mt-[5px]
    mr-[5px]
    mb-[10px]
    ml-[5px]
    rounded-[15px]
    overflow-hidden
    bg-[#004d2b]
    text-white
  "
>
      <motion.footer
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
       className="w-full bg-[#004d2b]"
      >
        {/* =====================================================
            MAIN FOOTER
        ====================================================== */}

        <div className="w-full px-6 py-12 sm:px-10 lg:px-12 xl:px-16">
          <div
            className="
              mx-auto
              grid
              w-full
              max-w-[1500px]
              grid-cols-1
              gap-12
              sm:grid-cols-2
              lg:grid-cols-[1.15fr_0.95fr_0.95fr_1.35fr]
              lg:gap-10
              xl:gap-16
            "
          >
            {/* =================================================
                BRAND COLUMN
            ================================================== */}

            <div>
              <Link
                href="/"
                aria-label="Essentium Phygen"
                className="
                  inline-flex
                  transition-transform
                  duration-300
                  hover:scale-[1.02]
                "
              >
                <div
                  className="
                    [&_svg]:h-auto
                    [&_svg]:w-[180px]
                    [&_svg]:brightness-0
                    [&_svg]:invert
                    sm:[&_svg]:w-[195px]
                  "
                >
                  <SvgLogo />
                </div>
              </Link>

              {/* Description */}

              <p
                className="
                  mt-7
                  max-w-[330px]
                  text-[14px]
                  leading-7
                  text-white
                  sm:text-[15px]
                "
              >
                Essentium Phygen is dedicated to your everyday wellness
                with plant-powered formulations, advanced science and
                uncompromising quality.
              </p>

              {/* Features */}

              <div
                className="
                  mt-8
                  grid
                  max-w-[350px]
                  grid-cols-2
                  gap-x-7
                  gap-y-7
                "
              >
                <Feature
                  icon={<ClinicalIcon />}
                  title="Clinically"
                  subtitle="Tested"
                />

                <Feature
                  icon={<LeafIcon />}
                  title="Botanical"
                  subtitle="Ingredients"
                />

                <Feature
                  icon={<IndiaIcon />}
                  title="Made in"
                  subtitle="India"
                />

                <Feature
                  icon={<ShieldIcon />}
                  title="Quality"
                  subtitle="Assured"
                />
              </div>
            </div>

            {/* =================================================
                SHOP
            ================================================== */}

            <div>
              <FooterHeading>SHOP</FooterHeading>

              <div className="mt-5 space-y-1">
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
              </div>
            </div>

            {/* =================================================
                QUICK LINKS
            ================================================== */}

            <div>
              <FooterHeading>QUICK LINKS</FooterHeading>

              <div className="mt-5 space-y-1">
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
              </div>
            </div>

            {/* =================================================
                STAY UPDATED
            ================================================== */}

            <div>
              <FooterHeading>STAY UPDATED</FooterHeading>

              <p
                className="
                  mt-6
                  max-w-[400px]
                  text-[14px]
                  leading-7
                  text-white
                  sm:text-[15px]
                "
              >
                Subscribe to our newsletter for the latest updates,
                offers and wellness tips.
              </p>

              {/* Newsletter */}

              <form
                onSubmit={(e) => e.preventDefault()}
                className="
                  mt-7
                  flex
                  h-[58px]
                  w-full
                  max-w-[450px]
                  items-center
                  rounded-full
                  bg-white
                  p-1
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
                    placeholder:text-[#7c857f]
                  "
                />

                <button
                  type="submit"
                  className="
                    group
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
                    hover:bg-[#063f29]
                    hover:scale-[1.02]
                    active:scale-95
                    sm:px-7
                  "
                >
                  <span>Subscribe</span>

                  <SendIcon />
                </button>
              </form>

              {/* Benefits */}

              <div
                className="
                  mt-8
                  grid
                  grid-cols-1
                  gap-6
                  sm:grid-cols-2
                "
              >
                <Benefit
                  icon={<TruckIcon />}
                  title="Free Shipping"
                  description={
                    <>
                      on orders above
                      <br />
                      ₹499
                    </>
                  }
                />

                <Benefit
                  icon={<OfferIcon />}
                  title="Up to 20% Off"
                  description={
                    <>
                      on selected
                      <br />
                      products
                    </>
                  }
                />

                <Benefit
                  icon={<LockIcon />}
                  title={
                    <>
                      Secure
                      <br />
                      Payments
                    </>
                  }
                  description={
                    <>
                      100% safe &
                      <br />
                      secure
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            BOTTOM BAR
        ====================================================== */}

        <div className="border-t border-white bg-[#004d2b]">
          <div
            className="
              mx-auto
              flex
              w-full
              max-w-[1500px]
              flex-col
              gap-5
              px-6
              py-6
              sm:px-10
              lg:flex-row
              lg:items-center
              lg:justify-between
              lg:px-12
              xl:px-16
            "
          >
            {/* Copyright */}

            <div
              className="
                flex
                flex-wrap
                items-center
                gap-x-4
                gap-y-2
                text-[12px]
                text-white
                sm:text-[13px]
                lg:text-[14px]
              "
            >
              <span>
                © 2025 Essentium Phygen. All Rights Reserved.
              </span>

              <span className="text-white">|</span>

              <Link
                href="/privacy-policy"
                className="transition-opacity hover:opacity-70"
              >
                Privacy Policy
              </Link>

              <span className="text-white">|</span>

              <Link
                href="/disclaimer"
                className="transition-opacity hover:opacity-70"
              >
                Disclaimer
              </Link>
            </div>

            {/* Follow Us */}

            <div
              className="
                flex
                items-center
                gap-4
                self-start
                lg:self-auto
              "
            >
              <span className="text-[13px] text-white sm:text-[14px]">
                Follow us on
              </span>

              <SocialIcon
                href="#"
                label="Instagram"
              >
                <InstagramIcon />
              </SocialIcon>

              <SocialIcon
                href="#"
                label="Facebook"
              >
                <FacebookIcon />
              </SocialIcon>

              <SocialIcon
                href="#"
                label="YouTube"
              >
                <YoutubeIcon />
              </SocialIcon>

              <SocialIcon
                href="#"
                label="LinkedIn"
              >
                <LinkedinIcon />
              </SocialIcon>
            </div>
          </div>
        </div>
      </motion.footer>
    </footer>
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
          text-white
          sm:text-[18px]
        "
      >
        {children}
      </h3>

      {/* Short underline */}

      <div
        className="
          mt-3
          h-[3px]
          w-[38px]
          rounded-full
          bg-white
        "
      />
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
        block
        py-2
        text-[14px]
        text-white
        transition-all
        duration-300
        hover:translate-x-1
        hover:opacity-70
        sm:text-[15px]
      "
    >
      {children}
    </Link>
  );
}

/* ============================================================
   FEATURE
============================================================ */

function Feature({ icon, title, subtitle }) {
  return (
    <div
      className="
        group
        flex
        items-center
        gap-3
        transition-transform
        duration-300
        hover:-translate-y-1
      "
    >
      <div
        className="
          flex
          h-[43px]
          w-[43px]
          shrink-0
          items-center
          justify-center
          text-white
          transition-transform
          duration-300
          group-hover:scale-110
        "
      >
        {icon}
      </div>

      <div className="leading-5">
        <p className="text-[13px] font-medium text-white sm:text-[14px]">
          {title}
        </p>

        <p className="text-[13px] font-medium text-white sm:text-[14px]">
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
          h-[48px]
          w-[48px]
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-white
          text-[#075b3a]
          transition-all
          duration-300
          group-hover:scale-110
        "
      >
        {icon}
      </div>

      <div>
        <p className="text-[13px] font-bold text-white sm:text-[14px]">
          {title}
        </p>

        <p className="mt-0.5 text-[12px] leading-5 text-white sm:text-[13px]">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   SOCIAL ICON
============================================================ */

function SocialIcon({ href, label, children }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="
        flex
        h-[42px]
        w-[42px]
        items-center
        justify-center
        rounded-full
        border
        border-white
        text-white
        transition-all
        duration-300
        hover:bg-white
        hover:text-[#075b3a]
        hover:scale-110
        active:scale-95
      "
    >
      {children}
    </Link>
  );
}

/* ============================================================
   SEND ICON
============================================================ */

function SendIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="transition-transform duration-300 group-hover:translate-x-1"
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
  );
}

/* ============================================================
   FEATURE ICONS
============================================================ */

function ClinicalIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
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
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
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
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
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
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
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

/* ============================================================
   BENEFIT ICONS
============================================================ */

function TruckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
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
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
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
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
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
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.6v8"
        fill="currentColor"
      />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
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
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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