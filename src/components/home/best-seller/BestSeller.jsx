import { enrichedBestSellerProducts } from "./data/products";
import ProductCarousel from "./ProductCarousel";

export default function BestSeller() {
  return (
    <section className="w-full bg-white px-5 py-14 md:px-8 md:py-16 lg:px-14 lg:py-20">

      <div className="mx-auto max-w-[1350px]">

        {/* =====================================================
            SECTION HEADING
        ====================================================== */}

        <div className="mb-9 text-center md:mb-11">

          {/* Small Label */}

          <div className="flex items-center justify-center gap-3">

            <span className="h-[1px] w-10 bg-[#C9A24D]" />

            <span className="text-xs font-semibold uppercase tracking-[0.20em] text-[#1F863D]">
              Our Favorites
            </span>

            <span className="h-[1px] w-10 bg-[#C9A24D]" />

          </div>


          {/* Main Heading */}

          <h2 className="mt-3 text-3xl font-medium tracking-tight text-[#075B3A] md:text-4xl">
            Best Seller
          </h2>


          {/* Description */}

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#657269]">
            Discover our most loved wellness products, trusted by our customers.
          </p>

        </div>


        {/* =====================================================
            PRODUCT CAROUSEL
        ====================================================== */}

     <ProductCarousel products={enrichedBestSellerProducts} />


        {/* =====================================================
            VIEW ALL PRODUCTS
        ====================================================== */}

        <div className="mt-9 flex justify-center">

          <a
            href="/shop"
            className="group inline-flex items-center gap-2 border-b border-[#C9A24D] pb-1 text-sm font-medium text-[#075B3A] transition-colors duration-300 hover:text-[#1F863D]"
          >

            View All Products

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>

          </a>

        </div>

      </div>

    </section>
  );
}