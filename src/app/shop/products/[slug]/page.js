import Link from "next/link";
import ProductGallery from "@/components/shop/ProductGallery";
import { notFound } from "next/navigation";
import QuantitySelector from "@/components/shop/QuantitySelector";
import AddToCartButton from "@/components/shop/AddToCartButton";
import allProducts from "@/components/shop/data/allProducts";

export default async function ProductPage({ params }) {
  const { slug } = await params;

  const product = allProducts.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  const categoryInfo = {
    "pain-management": {
      name: "Pain Management",
      href: "/shop/pain-management",
    },

    "skin-hair-care": {
      name: "Skin & Hair Care",
      href: "/shop/skin-hair-care",
    },

    "vitamins-supplements": {
      name: "Vitamins & Supplements",
      href: "/shop/vitamins-supplements",
    },

    "sleep-stress-management": {
      name: "Sleep & Stress Management",
      href: "/shop/sleep-stress-management",
    },
  };

  const category = categoryInfo[product.category];

  return (
    <main className="min-h-screen bg-[#F2FAF4] text-[#17251D]">

      {/* =====================================================
          BREADCRUMB
      ====================================================== */}

      <div className="mx-auto max-w-[1280px] px-5 pt-7 md:px-8 lg:px-10">

        <div className="flex flex-wrap items-center text-sm text-[#53645B]">

          <Link
            href="/"
            className="transition-colors duration-200 hover:text-[#075B3A]"
          >
            Home
          </Link>

          <span className="mx-2 text-[#789084]">
            ›
          </span>

          <Link
            href={category.href}
            className="transition-colors duration-200 hover:text-[#075B3A]"
          >
            {category.name}
          </Link>

          <span className="mx-2 text-[#789084]">
            ›
          </span>

          <span className="text-[#17251D]">
            {product.name}
          </span>

        </div>

      </div>


      {/* =====================================================
          PRODUCT SECTION
      ====================================================== */}

      <section className="mx-auto max-w-[1280px] px-5 py-7 md:px-8 md:py-9 lg:px-10 lg:py-10">

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">

          {/* =================================================
              LEFT - PRODUCT GALLERY
          ================================================= */}

          <div className="w-full">

            <div
              className="
                rounded-2xl
                border-2
                border-[#075B3A]
                bg-white
                p-3
                shadow-[0_8px_30px_rgba(7,91,58,0.06)]
                md:p-4
              "
            >

              <ProductGallery
                images={product.images}
                video={product.video}
                productName={product.name}
              />

            </div>

          </div>


          {/* =================================================
              RIGHT - PRODUCT INFORMATION
          ================================================= */}

          <div className="flex flex-col">

            {/* =================================================
                BADGE
            ================================================= */}

            {product.badge && (
              <span
                className="
                  mb-5
                  w-fit
                  rounded-sm
                  bg-[#075B3A]
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-white
                "
              >
                {product.badge}
              </span>
            )}


            {/* =================================================
                PRODUCT NAME
            ================================================= */}

            <h1
              className="
                text-3xl
                font-semibold
                leading-[1.15]
                tracking-[-0.02em]
                text-[#17251D]
                md:text-4xl
                lg:text-[40px]
              "
            >
              {product.name}
            </h1>


            {/* =================================================
                SKU
            ================================================= */}

            <p className="mt-4 text-sm text-[#718078]">
              SKU: {product.slug.toUpperCase()}
            </p>


            {/* =================================================
                PRICE
            ================================================= */}

            <div className="mt-5 flex items-center gap-3">

              {product.originalPrice !== null &&
                product.originalPrice !== undefined && (
                  <span
                    className="
                      text-lg
                      text-[#7A8580]
                      line-through
                    "
                  >
                    ₹{Number(product.originalPrice).toFixed(2)}
                  </span>
                )}

              <span
                className="
                  text-2xl
                  font-bold
                  text-[#075B3A]
                  md:text-3xl
                "
              >
                ₹{Number(product.salePrice).toFixed(2)}
              </span>

            </div>


            {/* =================================================
                DISCOUNT
            ================================================= */}

            {product.discount && (
              <p className="mt-2 text-sm font-semibold text-[#075B3A]">
                {product.discount}
              </p>
            )}


            {/* =================================================
                DESCRIPTION
            ================================================= */}

            <div
              className="
                mt-7
                space-y-2
                text-sm
                leading-6
                text-[#43534B]
                md:text-[15px]
              "
            >

              <p>
                Helps provide targeted relief and comfort for
                everyday joint and muscle discomfort.
              </p>

              <p>
                Designed for convenient and easy application.
              </p>

              <p>
                Suitable for everyday wellness and active lifestyles.
              </p>

            </div>


            {/* =================================================
                QUANTITY
            ================================================= */}

            <div className="mt-7">

              <p
                className="
                  mb-2
                  text-sm
                  font-semibold
                  text-[#17251D]
                "
              >
                Quantity
              </p>

              <QuantitySelector />

            </div>


            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="mt-7 space-y-3">

              <div
                className="
                  overflow-hidden
                  rounded-sm
                  transition-transform
                  duration-200
                  hover:-translate-y-[1px]
                "
              >
                <AddToCartButton product={product} />
              </div>


              <button
                type="button"
                className="
                  w-full
                  rounded-sm
                  bg-black
                  px-6
                  py-4
                  text-base
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-[#075B3A]
                  hover:shadow-md
                "
              >
                Buy Now
              </button>

            </div>


            {/* =================================================
                PRODUCT INFORMATION ACCORDION
            ================================================= */}

            <div
              className="
                mt-8
                border-t-2
                border-[#075B3A]
              "
            >

              {/* =================================================
                  INGREDIENTS
              ================================================= */}

              <details
                open
                className="
                  group
                  border-b
                  border-[#075B3A]
                "
              >

                <summary
                  className="
                    flex
                    cursor-pointer
                    list-none
                    items-center
                    justify-between
                    py-5
                    text-sm
                    font-semibold
                    text-[#17251D]
                  "
                >

                  <span>
                    INGREDIENTS
                  </span>

                  <span
                    className="
                      text-xl
                      font-semibold
                      text-[#075B3A]
                    "
                  >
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
                    pb-5
                    text-sm
                    leading-6
                    text-[#53645B]
                  "
                >

                  <p>
                    Viopatch Knee Pain Relief Patch contains optimum
                    concentrated plant extracts including Gaultheria,
                    Menthol, Camphor, Eucalyptus Oil and Clove Oil.
                  </p>

                </div>

              </details>


              {/* =================================================
                  HOW TO USE
              ================================================= */}

              <details
                className="
                  group
                  border-b
                  border-[#075B3A]
                "
              >

                <summary
                  className="
                    flex
                    cursor-pointer
                    list-none
                    items-center
                    justify-between
                    py-5
                    text-sm
                    font-semibold
                    text-[#17251D]
                  "
                >

                  <span>
                    HOW TO USE
                  </span>

                  <span
                    className="
                      text-xl
                      font-semibold
                      text-[#075B3A]
                    "
                  >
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
                    pb-5
                    text-sm
                    leading-6
                    text-[#53645B]
                  "
                >

                  <ol className="list-decimal space-y-2 pl-5">

                    <li>
                      Clean and dry the affected area before application.
                    </li>

                    <li>
                      Remove the protective film from the patch.
                    </li>

                    <li>
                      Apply the patch directly to the affected area.
                    </li>

                    <li>
                      Follow the recommended usage duration mentioned
                      on the product packaging.
                    </li>

                  </ol>

                </div>

              </details>


              {/* =================================================
                  ADDITIONAL INFORMATION
              ================================================= */}

              <details
                className="
                  group
                  border-b
                  border-[#075B3A]
                "
              >

                <summary
                  className="
                    flex
                    cursor-pointer
                    list-none
                    items-center
                    justify-between
                    py-5
                    text-sm
                    font-semibold
                    text-[#17251D]
                  "
                >

                  <span>
                    ADDITIONAL INFORMATION
                  </span>

                  <span
                    className="
                      text-xl
                      font-semibold
                      text-[#075B3A]
                    "
                  >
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
                    pb-5
                    text-sm
                    leading-6
                    text-[#53645B]
                  "
                >

                  <p>
                    For external use only. Keep away from eyes,
                    mucous membranes and damaged skin.
                  </p>

                </div>

              </details>


              {/* =================================================
                  HOW IT WORKS
              ================================================= */}

              <details
                className="
                  group
                  border-b
                  border-[#075B3A]
                "
              >

                <summary
                  className="
                    flex
                    cursor-pointer
                    list-none
                    items-center
                    justify-between
                    py-5
                    text-sm
                    font-semibold
                    text-[#17251D]
                  "
                >

                  <span>
                    HOW IT WORKS
                  </span>

                  <span
                    className="
                      text-xl
                      font-semibold
                      text-[#075B3A]
                    "
                  >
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
                    pb-5
                    text-sm
                    leading-6
                    text-[#53645B]
                  "
                >

                  <p>
                    The patch provides targeted application of its
                    active botanical ingredients to the selected area,
                    helping provide soothing comfort.
                  </p>

                </div>

              </details>


              {/* =================================================
                  MANUFACTURER
              ================================================= */}

              <details
                className="
                  group
                  border-b
                  border-[#075B3A]
                "
              >

                <summary
                  className="
                    flex
                    cursor-pointer
                    list-none
                    items-center
                    justify-between
                    py-5
                    text-sm
                    font-semibold
                    text-[#17251D]
                  "
                >

                  <span>
                    MANUFACTURER DETAILS &amp; CUSTOMER CARE
                  </span>

                  <span
                    className="
                      text-xl
                      font-semibold
                      text-[#075B3A]
                    "
                  >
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
                    pb-5
                    text-sm
                    leading-6
                    text-[#53645B]
                  "
                >

                  <p>
                    For manufacturer information, customer support,
                    usage guidance and product-related queries,
                    please refer to the details provided on the
                    product packaging.
                  </p>

                </div>

              </details>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}