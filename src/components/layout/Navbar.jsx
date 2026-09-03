"use client";

import { useEffect, useRef, useState } from "react";

import allProducts from "@/components/shop/data/allProducts";
import painManagementProducts from "@/components/shop/data/painManagementProducts";
import skinHairCareProducts from "@/components/shop/data/skinHairCareProducts";
import vitaminsSupplementProducts from "@/components/shop/data/vitaminsSupplementProducts";
import sleepStressProducts from "@/components/shop/data/sleepStressProducts";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import SvgLogo from "./svg-logo";

/* =========================================================
   SHOP CATEGORIES
========================================================= */

const shopCategories = [
  "All Products",
  "Pain Management",
  "Skin & Hair Care",
  "Vitamins & Supplements",
  "Sleep & Stress Management",
];


export default function Navbar() {

  const pathname = usePathname();


  /* =========================================================
     STATES
  ========================================================= */

  const [shopOpen, setShopOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const shopRef = useRef(null);

  const [activeCategory, setActiveCategory] =
    useState("All Products");

  const [mobileOpen, setMobileOpen] = useState(false);

  const [mobileShopOpen, setMobileShopOpen] =
    useState(false);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const [isScrolled, setIsScrolled] =
    useState(false);

   

    const [cartCount, setCartCount] = useState(0);


  /* =========================================================
     PRODUCTS BY CATEGORY
  ========================================================= */

  const productsByCategory = {
    "All Products": allProducts,
    "Pain Management": painManagementProducts,
    "Skin & Hair Care": skinHairCareProducts,
    "Vitamins & Supplements": vitaminsSupplementProducts,
    "Sleep & Stress Management": sleepStressProducts,
  };

  const categoryLinks = {
  "All Products": "/shop/products",
  "Pain Management": "/shop/pain-management",
  "Skin & Hair Care": "/shop/skin-hair-care",
  "Vitamins & Supplements": "/shop/vitamins-supplements",
  "Sleep & Stress Management": "/shop/sleep-stress-management",
};


  /* =========================================================
   PRODUCTS TO SHOW IN MEGA MENU
========================================================= */

const allProductsFeatured = [
  painManagementProducts.find(
    (product) => product.id === 1
  ),

  skinHairCareProducts.find(
    (product) => product.id === 1
  ),

  vitaminsSupplementProducts.find(
    (product) => product.id === 3
  ),

  sleepStressProducts.find(
    (product) => product.id === 2
  ),
].filter(Boolean);


/* =========================================================
   ACTIVE PRODUCTS
========================================================= */

const featuredProducts =
  activeCategory === "All Products"
    ? allProductsFeatured
    : (productsByCategory[activeCategory] || []).slice(0, 4);

  /* =========================================================
     STICKY NAVBAR ON SCROLL
  ========================================================= */

  useEffect(() => {

    const handleScroll = () => {

      setIsScrolled(
        window.scrollY > 80
      );

    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    handleScroll();

    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };

  }, []);

  useEffect(() => {
  const updateCartCount = () => {
    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const totalItems = cart.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0
    );

    setCartCount(totalItems);
  };

  updateCartCount();

  window.addEventListener(
    "cart-updated",
    updateCartCount
  );

  return () => {
    window.removeEventListener(
      "cart-updated",
      updateCartCount
    );
  };
}, []);

useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      shopRef.current &&
      !shopRef.current.contains(event.target)
    ) {
      setShopOpen(false);
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);

  return () => {
    document.removeEventListener(
      "mousedown",
      handleOutsideClick
    );
  };
}, []);


  /* =========================================================
     ACTIVE LINK
  ========================================================= */

  const isActive = (href) => {

    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);

  };


  /* =========================================================
     CLOSE SHOP
  ========================================================= */

  const closeShop = () => {
    setShopOpen(false);
  };

