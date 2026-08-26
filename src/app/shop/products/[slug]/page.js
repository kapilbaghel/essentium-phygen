"use client";

import Link from "next/link";
import ProductGallery from "@/components/shop/ProductGallery";
import QuantitySelector from "@/components/shop/QuantitySelector";
import AddToCartButton from "@/components/shop/AddToCartButton";
import allProducts from "@/components/shop/data/allProducts";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }) {
  const { slug } = await params;

  const product = allProducts.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F7F6EF] text-[#17251D]">

      {/* =====================================================
          BREADCRUMB
      ====================================================== */}

      {/* <div className="mx-auto max-w-[1380px] px-5 pt-7 md:px-8 lg:px-10">

        <div className="flex flex-wrap items-center gap-2 text-sm">

          <Link
            href="/"
            className="text-[#53645B] transition-colors hover:text-[#075B3A]"
          >
            Home
          </Link>

          <span className="text-[#9BA69F]">
            ›
          </span>

          <Link
            href="/shop/products"
            className="text-[#53645B] transition-colors hover:text-[#075B3A]"
          >
            Shop
          </Link>

          <span className="text-[#9BA69F]">
            ›
          </span>

          <span className="text-[#53645B]">
            {product.category || "Products"}
          </span>

          <span className="text-[#9BA69F]">
            ›
          </span>

          <span className="font-medium text-[#17251D]">
            {product.name}
          </span>

        </div>

      </div> */}


      {/* =====================================================
          PRODUCT AREA
      ====================================================== */}

    <section
  className="
    mx-auto
    max-w-[1380px]
    px-5
    pt-28
    pb-7
    md:px-8
    md:pt-32
    md:pb-10
    lg:px-10
    lg:pt-36
    lg:pb-12
  "
>

        <div
          className="
            grid
            items-start
            gap-6
            lg:grid-cols-[minmax(0,1.08fr)_minmax(400px,0.92fr)]
            xl:gap-8
          "
        >

          {/* =================================================
              LEFT PRODUCT GALLERY
          ================================================== */}

          <div
            className="
              rounded-[24px]
              bg-[#063D28]
              p-3
              shadow-[0_15px_45px_rgba(6,61,40,0.18)]
              sm:p-4
              lg:p-5
            "
          >

            <ProductGallery
              images={product.images}
              video={product.video}
              productName={product.name}
            />

          </div>


          {/* =================================================
              RIGHT PRODUCT INFORMATION
          ================================================== */}

          <div
            className="
              rounded-[24px]
              bg-[#063D28]
              p-6
              text-white
              shadow-[0_15px_45px_rgba(6,61,40,0.18)]
              sm:p-7
              lg:p-8
            "
          >

            {/* =================================================
                BADGE
            ================================================== */}

            {product.badge && (

              <span
                className="
                  inline-flex
                  rounded-md
                  bg-[#C9E6A5]
                  px-3
                  py-1.5
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.14em]
                  text-[#075B3A]
                "
              >
                {product.badge}
              </span>

            )}


            {/* =================================================
                PRODUCT NAME
            ================================================== */}

            <h1
              className="
                mt-5
                text-3xl
                font-semibold
                leading-[1.08]
                tracking-tight
                text-white
                sm:text-4xl
                lg:text-[42px]
              "
            >
              {product.name}
            </h1>


            {/* =================================================
                SKU
            ================================================== */}

            <p
              className="
                mt-4
                text-xs
                uppercase
                tracking-wide
                text-[#B8CCC0]
              "
            >
              SKU: {product.slug.toUpperCase()}
            </p>


            {/* =================================================
                RATING
            ================================================== */}

            <div className="mt-5 flex items-center gap-3">

              <div className="flex items-center gap-0.5 text-[#E9AD31]">

                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className="text-lg"
                  >
                    ★
                  </span>
                ))}

              </div>

              <span className="text-sm font-semibold text-white">
                4.8
              </span>

              <span className="text-sm text-[#B8CCC0]">
                (128 reviews)
              </span>

            </div>


            {/* =================================================
                PRICE
            ================================================== */}

            <div className="mt-5 flex flex-wrap items-center gap-3">

              {product.originalPrice !== null &&
                product.originalPrice !== undefined && (

                  <span
                    className="
                      text-lg
                      text-[#9FB2A8]
                      line-through
                    "
                  >
                    ₹
                    {Number(
                      product.originalPrice
                    ).toFixed(2)}
                  </span>

                )}

              <span
                className="
                  text-3xl
                  font-bold
                  text-[#D4ECA9]
                "
              >
                ₹
                {Number(
                  product.salePrice
                ).toFixed(2)}
              </span>

              {product.discount && (

                <span
                  className="
                    rounded-md
                    bg-[#C9E6A5]
                    px-3
                    py-1.5
                    text-xs
                    font-bold
                    text-[#075B3A]
                  "
                >
                  {product.discount}
                </span>

              )}

            </div>


            {/* =================================================
                DESCRIPTION
            ================================================== */}

            <div
              className="
                mt-6
                space-y-2
                text-sm
                leading-6
                text-[#D5E2D9]
              "
            >

              <p>
                Helps provide targeted relief and comfort
                for everyday joint and muscle discomfort.
              </p>

              <p>
                Designed for convenient and easy application.
              </p>

              <p>
                Suitable for everyday wellness and active
                lifestyles.
              </p>

            </div>


            {/* =================================================
                QUANTITY
            ================================================== */}

            <div className="mt-7">

              <p className="mb-2 text-sm font-semibold text-white">
                Quantity
              </p>

              <div
                className="
                  inline-block
                  rounded-lg
                  border
                  border-[#6F9583]
                  bg-[#0A4A32]
                "
              >

                <QuantitySelector />

              </div>

            </div>


            {/* =================================================
                ADD TO CART
            ================================================== */}

            <div
              className="
                mt-7
                overflow-hidden
                rounded-lg
              "
            >

              <AddToCartButton
                product={product}
              />

            </div>


            {/* =================================================
                BUY NOW
            ================================================== */}

            <button
              type="button"
              className="
                mt-3
                flex
                w-full
                items-center
                justify-center
                rounded-lg
                border
                border-[#B8D4C1]
                bg-transparent
                px-6
                py-4
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-white
                hover:text-[#075B3A]
              "
            >
              Buy Now
            </button>


            {/* =================================================
                WISHLIST
            ================================================== */}

            <button
              type="button"
              className="
                mt-5
                flex
                w-full
                items-center
                justify-center
                gap-2
                text-sm
                font-medium
                text-[#D5E2D9]
                transition-colors
                hover:text-white
              "
            >

              <span className="text-xl">
                ♡
              </span>

              Add to Wishlist

            </button>

          </div>

        </div>


        {/* =====================================================
            PRODUCT INFORMATION
        ====================================================== */}

        <div
          className="
            mt-7
            overflow-hidden
            rounded-[24px]
            bg-[#063D28]
            text-white
            shadow-[0_15px_45px_rgba(6,61,40,0.15)]
          "
        >

          {/* INGREDIENTS */}

          <details
            open
            className="group border-b border-[#37664F]"
          >

            <summary
              className="
                flex
                cursor-pointer
                list-none
                items-center
                justify-between
                px-5
                py-5
                text-sm
                font-semibold
                tracking-wide
                sm:px-7
              "
            >

              <span>
                INGREDIENTS
              </span>

              <span className="text-xl text-[#C9E6A5]">

                <span className="group-open:hidden">
                  +
                </span>

                <span className="hidden group-open:inline">
                  −
                </span>

              </span>

            </summary>

            <div
              className="
                px-5
                pb-6
                text-sm
                leading-7
                text-[#C9D9D0]
                sm:px-7
              "
            >
              <p>
                Viopatch Knee Pain Relief Patch contains
                optimum concentrated plant extracts including
                Gaultheria, Menthol, Camphor, Eucalyptus Oil
                and Clove Oil.
              </p>
            </div>

          </details>


          {/* HOW TO USE */}

          <details
            className="group border-b border-[#37664F]"
          >

            <summary
              className="
                flex
                cursor-pointer
                list-none
                items-center
                justify-between
                px-5
                py-5
                text-sm
                font-semibold
                tracking-wide
                sm:px-7
              "
            >

              <span>
                HOW TO USE
              </span>

              <span className="text-xl text-[#C9E6A5]">

                <span className="group-open:hidden">
                  +
                </span>

                <span className="hidden group-open:inline">
                  −
                </span>

              </span>

            </summary>

            <div
              className="
                px-5
                pb-6
                text-sm
                leading-7
                text-[#C9D9D0]
                sm:px-7
              "
            >
              <p>
                Follow the usage instructions provided
                with the product.
              </p>
            </div>

          </details>


          {/* ADDITIONAL INFORMATION */}

          <details
            className="group border-b border-[#37664F]"
          >

            <summary
              className="
                flex
                cursor-pointer
                list-none
                items-center
                justify-between
                px-5
                py-5
                text-sm
                font-semibold
                tracking-wide
                sm:px-7
              "
            >

              <span>
                ADDITIONAL INFORMATION
              </span>

              <span className="text-xl text-[#C9E6A5]">

                <span className="group-open:hidden">
                  +
                </span>

                <span className="hidden group-open:inline">
                  −
                </span>

              </span>

            </summary>

            <div
              className="
                px-5
                pb-6
                text-sm
                leading-7
                text-[#C9D9D0]
                sm:px-7
              "
            >
              <p>
                Please refer to the product packaging
                for additional product information.
              </p>
            </div>

          </details>


          {/* HOW IT WORKS */}

          <details
            className="group border-b border-[#37664F]"
          >

            <summary
              className="
                flex
                cursor-pointer
                list-none
                items-center
                justify-between
                px-5
                py-5
                text-sm
                font-semibold
                tracking-wide
                sm:px-7
              "
            >

              <span>
                HOW IT WORKS
              </span>

              <span className="text-xl text-[#C9E6A5]">

                <span className="group-open:hidden">
                  +
                </span>

                <span className="hidden group-open:inline">
                  −
                </span>

              </span>

            </summary>

            <div
              className="
                px-5
                pb-6
                text-sm
                leading-7
                text-[#C9D9D0]
                sm:px-7
              "
            >
              <p>
                The product is designed for convenient
                application and targeted everyday wellness.
              </p>
            </div>

          </details>


          {/* MANUFACTURER */}

          <details className="group">

            <summary
              className="
                flex
                cursor-pointer
                list-none
                items-center
                justify-between
                px-5
                py-5
                text-sm
                font-semibold
                tracking-wide
                sm:px-7
              "
            >

              <span>
                MANUFACTURER DETAILS &amp; CUSTOMER CARE
              </span>

              <span className="text-xl text-[#C9E6A5]">

                <span className="group-open:hidden">
                  +
                </span>

                <span className="hidden group-open:inline">
                  −
                </span>

              </span>

            </summary>

            <div
              className="
                px-5
                pb-6
                text-sm
                leading-7
                text-[#C9D9D0]
                sm:px-7
              "
            >
              <p>
                Please refer to the product packaging
                for manufacturer and customer-care details.
              </p>
            </div>

          </details>

        </div>

      </section>

    </main>
  );
}