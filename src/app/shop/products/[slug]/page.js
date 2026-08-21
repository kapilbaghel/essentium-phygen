
import Link from "next/link";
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
    <main className="min-h-screen bg-white">

      {/* ================================
          BREADCRUMB
      ================================= */}

      <div className="mx-auto max-w-[1200px] px-5 pt-8">

        <div className="text-sm text-[#666]">

          <Link
            href="/"
            className="hover:text-[#397568]"
          >
            Home
          </Link>

          <span className="mx-2">›</span>

       <Link
  href={category.href}
  className="hover:text-[#397568]"
>
  {category.name}
</Link>

          <span className="mx-2">›</span>

          <span className="text-[#333]">
            {product.name}
          </span>

        </div>

      </div>


      {/* ================================
          PRODUCT SECTION
      ================================= */}

      <section className="mx-auto max-w-[1200px] px-5 py-10">

        <div className="grid gap-12 lg:grid-cols-2">

          {/* ================================
              LEFT - PRODUCT IMAGE
          ================================= */}

          <div>

            <div className="flex aspect-square items-center justify-center bg-[#F4F7F6]">

              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain"
              />

            </div>


            {/* THUMBNAILS */}

            <div className="mt-5 flex gap-3 overflow-x-auto">

              <button
                type="button"
                className="h-20 w-20 shrink-0 border border-[#397568] bg-white p-1"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </button>

              {product.hoverImage && (
                <button
                  type="button"
                  className="h-20 w-20 shrink-0 border border-[#ddd] bg-white p-1"
                >
                  <img
                    src={product.hoverImage}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </button>
              )}

            </div>

          </div>


          {/* ================================
              RIGHT - PRODUCT INFORMATION
          ================================= */}

          <div className="flex flex-col justify-center">

            {/* BADGE */}

            {product.badge && (
              <span className="mb-5 w-fit bg-[#397568] px-4 py-2 text-sm font-medium text-white">
                {product.badge}
              </span>
            )}


            {/* PRODUCT NAME */}

            <h1 className="text-3xl font-medium leading-tight text-[#222] md:text-4xl">
              {product.name}
            </h1>


            {/* SKU */}

            <p className="mt-4 text-sm text-[#777]">
              SKU: {product.slug.toUpperCase()}
            </p>


            {/* PRICE */}

            <div className="mt-5 flex items-center gap-2">

              {product.originalPrice !== null &&
                product.originalPrice !== undefined && (
                  <span className="text-lg text-[#777] line-through">
                    ₹{Number(product.originalPrice).toFixed(2)}
                  </span>
                )}

              <span className="text-2xl font-semibold text-[#222]">
                ₹{Number(product.salePrice).toFixed(2)}
              </span>

            </div>


            {/* DISCOUNT */}

            {product.discount && (
              <p className="mt-2 text-sm font-medium text-[#397568]">
                {product.discount}
              </p>
            )}


            {/* DESCRIPTION */}

            <div className="mt-7 space-y-2 text-sm leading-6 text-[#444]">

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


            {/* QUANTITY */}

            <div className="mt-7">

              <p className="mb-2 text-sm font-medium text-[#333]">
                Quantity
              </p>

          <QuantitySelector />

            </div>


            {/* BUTTONS */}

   



            <div className="mt-7 space-y-3">

           <AddToCartButton product={product} />

              <button
                type="button"
                className="w-full bg-black px-6 py-4 text-base font-semibold text-white transition hover:bg-[#222]"
              >
                Buy Now
              </button>

            </div>

                     {/* ================================
    PRODUCT INFORMATION ACCORDION
================================= */}

            <div className="mt-8 border-t border-[#ddd]">

  {/* INGREDIENTS */}

  <details
    open
    className="group border-b border-[#ddd]"
  >
    <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-medium text-[#333]">
      <span>INGREDIENTS</span>

      <span className="text-xl font-light">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">−</span>
      </span>
    </summary>

    <div className="pb-5 text-sm leading-6 text-[#555]">
      <p>
        Viopatch Knee Pain Relief Patch contains optimum
        concentrated plant extracts including Gaultheria,
        Menthol, Camphor, Eucalyptus Oil and Clove Oil.
      </p>
    </div>
  </details>


  {/* HOW TO USE */}

  <details className="group border-b border-[#ddd]">

    <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-medium text-[#333]">
      <span>HOW TO USE</span>

      <span className="text-xl font-light">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">−</span>
      </span>
    </summary>

    <div className="pb-5 text-sm leading-6 text-[#555]">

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


  {/* ADDITIONAL INFORMATION */}

  <details className="group border-b border-[#ddd]">

    <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-medium text-[#333]">
      <span>ADDITIONAL INFORMATION</span>

      <span className="text-xl font-light">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">−</span>
      </span>
    </summary>

    <div className="pb-5 text-sm leading-6 text-[#555]">

      <p>
        For external use only. Keep away from eyes,
        mucous membranes and damaged skin.
      </p>

    </div>

  </details>


  {/* HOW IT WORKS */}

  <details className="group border-b border-[#ddd]">

    <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-medium text-[#333]">
      <span>HOW IT WORKS</span>

      <span className="text-xl font-light">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">−</span>
      </span>
    </summary>

    <div className="pb-5 text-sm leading-6 text-[#555]">

      <p>
        The patch provides targeted application of its
        active botanical ingredients to the selected area,
        helping provide soothing comfort.
      </p>

    </div>

  </details>


  {/* MANUFACTURER */}

  <details className="group border-b border-[#ddd]">

    <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-medium text-[#333]">
      <span>
        MANUFACTURER DETAILS &amp; CUSTOMER CARE
      </span>

      <span className="text-xl font-light">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">−</span>
      </span>
    </summary>

    <div className="pb-5 text-sm leading-6 text-[#555]">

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