const handleProductSearch = (value) => {
  window.dispatchEvent(
    new CustomEvent("product-search", {
      detail: value,
    })
  );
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
      className={`
        fixed
        left-0
        top-0
        z-[400]
        w-full
        transition-all
        duration-500

bg-transparent

      `}
    >

      {/* =====================================================
          DESKTOP NAVBAR
      ====================================================== */}

<nav
  className={`
    relative
    mx-auto
    mt-5
    flex
    w-full
    items-center
    justify-between
    gap-4
    px-5
    py-3
    transition-all
    duration-500

    lg:w-[94vw]
    lg:max-w-[1500px]
    lg:rounded-full
   lg:border
lg:border-[#b8ef83]
lg:px-6
lg:py-2

${
  isScrolled
    ? "lg:bg-white lg:shadow-[0_8px_30px_rgba(0,0,0,0.08)] lg:backdrop-blur-xl"
    : "lg:bg-transparent lg:shadow-none lg:backdrop-blur-none"
}

xl:px-8
    lg:shadow-none
    lg:backdrop-blur-none

    xl:px-8
  `}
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
            DESKTOP NAVIGATION CAPSULE
        ================================================== */}

       <div
  className="
    hidden
    min-w-0
    flex-1
    items-center
    justify-center
    lg:flex
  "
>

          <div
  className="
    flex
    h-[60px]
    w-full
    items-center
    justify-center
    px-2
  "
>

<div
  className="
    flex
    w-full
    items-center
    justify-center
    gap-8
  "
>

              {/* =================================================
                  HOME
              ================================================== */}

         
  <motion.div className="shrink-0"
  onMouseEnter={() => setShopOpen(false)}
  whileHover={{ y: -1 }}
  transition={{
    duration: 0.2,
    ease: "easeOut",
  }}
>
                <Link
                  href="/"
                className={`
  flex
  shrink-0
  items-center
  justify-center
  whitespace-nowrap
  rounded-full
  px-5
  py-3
  text-[15px]
  font-medium
  transition-all
  duration-300

  ${
    isActive("/")
      ? "bg-white text-[#075B3A] shadow-[0_2px_10px_rgba(7,91,58,0.08)]"
      : "text-black hover:bg-white/80 hover:text-[#075B3A]"
  }
`}
                >
                  <span>Home</span>
                </Link>

              </motion.div>


              {/* =================================================
                  SHOP
              ================================================== */}

              <div
  ref={shopRef}
  className="relative group"
