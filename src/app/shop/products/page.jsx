import Link from "next/link";
import Image from "next/image";
import allProducts from "@/components/shop/data/allProducts";

export default function AllProductsPage() {
  return (
<main
  className="
    relative
    min-h-screen
    overflow-hidden
    bg-[#F2FAF4]
    text-[#17251D]
  "
>

  {/* <div
  className="
    pointer-events-none
    absolute
    inset-0
    z-0
    bg-no-repeat
    bg-top
    bg-[length:100%_auto]
  "
  style={{
    backgroundImage: "url('/images/website-background.png')",
  }}
/> */}


      {/* =========================================
          PAGE HEADER
      ========================================= */}
<section
  className="
    relative
    overflow-hidden
    border-b
     border-[#DDEBE1]
  
  "

>
    <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-28 pb-8 md:px-8 md:pt-32 lg:px-10 lg:pt-36">

          {/* Breadcrumb */}
          <div className="mb-5 flex items-center text-sm text-[#66736B]">
{/* 
            <Link
              href="/"
              className="transition-colors hover:text-[#075B3A]"
            >
              Home
            </Link>

            <span className="mx-2">
              ›
            </span>

            <span className="font-medium text-[#17251D]">
              All Products
            </span> */}

          </div>


          {/* Heading */}
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>

              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#397568]">
                Shop
              </p>

              <h1 className="text-3xl font-semibold tracking-tight text-[#17251D] md:text-4xl lg:text-5xl">
                All Products
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#66736B] md:text-base">
                Explore our complete range of science-powered wellness
                products inspired by nature.
              </p>

            </div>


            {/* Product Count */}
            <div className="w-fit rounded-full border border-[#CFE0D5] bg-[#F8FCF9] px-5 py-2.5 text-sm font-medium text-[#397568]">
              {allProducts.length} Products
            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          PRODUCTS SECTION
      ========================================= */}
     <section className="relative z-10 mx-auto max-w-[1400px] px-5 py-10 md:px-8 lg:px-10">


        {/* =========================================
            TOP BAR
        ========================================= */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#DDEBE1] pb-5 sm:flex-row sm:items-center">

          <div>

            <h2 className="text-xl font-semibold text-[#17251D]">
              Shop All Products
            </h2>

            <p className="mt-1 text-sm text-[#66736B]">
              Showing {allProducts.length} products
            </p>

          </div>


          {/* Sort */}
          <select
            defaultValue="default"
            className="
              h-11
              rounded-lg
              border
              border-[#CFE0D5]
              bg-white
              px-4
              text-sm
              text-[#17251D]
              outline-none
              transition
              focus:border-[#075B3A]
              focus:ring-2
              focus:ring-[#075B3A]/10
            "
          >

            <option value="default">
              Sort by
            </option>

            <option value="low">
              Price: Low to High
            </option>

            <option value="high">
              Price: High to Low
            </option>

            <option value="name">
              Name: A-Z
            </option>

          </select>

        </div>


        {/* =========================================
            PRODUCT GRID
        ========================================= */}
        <div
          className="
            grid
            grid-cols-1
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >

          {allProducts.map((product) => {

            /* =====================================
               DISCOUNT CALCULATION
            ====================================== */

            const originalPrice = Number(product.originalPrice);
            const salePrice = Number(product.salePrice);

            const discountPercentage =
              originalPrice > salePrice
                ? Math.round(
                    ((originalPrice - salePrice) /
                      originalPrice) *
                      100
                  )
                : 0;


            return (

              <Link
                key={product.slug}
                href={`/shop/products/${product.slug}`}
                className="
                  group
                  overflow-hidden
                  rounded-2xl
                  border
                  border-[#DDEBE1]
                  bg-white
                  shadow-[0_5px_20px_rgba(7,91,58,0.05)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#397568]
                  hover:shadow-[0_15px_35px_rgba(7,91,58,0.12)]
                "
              >

                {/* =====================================
                    IMAGE
                ====================================== */}

                <div className="relative aspect-square overflow-hidden bg-[#EEF7F3]">

                  {product.images?.[0] && (

                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="
                        (max-width: 640px) 100vw,
                        (max-width: 1024px) 50vw,
                        (max-width: 1280px) 33vw,
                        25vw
                      "
                      className="
                        object-contain
                        p-7
                        transition-transform
                        duration-500
                        group-hover:scale-105
                      "
                    />

                  )}


                  {/* =================================
                      BADGES
                  ================================== */}

                  <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">

                    {/* Existing Badge */}

                    {product.badge && (

                      <span
                        className="
                          rounded-full
                          bg-[#075B3A]
                          px-3
                          py-1.5
                          text-xs
                          font-semibold
                          text-white
                          shadow-sm
                        "
                      >
                        {product.badge}
                      </span>

                    )}


               

                

                  </div>

                </div>


                {/* =====================================
                    PRODUCT INFORMATION
                ====================================== */}

                <div className="p-5">


                  {/* Category */}

                  {product.category && (

                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[#397568]">
                      {product.category.replaceAll("-", " ")}
                    </p>

                  )}


                  {/* Product Name */}

                  <h3
                    className="
                      min-h-[48px]
                      text-base
                      font-semibold
                      leading-6
                      text-[#17251D]
                      transition-colors
                      group-hover:text-[#075B3A]
                    "
                  >
                    {product.name}
                  </h3>


                  {/* =================================
                      PRICE
                  ================================== */}

           <div className="mt-4 flex flex-wrap items-center gap-2">

  {/* Original Price */}
  {product.originalPrice !== null &&
    product.originalPrice !== undefined && (
      <span className="text-sm text-[#89958E] line-through">
        ₹{Number(product.originalPrice).toFixed(2)}
      </span>
    )}

  {/* Sale Price */}
  <span className="text-lg font-bold text-[#075B3A]">
    ₹{Number(product.salePrice).toFixed(2)}
  </span>

  {/* Discount */}
  {discountPercentage > 0 && (
    <span
      className="
        rounded-full
        bg-[#DCEFE3]
        px-2.5
        py-1
        text-xs
        font-bold
        text-[#075B3A]
      "
    >
      {discountPercentage}% OFF
    </span>
  )}

</div>


                  {/* =================================
                      VIEW PRODUCT
                  ================================== */}

                  <div
                    className="
                      mt-5
                      flex
                      items-center
                      justify-between
                      border-t
                      border-[#E5EEE8]
                      pt-4
                      text-sm
                      font-semibold
                      text-[#397568]
                    "
                  >

                    <span>
                      View Product
                    </span>


                    <span
                      className="
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        bg-[#EDF8E9]
                        transition-all
                        duration-300
                        group-hover:bg-[#075B3A]
                        group-hover:text-white
                      "
                    >
                      →
                    </span>

                  </div>

                </div>

              </Link>

            );

          })}

        </div>

      </section>

    </main>
  );
}