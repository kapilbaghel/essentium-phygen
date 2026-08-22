"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import SvgLogo from "./svg-logo";

export default function Navbar() {
    const pathname = usePathname();
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const isActive = (href) => {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
};

  return (
<motion.header
  initial={{
    opacity: 0,
    y: -20,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="w-full bg-[#fafcf9]"
>

      {/* =====================================================
          ANNOUNCEMENT BAR
      ====================================================== */}

      <div className="bg-[#075b3a] text-white">
        <div className="mx-auto flex min-h-[40px] max-w-[1440px] items-center justify-center px-4">

          <div className="flex items-center gap-2 text-center text-[12px] font-medium sm:text-[13px]">

            {/* Leaf */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className="shrink-0 text-[#a8d96d]"
            >
              <path
                d="M20 4C12 4 5 7 5 14c0 3 2 5 5 5 7 0 10-7 10-15Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M5 19c2-5 6-8 11-10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <span>
              Welcome to Essentium Phygen! Enjoy discounts up to 20%.
              <span className="hidden sm:inline">
                {" "}
                Free shipping on orders above{" "}
              </span>

              <span className="sm:hidden">
                {" "}
                Free shipping above{" "}
              </span>

              <strong className="font-semibold">₹499</strong>.
            </span>

          </div>

        </div>
      </div>


      {/* =====================================================
          NAVBAR AREA
      ====================================================== */}

      <div className="px-3 py-3 sm:px-5 lg:px-6">

        <nav
          className="
            relative
            mx-auto
            flex
            max-w-[1440px]
            items-center
            justify-between
            rounded-[24px]
            border
            border-[#edf1ed]
            bg-white
            px-4
            py-3
            shadow-[0_8px_30px_rgba(18,65,43,0.07)]
            sm:px-6
            lg:px-8
            xl:px-10
          "
        >

          {/* =================================================
              LOGO
          ================================================== */}

        <motion.div
  whileHover={{
    scale: 1.03,
    y: -1,
  }}
  whileTap={{
    scale: 0.98,
  }}
  transition={{
    duration: 0.25,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="shrink-0"
>
  <Link
    href="/"
    aria-label="Essentium Phygen Home"
    className="flex items-center"
  >
    <SvgLogo
      style={{ height: 500, width: 400 }}
    />
  </Link>
</motion.div>


          {/* =================================================
              DESKTOP NAVIGATION
          ================================================== */}

          <div className="hidden items-center lg:flex">

           {/* HOME */}

<motion.div
  whileHover={{
    y: -2,
  }}
  whileTap={{
    scale: 0.98,
  }}
  transition={{
    duration: 0.2,
    ease: "easeOut",
  }}
  className="relative"
>
  <Link
    href="/"
    className="
      group
      relative
      flex
      items-center
      gap-2
      overflow-hidden
      rounded-[14px]
      px-5
      py-3
      text-[15px]
      font-semibold
      text-[#075b3a]
    "
  >

    {/* Animated Background */}

{isActive("/") && (
  <motion.span
    layoutId="active-navbar-pill"
    className="
      absolute
      inset-0
      z-0
      rounded-[14px]
      bg-[#edf8e9]
    "
    transition={{
      type: "spring",
      stiffness: 380,
      damping: 30,
    }}
  />
)}

    {/* Leaf Icon */}

    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      className="relative z-10 shrink-0"
    >
      <path
        d="M20 4C12 4 5 7 5 14c0 3 2 5 5 5 7 0 10-7 10-15Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M5 19c2-5 6-8 11-10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>

    {/* Text */}

    <span className="relative z-10">
      Home
    </span>

  </Link>
</motion.div>

            {/* =================================================
                SHOP
            ================================================== */}

            <div className="relative ml-2">

              <button
                type="button"
                onClick={() => setShopOpen(!shopOpen)}
                className="
                  flex
                  items-center
                  gap-1.5
                  rounded-xl
                  px-5
                  py-3
                  text-[15px]
                  font-medium
                  text-[#17251d]
                  transition
                  duration-200
                  hover:bg-[#f1f7f0]
                  hover:text-[#075b3a]
                "
              >

                <span>Shop</span>

                {/* Chevron */}

                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`
                    transition-transform
                    duration-200
                    ${shopOpen ? "rotate-180" : ""}
                  `}
                >
                  <path
                    d="m6 9 6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

              </button>


              {/* SHOP DROPDOWN */}

              {shopOpen && (
                <div
                  className="
                    absolute
                    left-0
                    top-[54px]
                    z-[100]
                    w-[240px]
                    rounded-2xl
                    border
                    border-[#e8eee8]
                    bg-white
                    p-2
                    shadow-[0_15px_40px_rgba(18,65,43,0.12)]
                  "
                >

                  <Link
                    href="/shop"
                    onClick={() => setShopOpen(false)}
                    className="
                      block
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      hover:bg-[#edf8e9]
                      hover:text-[#075b3a]
                    "
                  >
                    All Products
                  </Link>

                  <Link
                    href="/shop/pain-management"
                    onClick={() => setShopOpen(false)}
                    className="
                      block
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      hover:bg-[#edf8e9]
                      hover:text-[#075b3a]
                    "
                  >
                    Pain Management
                  </Link>

                  <Link
                    href="/shop/skin-hair-care"
                    onClick={() => setShopOpen(false)}
                    className="
                      block
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      hover:bg-[#edf8e9]
                      hover:text-[#075b3a]
                    "
                  >
                    Skin & Hair Care
                  </Link>

                  <Link
                    href="/shop/vitamins-supplements"
                    onClick={() => setShopOpen(false)}
                    className="
                      block
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      hover:bg-[#edf8e9]
                      hover:text-[#075b3a]
                    "
                  >
                    Vitamins & Supplements
                  </Link>

                  <Link
                    href="/shop/sleep-stress-management"
                    onClick={() => setShopOpen(false)}
                    className="
                      block
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      hover:bg-[#edf8e9]
                      hover:text-[#075b3a]
                    "
                  >
                    Sleep & Stress Management
                  </Link>

                </div>
              )}

            </div>


            {/* ABOUT US */}

            <Link
              href="/about-us"
              className="
                rounded-xl
                px-5
                py-3
                text-[15px]
                font-medium
                text-[#17251d]
                transition
                duration-200
                hover:bg-[#f1f7f0]
                hover:text-[#075b3a]
              "
            >
              About Us
            </Link>


            {/* BLOG */}

            <Link
              href="/blog"
              className="
                rounded-xl
                px-5
                py-3
                text-[15px]
                font-medium
                text-[#17251d]
                transition
                duration-200
                hover:bg-[#f1f7f0]
                hover:text-[#075b3a]
              "
            >
              Blog
            </Link>


            {/* CONTACT */}

            <Link
              href="/contact-us"
              className="
                rounded-xl
                px-5
                py-3
                text-[15px]
                font-medium
                text-[#17251d]
                transition
                duration-200
                hover:bg-[#f1f7f0]
                hover:text-[#075b3a]
              "
            >
              Contact Us
            </Link>

          </div>


          {/* =================================================
              DESKTOP RIGHT
          ================================================== */}

          <div className="hidden items-center gap-2 xl:gap-3 lg:flex">

            {/* SEARCH */}

            <div
              className="
                flex
                h-[46px]
                w-[210px]
                items-center
                rounded-full
                border
                border-[#e1e8e2]
                bg-white
                px-5
                transition-all
                duration-200
                focus-within:border-[#79a98a]
                focus-within:ring-4
                focus-within:ring-[#075b3a]/5
                xl:w-[250px]
              "
            >

              <input
                type="text"
                placeholder="Search products..."
                aria-label="Search products"
                className="
                  min-w-0
                  flex-1
                  bg-transparent
                  text-[14px]
                  text-[#1d2c23]
                  outline-none
                  placeholder:text-[#8a968e]
                "
              />

              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                className="shrink-0 text-[#17251d]"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />

                <path
                  d="m20 20-4-4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

            </div>


            {/* ACCOUNT */}

            <Link
              href="/account"
              aria-label="My Account"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#17251d]
                transition
                duration-200
                hover:bg-[#edf8e9]
                hover:text-[#075b3a]
              "
            >

              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="8"
                  r="3.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />

                <path
                  d="M5 20c.8-4 3.2-6 7-6s6.2 2 7 6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>

            </Link>


            {/* WISHLIST */}

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#17251d]
                transition
                duration-200
                hover:bg-[#edf8e9]
                hover:text-[#075b3a]
              "
            >

              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8C3.2 5.7 5.3 4 8 4c1.7 0 3.2.8 4 2.2C12.8 4.8 14.3 4 16 4c2.7 0 4.8 1.7 4.8 4.8Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>

            </Link>


            {/* CART */}

            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className="
                relative
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#075b3a]
                transition
                duration-200
                hover:bg-[#edf8e9]
              "
            >

              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M4 5h2l1.5 10h10L20 8H7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <circle
                  cx="9"
                  cy="19"
                  r="1"
                  fill="currentColor"
                />

                <circle
                  cx="17"
                  cy="19"
                  r="1"
                  fill="currentColor"
                />
              </svg>

              <span
                className="
                  absolute
                  -right-1
                  -top-1
                  flex
                  h-[19px]
                  min-w-[19px]
                  items-center
                  justify-center
                  rounded-full
                  bg-[#08713f]
                  px-1
                  text-[10px]
                  font-bold
                  leading-none
                  text-white
                "
              >
                0
              </span>

            </Link>

          </div>


          {/* =================================================
              MOBILE RIGHT
          ================================================== */}

          <div className="flex items-center gap-1 lg:hidden">

            {/* MOBILE SEARCH */}

            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#17251d]
                transition
                hover:bg-[#edf8e9]
              "
            >

              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />

                <path
                  d="m20 20-4-4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

            </button>


            {/* MOBILE CART */}

            <Link
              href="/cart"
              aria-label="Cart"
              className="
                relative
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-[#075b3a]
              "
            >

              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M4 5h2l1.5 10h10L20 8H7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <circle
                  cx="9"
                  cy="19"
                  r="1"
                  fill="currentColor"
                />

                <circle
                  cx="17"
                  cy="19"
                  r="1"
                  fill="currentColor"
                />
              </svg>

              <span
                className="
                  absolute
                  right-0
                  top-0
                  flex
                  h-[17px]
                  min-w-[17px]
                  items-center
                  justify-center
                  rounded-full
                  bg-[#08713f]
                  px-1
                  text-[9px]
                  font-bold
                  leading-none
                  text-white
                "
              >
                0
              </span>

            </Link>


            {/* MOBILE MENU */}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="
                ml-1
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-[#edf8e9]
                text-[#075b3a]
                transition
                hover:bg-[#e1f3dc]
              "
            >

              {mobileOpen ? (

                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 6l12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>

              ) : (

                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>

              )}

            </button>

          </div>


          {/* =================================================
              MOBILE SEARCH
          ================================================== */}

          {searchOpen && (
            <div
              className="
                absolute
                left-3
                right-3
                top-[72px]
                z-[90]
                rounded-2xl
                border
                border-[#e4ebe4]
                bg-white
                p-3
                shadow-[0_15px_35px_rgba(18,65,43,0.12)]
                lg:hidden
              "
            >

              <div
                className="
                  flex
                  h-[46px]
                  items-center
                  rounded-xl
                  border
                  border-[#dfe8df]
                  px-4
                  focus-within:border-[#79a98a]
                "
              >

                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mr-3 shrink-0 text-[#6f7d74]"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />

                  <path
                    d="m20 20-4-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  autoFocus
                  type="text"
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="
                    w-full
                    bg-transparent
                    text-sm
                    text-[#17251d]
                    outline-none
                    placeholder:text-[#929c96]
                  "
                />

              </div>

            </div>
          )}

        </nav>


        {/* =====================================================
            MOBILE NAVIGATION
        ====================================================== */}

        {mobileOpen && (
          <div
            className="
              mx-auto
              mt-2
              max-w-[1440px]
              overflow-hidden
              rounded-[22px]
              border
              border-[#e8eee8]
              bg-white
              shadow-[0_12px_35px_rgba(18,65,43,0.08)]
              lg:hidden
            "
          >

            <div className="p-3">

              {/* HOME */}

              <motion.div
  whileHover={{ x: 4 }}
  whileTap={{ scale: 0.98 }}
  transition={{
    duration: 0.2,
    ease: "easeOut",
  }}
>
  <Link
    href="/"
    onClick={() => setMobileOpen(false)}
    className="
      group
      relative
      flex
      items-center
      gap-2
      overflow-hidden
      rounded-xl
      bg-[#edf8e9]
      px-4
      py-3.5
      font-semibold
      text-[#075b3a]
    "
  >
    {/* Animated background */}
    <motion.span
      className="
        absolute
        inset-0
        origin-left
        bg-[#dcefdF]
      "
      initial={{ scaleX: 0 }}
      whileHover={{ scaleX: 1 }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
    />

    {/* Text */}
    <span className="relative z-10">
      Home
    </span>
  </Link>
</motion.div>

              {/* SHOP */}

              <button
                type="button"
                onClick={() => setMobileShopOpen(!mobileShopOpen)}
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  rounded-xl
                  px-4
                  py-3.5
                  text-left
                  font-medium
                  text-[#17251d]
                  transition
                  hover:bg-[#f3f8f2]
                "
              >

                <span>Shop</span>

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`
                    transition-transform
                    duration-200
                    ${mobileShopOpen ? "rotate-180" : ""}
                  `}
                >
                  <path
                    d="m6 9 6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

              </button>


              {/* SHOP ITEMS */}

              {mobileShopOpen && (
                <div
                  className="
                    mb-2
                    ml-3
                    border-l
                    border-[#dce8dc]
                    pl-3
                  "
                >

                  <Link
                    href="/shop"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-[#506057] hover:bg-[#edf8e9]"
                  >
                    All Products
                  </Link>

                  <Link
                    href="/shop/pain-management"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-[#506057] hover:bg-[#edf8e9]"
                  >
                    Pain Management
                  </Link>

                  <Link
                    href="/shop/skin-hair-care"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-[#506057] hover:bg-[#edf8e9]"
                  >
                    Skin & Hair Care
                  </Link>

                  <Link
                    href="/shop/vitamins-supplements"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-[#506057] hover:bg-[#edf8e9]"
                  >
                    Vitamins & Supplements
                  </Link>

                  <Link
                    href="/shop/wellness"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-[#506057] hover:bg-[#edf8e9]"
                  >
                    Wellness
                  </Link>

                </div>
              )}


              {/* ABOUT */}

              <Link
                href="/about-us"
                onClick={() => setMobileOpen(false)}
                className="
                  block
                  rounded-xl
                  px-4
                  py-3.5
                  font-medium
                  text-[#17251d]
                  transition
                  hover:bg-[#f3f8f2]
                "
              >
                About Us
              </Link>


              {/* BLOG */}

              <Link
                href="/blog"
                onClick={() => setMobileOpen(false)}
                className="
                  block
                  rounded-xl
                  px-4
                  py-3.5
                  font-medium
                  text-[#17251d]
                  transition
                  hover:bg-[#f3f8f2]
                "
              >
                Blog
              </Link>


              {/* CONTACT */}

              <Link
                href="/contact-us"
                onClick={() => setMobileOpen(false)}
                className="
                  block
                  rounded-xl
                  px-4
                  py-3.5
                  font-medium
                  text-[#17251d]
                  transition
                  hover:bg-[#f3f8f2]
                "
              >
                Contact Us
              </Link>


              <div className="my-2 h-px bg-[#edf1ed]" />


              {/* ACCOUNT / WISHLIST */}

              <div className="grid grid-cols-2 gap-2">

                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#f3f8f2]
                    px-4
                    py-3
                    text-sm
                    font-medium
                    text-[#075b3a]
                  "
                >
                  Account
                </Link>

                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#f3f8f2]
                    px-4
                    py-3
                    text-sm
                    font-medium
                    text-[#075b3a]
                  "
                >
                  Wishlist
                </Link>

              </div>

            </div>

          </div>
        )}

      </div>
   </motion.header>
  );
}