>

                <motion.button
  type="button"
  onMouseEnter={() => setShopOpen(true)}
  onClick={() => setShopOpen((prev) => !prev)}
  whileHover={{
    y: -1,
  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeOut",
                  }}
                  className={`
                    flex
                    items-center
                    gap-1.5
                    rounded-full
                    px-4
                    py-3
                    text-[15px]
                    font-medium
                    transition-all
                    duration-300

                  ${
  isActive("/shop")
    ? "bg-white text-[#075B3A] shadow-[0_2px_10px_rgba(7,91,58,0.08)]"
    : "text-black hover:bg-white/80 hover:text-[#075B3A]"
}
                  `}
                >

                  <span>Shop</span>

                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    className={`
                      transition-transform
                      duration-300
                      ${
                        shopOpen
                          ? "rotate-180"
                          : ""
                      }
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

                </motion.button>


                {/* =================================================
                    SHOP MEGA MENU
                ================================================== */}

                <AnimatePresence>

                  {shopOpen && (

                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 12,
                        scale: 0.98,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: 12,
                        scale: 0.98,
                      }}
                      transition={{
                        duration: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                        onMouseEnter={() => setShopOpen(true)}
                       
                     className="
  absolute
  left-80
  top-[70px]
  z-[300]
  w-[900px]
  max-w-[calc(100vw-40px)]
  -translate-x-1/2
  overflow-hidden
                        rounded-[22px]
                        border
                        border-[#DCE9DF]
                        bg-white
                        shadow-[0_20px_60px_rgba(7,91,58,0.18)]
                      "
                    >

                      <div
                        className="
                          grid
                          grid-cols-[220px_1fr]
                        "
                      >

                        {/* =================================================
                            LEFT — CATEGORIES
                        ================================================== */}

                        <div
                          className="
                            border-r
                            border-[#E2EAE4]
                            bg-[#F5F9F5]
                            p-5
                          "
                        >

                          {/* Heading */}

                          <div className="mb-5">

                            <p
                              className="
                                text-[9px]
                                font-semibold
                                uppercase
                                tracking-[0.22em]
                                text-[#C9A24D]
                              "
                            >
                              Shop By
                            </p>

                            <h3
                              className="
                                mt-1
                                text-[19px]
                                font-semibold
                                text-[#075B3A]
                              "
                            >
                              Categories
                            </h3>

                          </div>


                          {/* Categories */}

                          <div className="space-y-1">

                            {shopCategories.map(
                              (category) => (

                               <Link
  key={category}
  href={categoryLinks[category]}
  onMouseEnter={() =>
    setActiveCategory(category)
  }
  onClick={closeShop}
                                  onClick={() =>
                                    setActiveCategory(
                                      category
                                    )
                                  }
                                  className={`
                                    group/category
                                    flex
                                    w-full
                                    items-center
                                    justify-between
                                    rounded-[11px]
                                    px-3
                                    py-3
                                    text-left
                                    text-[11px]
                                    transition-all
                                    duration-300

                                    ${
                                      activeCategory ===
                                      category
                                        ? `
                                          bg-[#E5F2E9]
                                          font-semibold
                                          text-[#075B3A]
                                        `
                                        : `
                                          text-[#52665A]
                                          hover:bg-[#EDF6F0]
                                          hover:text-[#08785F]
                                        `
                                    }
                                  `}
                                >

                                  <span>
                                    {category}
                                  </span>

                                  <span
                                    className={`
                                      text-[14px]
                                      transition-all
                                      duration-300

                                      ${
                                        activeCategory ===
                                        category
                                          ? "translate-x-0 opacity-100"
                                          : "-translate-x-1 opacity-0"
                                      }
                                    `}
                                  >
                                    →
                                  </span>

                              </Link>

                              )
                            )}

                          </div>

                        </div>


                        {/* =================================================
                            RIGHT — PRODUCTS
                        ================================================== */}

                        <div className="p-5">

                          {/* Header */}

                          <div
                            className="
                              mb-4
                              flex
                              items-end
                              justify-between
                              gap-4
                            "
                          >

                            <div>

                              <p
                                className="
                                  text-[8px]
                                  font-semibold
                                  uppercase
                                  tracking-[0.22em]
                                  text-[#C9A24D]
                                "
                              >
                                Featured Products
                              </p>

                              <h3
                                className="
                                  mt-1
                                  text-[18px]
                                  font-semibold
                                  text-[#075B3A]
                                "
                              >
                                {activeCategory}
                              </h3>

                            </div>

{/* 
                            <Link
                             href={categoryLinks[activeCategory] || "/shop/products"}
                              onClick={closeShop}
                              className="
                                shrink-0
                                text-[9px]
                                font-semibold
                                uppercase
                                tracking-[0.12em]
                                text-[#08785F]
                                transition-colors
                                duration-300
                                hover:text-[#075B3A]
                              "
                            >
                              View All →
                            </Link> */}

                          </div>


                          {/* Product Grid */}

                          <div className="grid grid-cols-4 gap-3">

                            {featuredProducts.map(
                              (product) => (

                                <Link
                                 key={`${product.id}-${product.slug}`}
                                  href={`/shop/products/${product.slug}`}
                                  onClick={closeShop}
                                  className="
                                    group/product
                                    overflow-hidden
                                    rounded-[14px]
                                    border
                                    border-[#E2EAE4]
                                    bg-[#F8FAF8]
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:border-[#B9D9C4]
                                    hover:bg-white
                                    hover:shadow-[0_10px_25px_rgba(7,91,58,0.10)]
                                  "
                                >

                                  {/* Product Image */}

                                  <div
                                    className="
                                      relative
                                      aspect-square
                                      overflow-hidden
                                      bg-white
                                    "
                                  >

                                    <img
                                      src={product.image}
                                      alt={product.name}
                                      className="
                                        h-full
                                        w-full
                                        object-contain
                                        p-3
                                        transition-transform
                                        duration-500
                                        group-hover/product:scale-105
                                      "
                                    />

                                  </div>


                                  {/* Product Info */}

                                  <div className="px-3 py-3">

                                    <p
                                      className="
                                        line-clamp-2
                                        text-[10px]
                                        font-medium
                                        leading-[1.45]
                                        text-[#25362D]
                                        transition-colors
                                        duration-300
                                        group-hover/product:text-[#08785F]
                                      "
                                    >
                                      {product.name}
                                    </p>

                                    <span
                                      className="
                                        mt-2
                                        block
                                        text-[8px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.12em]
                                        text-[#9AA59E]
                                        transition-colors
                                        duration-300
                                        group-hover/product:text-[#C9A24D]
                                      "
                                    >
                                      Explore →
                                    </span>

                                  </div>

                                </Link>

                              )
                            )}

                          </div>


                          {/* Empty State */}

                          {featuredProducts.length === 0 && (

                            <div
                              className="
                                flex
                                min-h-[180px]
                                items-center
                                justify-center
                                rounded-[14px]
                                bg-[#F5F9F5]
                                text-[11px]
                                text-[#657269]
                              "
                            >
                              No products available.
                            </div>

                          )}

                        </div>

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </div>


              {/* =================================================
                  ABOUT US
              ================================================== */}

           <NavLink
  href="/about-us"
  active={isActive("/about-us")}
  isScrolled={isScrolled}
  onMouseEnter={() => setShopOpen(false)}
>
  About Us
</NavLink>


              {/* =================================================
                  BLOG
              ================================================== */}

              <NavLink
                href="/blog"
                active={isActive("/blog")}
                isScrolled={isScrolled}
                onMouseEnter={() => setShopOpen(false)}
              >
                Blog
              </NavLink>


              {/* =================================================
                  CONTACT
              ================================================== */}

              <NavLink
                href="/contact-us"
                active={isActive("/contact-us")}
                isScrolled={isScrolled}
                onMouseEnter={() => setShopOpen(false)}
              >
                Contact Us
              </NavLink>


              {/* =================================================
                  SEARCH
              ================================================== */}

              <div
                className={`
                  flex
                  h-[46px]
                  w-[220px]
                  shrink-0
                  items-center
                  rounded-full
                  border
                  px-4
                  transition-all
                  duration-300

                border-[#cbd8ce] bg-transparent
                `}
              >

                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`
                    mr-3
                    shrink-0

                 text-black
                  `}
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
  type="text"
  placeholder="Search products..."
  onChange={(e) => handleProductSearch(e.target.value)}
  className={`
    w-full
    bg-transparent
    text-sm
    outline-none
    text-black placeholder:text-[#777]
  `}
/>

              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            RIGHT SIDE ICONS
        ================================================== */}

        <div
  className="
    hidden
    items-center
    gap-1
    lg:flex
    xl:gap-2
    text-black
  "
>

          {/* ACCOUNT */}

          <IconButton
            href="/account"
            label="My Account"
            isScrolled={isScrolled}
          >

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


          {/* WISHLIST */}

          <IconButton
            href="/wishlist"
            label="Wishlist"
            isScrolled={isScrolled}
          >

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


          {/* CART */}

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
              text-black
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
                bg-[#8bea42]
                px-1
                text-[9px]
                font-bold
                text-[#17351f]
              "
            >
             {cartCount}
            </span>

          </Link>

        </div>


        {/* =================================================
            MOBILE RIGHT
        ================================================== */}

        <div className="flex items-center gap-1 lg:hidden">

          {/* SEARCH */}

          <button
            type="button"
            onClick={() =>
              setSearchOpen(!searchOpen)
            }
            aria-label="Search"
            className={`
              flex
              h-10
              w-10
              items-center
              justify-center
              transition

              ${
                isScrolled
                  ? "text-[#17251D]"
                  : "text-white"
              }
            `}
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


          {/* CART */}

          <Link
            href="/cart"
            aria-label="Cart"
            className={`
              relative
              flex
              h-10
              w-10
              items-center
              justify-center

              ${
                isScrolled
                  ? "text-[#17251D]"
                  : "text-white"
              }
            `}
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
                bg-[#8bea42]
                px-1
                text-[9px]
                font-bold
                text-[#17351f]
              "
            >
              0
            </span>

          </Link>


          {/* MOBILE MENU */}

          <button
            type="button"
            onClick={() =>
              setMobileOpen(!mobileOpen)
            }
            aria-label="Toggle Menu"
            className={`
              ml-1
              flex
              h-10
              w-10
              items-center
              justify-center
              transition

              ${
                isScrolled
                  ? "text-[#17251D]"
                  : "text-white"
              }
            `}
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
            className={`
              mx-5
              mt-1
              rounded-2xl
              border
              p-4
              backdrop-blur-xl
              lg:hidden

              ${
                isScrolled
                  ? "border-[#cbd8ce] bg-white/95"
                  : "border-white/30 bg-black/30"
              }
            `}
          >

            <div
              className={`
                flex
                h-[46px]
                items-center
                rounded-full
                border
                px-4

                ${
                  isScrolled
                    ? "border-[#cbd8ce] bg-white"
                    : "border-white/30 bg-white/10"
                }
              `}
            >

              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                className={`
                  mr-3

                  ${
                    isScrolled
                      ? "text-[#17251D]"
                      : "text-white"
                  }
                `}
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
                onChange={(e) => handleProductSearch(e.target.value)}
                className={`
                  w-full
                  bg-transparent
                  text-sm
                  outline-none

                  ${
                    isScrolled
                      ? "text-[#17251D] placeholder:text-[#777]"
                      : "text-white placeholder:text-white/60"
                  }
                `}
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
            className={`
              mx-5
              mt-3
              overflow-hidden
              rounded-3xl
              border
              backdrop-blur-xl
              lg:hidden

              ${
                isScrolled
                  ? "border-[#b8ef83]/60 bg-white/95"
                  : "border-[#b8ef83]/50 bg-[#142119]/95"
              }
            `}
          >

            <div className="space-y-1 px-6 py-4">

              <MobileLink
                href="/"
                onClick={() =>
                  setMobileOpen(false)
                }
                active={isActive("/")}
                isScrolled={isScrolled}
              >
                Home
              </MobileLink>


              {/* =================================================
                  MOBILE SHOP
              ================================================== */}

              <button
                type="button"
                onClick={() =>
                  setMobileShopOpen(
                    !mobileShopOpen
                  )
                }
                className={`
                  flex
                  w-full
                  items-center
                  justify-between
                  py-3
                  text-left
                  font-medium
                  transition

                  ${
                    isScrolled
                      ? "text-[#17251D]"
                      : "text-white"
                  }
                `}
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
                    ${
                      mobileShopOpen
                        ? "rotate-180"
                        : ""
                    }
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
                    className={`
                      ml-4
                      border-l
                      pl-4

                      ${
                        isScrolled
                          ? "border-[#b8ef83]/60"
                          : "border-[#b8ef83]/40"
                      }
                    `}
                  >

                    <MobileShopLink
                      href="/shop/products"
                      onClick={() =>
                        setMobileOpen(false)
                      }
                      isScrolled={isScrolled}
                    >
                      All Products
                    </MobileShopLink>

                    <MobileShopLink
                      href="/shop/pain-management"
                      onClick={() =>
                        setMobileOpen(false)
                      }
                      isScrolled={isScrolled}
                    >
                      Pain Management
                    </MobileShopLink>

                    <MobileShopLink
                      href="/shop/skin-hair-care"
                      onClick={() =>
                        setMobileOpen(false)
                      }
                      isScrolled={isScrolled}
                    >
                      Skin & Hair Care
                    </MobileShopLink>

                    <MobileShopLink
                      href="/shop/vitamins-supplements"
                      onClick={() =>
                        setMobileOpen(false)
                      }
                      isScrolled={isScrolled}
                    >
                      Vitamins & Supplements
                    </MobileShopLink>

                    <MobileShopLink
                      href="/shop/sleep-stress-management"
                      onClick={() =>
                        setMobileOpen(false)
                      }
                      isScrolled={isScrolled}
                    >
                      Sleep & Stress Management
                    </MobileShopLink>

                  </motion.div>

                )}

              </AnimatePresence>


              <MobileLink
                href="/about-us"
                onClick={() =>
                  setMobileOpen(false)
                }
                active={isActive("/about-us")}
                isScrolled={isScrolled}
              >
                About Us
              </MobileLink>


              <MobileLink
                href="/blog"
                onClick={() =>
                  setMobileOpen(false)
                }
                active={isActive("/blog")}
                isScrolled={isScrolled}
              >
                Blog
              </MobileLink>


              <MobileLink
                href="/contact-us"
                onClick={() =>
                  setMobileOpen(false)
                }
                active={isActive("/contact-us")}
                isScrolled={isScrolled}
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
   DESKTOP NAV LINK
========================================================= */

function NavLink({
  href,
  active,
  children,
  isScrolled,
  onMouseEnter,
}) {
  return (
   <motion.div
  onMouseEnter={() => {
    if (onMouseEnter) {
      onMouseEnter();
    }
  }}
  whileHover={{
    y: -1,
  }}
      transition={{
        duration: 0.2,
        ease: "easeOut",
      }}
    >
      <Link
        href={href}
     onMouseEnter={onMouseEnter}
        className={`
  flex
  shrink-0
  items-center
  justify-center
  whitespace-nowrap
  rounded-full
  px-5
  py-3
  text-[15px]
  font-medium
  transition-all
  duration-300

          ${
            active
              ? "bg-white text-[#075B3A] shadow-[0_2px_10px_rgba(7,91,58,0.08)]"
              : "text-black hover:bg-white/80 hover:text-[#075B3A]"
          }
        `}
      >
        {children}
      </Link>
    </motion.div>
  );
}


/* =========================================================
   ICON BUTTON
========================================================= */

function IconButton({
  href,
  label,
  children,
  isScrolled,
}) {

  return (

    <Link
      href={href}
      aria-label={label}
      className={`
        group
        flex
        h-10
        w-10
        items-center
        justify-center
        transition
        duration-300
        hover:scale-105

    text-black hover:text-[#075b3a]
      `}
    >
      {children}
    </Link>

  );

}


/* =========================================================
   MOBILE LINK
========================================================= */

function MobileLink({
  href,
  active,
  onClick,
  children,
  isScrolled,
}) {

  return (

    <Link
      href={href}
      onClick={onClick}
      className={`
        block
        border-b
        py-3
        text-[15px]
        font-medium
        transition-colors
        duration-300

        ${
          isScrolled
            ? "border-black/10"
            : "border-white/10"
        }

       text-black hover:text-[#075b3a]
      `}
    >
      {children}
    </Link>

  );

}


/* =========================================================
   MOBILE SHOP LINK
========================================================= */

function MobileShopLink({
  href,
  onClick,
  children,
  isScrolled,
}) {

  return (

    <Link
      href={href}
      onClick={onClick}
      className={`
        block
        py-2.5
        text-sm
        transition

        ${
          isScrolled
            ? "text-[#66736B] hover:text-[#075b3a]"
            : "text-white/70 hover:text-[#b8ef83]"
        }
      `}
    >
      {children}
    </Link>

  );

}