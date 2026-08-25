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
      className="w-full bg-white"
    >
      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <nav
        className="
          relative
          flex
          w-full
          items-center
          justify-between
          bg-white
          px-6
          py-5
          sm:px-8
          lg:px-12
          xl:px-16
        "
      >
        {/* =================================================
            LOGO
        ================================================== */}

        <motion.div
          whileHover={{
            scale: 1.02,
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
              style={{
                height: 52,
                width: "auto",
              }}
            />
          </Link>
        </motion.div>

        {/* =================================================
            DESKTOP NAVIGATION
        ================================================== */}

        <div className="hidden items-center gap-9 lg:flex xl:gap-11">
          {/* ================= HOME ================= */}

          <motion.div
            whileHover={{ y: -1 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
          >
            <Link
              href="/"
              className={`
                group
                relative
                flex
                items-center
                gap-2
                py-2
                text-[15px]
                font-medium
                transition-colors
                duration-300
                ${
                  isActive("/")
                    ? "text-[#075b3a]"
                    : "text-[#111827] hover:text-[#075b3a]"
                }
              `}
            >
              {/* Leaf Icon */}

              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                className="shrink-0"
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

              <span>Home</span>

              {/* Underline */}

              <span
                className={`
                  absolute
                  -bottom-[2px]
                  left-0
                  h-[2px]
                  w-full
                  origin-left
                  bg-[#075b3a]
                  transition-transform
                  duration-300
                  ${
                    isActive("/")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }
                `}
              />
            </Link>
          </motion.div>

          {/* ================= SHOP ================= */}

          <div className="relative">
            <motion.button
              type="button"
              onClick={() => setShopOpen(!shopOpen)}
              whileHover={{ y: -1 }}
              transition={{
                duration: 0.2,
                ease: "easeOut",
              }}
              className="
                group
                relative
                flex
                items-center
                gap-1.5
                py-2
                text-[15px]
                font-medium
                text-[#111827]
                transition-colors
                duration-300
                hover:text-[#075b3a]
              "
            >
              <span>Shop</span>

              {/* Chevron */}

              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className={`
                  transition-transform
                  duration-300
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

              {/* Underline */}

              <span
                className="
                  absolute
                  -bottom-[2px]
                  left-0
                  h-[2px]
                  w-full
                  origin-left
                  scale-x-0
                  bg-[#075b3a]
                  transition-transform
                  duration-300
                  group-hover:scale-x-100
                "
              />
            </motion.button>

            {/* ================= SHOP DROPDOWN ================= */}

            <AnimatePresence>
              {shopOpen && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: 8,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="
                    absolute
                    left-1/2
                    top-[45px]
                    z-[100]
                    w-[240px]
                    -translate-x-1/2
                    border
                    border-[#e8eee8]
                    bg-white
                    p-2
                    shadow-[0_15px_40px_rgba(18,65,43,0.10)]
                  "
                >
                  <Link
                    href="/shop/products"
                    onClick={() => setShopOpen(false)}
                    className="
                      block
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      duration-200
                      hover:bg-[#f3f8f2]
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
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      duration-200
                      hover:bg-[#f3f8f2]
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
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      duration-200
                      hover:bg-[#f3f8f2]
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
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      duration-200
                      hover:bg-[#f3f8f2]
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
                      px-4
                      py-3
                      text-sm
                      text-[#26352d]
                      transition
                      duration-200
                      hover:bg-[#f3f8f2]
                      hover:text-[#075b3a]
                    "
                  >
                    Sleep & Stress Management
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ================= ABOUT US ================= */}

          <NavLink
            href="/about-us"
            active={isActive("/about-us")}
          >
            About Us
          </NavLink>

          {/* ================= BLOG ================= */}

          <NavLink
            href="/blog"
            active={isActive("/blog")}
          >
            Blog
          </NavLink>

          {/* ================= CONTACT ================= */}

          <NavLink
            href="/contact-us"
            active={isActive("/contact-us")}
          >
            Contact Us
          </NavLink>
        </div>

        {/* =================================================
            DESKTOP RIGHT SIDE
        ================================================== */}

        <div className="hidden items-center gap-2 lg:flex xl:gap-3">
          {/* ================= SEARCH ================= */}

          <div
            className="
              flex
              h-[44px]
              w-[205px]
              items-center
              rounded-full
              border
              border-[#e2e8e3]
              bg-white
              px-5
              transition-all
              duration-300
              focus-within:border-[#075b3a]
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
                text-[13px]
                text-[#17251d]
                outline-none
                placeholder:text-[#8a968e]
              "
            />

            <svg
              width="20"
              height="20"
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

          {/* ================= ACCOUNT ================= */}

          <IconButton href="/account" label="My Account">
            <svg
              width="21"
              height="21"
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
          </IconButton>

          {/* ================= WISHLIST ================= */}

          <IconButton href="/wishlist" label="Wishlist">
            <svg
              width="21"
              height="21"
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
          </IconButton>

          {/* ================= CART ================= */}

          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="
              group
              relative
              flex
              h-10
              w-10
              items-center
              justify-center
              text-[#075b3a]
              transition
              duration-300
              hover:scale-105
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
                -right-1
                -top-1
                flex
                h-[18px]
                min-w-[18px]
                items-center
                justify-center
                rounded-full
                bg-[#08713f]
                px-1
                text-[9px]
                font-bold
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
          {/* Search */}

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
              text-[#17251d]
              transition
              hover:text-[#075b3a]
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

          {/* Cart */}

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
                text-white
              "
            >
              0
            </span>
          </Link>

          {/* Mobile Menu */}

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
              text-[#17251d]
              transition
              hover:text-[#075b3a]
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
      </nav>

      {/* =====================================================
          MOBILE SEARCH
      ====================================================== */}

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -10,
            }}
            className="border-t border-[#edf1ed] bg-white p-4 lg:hidden"
          >
            <div
              className="
                flex
                h-[46px]
                items-center
                rounded-full
                border
                border-[#e1e8e2]
                px-4
                focus-within:border-[#075b3a]
              "
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                className="mr-3 text-[#6f7d74]"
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
          MOBILE MENU
      ====================================================== */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="
              border-t
              border-[#edf1ed]
              bg-white
              lg:hidden
            "
          >
            <div className="space-y-1 px-6 py-4">
              <MobileLink
                href="/"
                onClick={() => setMobileOpen(false)}
                active={isActive("/")}
              >
                Home
              </MobileLink>

              {/* Mobile Shop */}

              <button
                type="button"
                onClick={() => setMobileShopOpen(!mobileShopOpen)}
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  py-3
                  text-left
                  font-medium
                  text-[#17251d]
                  transition
                  hover:text-[#075b3a]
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
                    duration-300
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

              <AnimatePresence>
                {mobileShopOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      height: 0,
                    }}
                    animate={{
                      opacity: 1,
                      height: "auto",
                    }}
                    exit={{
                      opacity: 0,
                      height: 0,
                    }}
                    className="ml-4 border-l border-[#dce8dc] pl-4"
                  >
                    <Link
                      href="/shop/products"
                      onClick={() => setMobileOpen(false)}
                      className="
                        block
                        py-2.5
                        text-sm
                        text-[#506057]
                        hover:text-[#075b3a]
                      "
                    >
                      All Products
                    </Link>

                    <Link
                      href="/shop/pain-management"
                      onClick={() => setMobileOpen(false)}
                      className="
                        block
                        py-2.5
                        text-sm
                        text-[#506057]
                        hover:text-[#075b3a]
                      "
                    >
                      Pain Management
                    </Link>

                    <Link
                      href="/shop/skin-hair-care"
                      onClick={() => setMobileOpen(false)}
                      className="
                        block
                        py-2.5
                        text-sm
                        text-[#506057]
                        hover:text-[#075b3a]
                      "
                    >
                      Skin & Hair Care
                    </Link>

                    <Link
                      href="/shop/vitamins-supplements"
                      onClick={() => setMobileOpen(false)}
                      className="
                        block
                        py-2.5
                        text-sm
                        text-[#506057]
                        hover:text-[#075b3a]
                      "
                    >
                      Vitamins & Supplements
                    </Link>

                    <Link
                      href="/shop/sleep-stress-management"
                      onClick={() => setMobileOpen(false)}
                      className="
                        block
                        py-2.5
                        text-sm
                        text-[#506057]
                        hover:text-[#075b3a]
                      "
                    >
                      Sleep & Stress Management
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>

              <MobileLink
                href="/about-us"
                onClick={() => setMobileOpen(false)}
                active={isActive("/about-us")}
              >
                About Us
              </MobileLink>

              <MobileLink
                href="/blog"
                onClick={() => setMobileOpen(false)}
                active={isActive("/blog")}
              >
                Blog
              </MobileLink>

              <MobileLink
                href="/contact-us"
                onClick={() => setMobileOpen(false)}
                active={isActive("/contact-us")}
              >
                Contact Us
              </MobileLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* =========================================================
   REUSABLE DESKTOP NAV LINK
========================================================= */

function NavLink({ href, active, children }) {
  return (
    <motion.div
      whileHover={{ y: -1 }}
      transition={{
        duration: 0.2,
        ease: "easeOut",
      }}
    >
      <Link
        href={href}
        className={`
          group
          relative
          block
          py-2
          text-[15px]
          font-medium
          transition-colors
          duration-300
          ${
            active
              ? "text-[#075b3a]"
              : "text-[#111827] hover:text-[#075b3a]"
          }
        `}
      >
        {children}

        <span
          className={`
            absolute
            -bottom-[2px]
            left-0
            h-[2px]
            w-full
            origin-left
            bg-[#075b3a]
            transition-transform
            duration-300
            ${
              active
                ? "scale-x-100"
                : "scale-x-0 group-hover:scale-x-100"
            }
          `}
        />
      </Link>
    </motion.div>
  );
}

/* =========================================================
   ICON BUTTON
========================================================= */

function IconButton({ href, label, children }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="
        group
        flex
        h-10
        w-10
        items-center
        justify-center
        text-[#17251d]
        transition
        duration-300
        hover:scale-105
        hover:text-[#075b3a]
      "
    >
      {children}
    </Link>
  );
}

/* =========================================================
   MOBILE LINK
========================================================= */

function MobileLink({ href, active, onClick, children }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        block
        border-b
        border-[#f0f3f0]
        py-3
        text-[15px]
        font-medium
        transition-colors
        duration-300
        ${
          active
            ? "text-[#075b3a]"
            : "text-[#17251d] hover:text-[#075b3a]"
        }
      `}
    >
      {children}
    </Link>
  );
}