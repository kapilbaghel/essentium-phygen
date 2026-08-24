import { enrichedBestSellerProducts } from "./data/products";
import ProductCarousel from "./ProductCarousel";

export default function BestSeller() {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
      bg-transparent
        px-4
        py-10
        sm:px-6
        md:px-8
        lg:px-12
        xl:px-16
      "
    >
      

      <div className="relative mx-auto max-w-[1250px]">

        {/* =========================
            HEADING
        ========================== */}

        <div className="mb-7 text-center">

          <div className="flex items-center justify-center gap-3">

            <span className="h-px w-9 bg-[#C9A24D]" />

            <span
              className="
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[#08785F]
              "
            >
              Our Favorites
            </span>

            <span className="h-px w-9 bg-[#C9A24D]" />

          </div>

          <h2
            className="
              mt-2
              text-[30px]
              font-semibold
              leading-tight
              text-[#075B3A]
              md:text-[36px]
            "
          >
            Best Sellers
          </h2>

          <p
            className="
              mx-auto
              mt-2
              max-w-[430px]
              text-[10px]
              leading-[1.6]
              text-[#52665A]
              md:text-[11px]
            "
          >
            Discover our most loved wellness products,
            trusted by our customers.
          </p>

          <div className="mt-2 flex justify-center gap-2">
            <span className="h-px w-5 bg-[#C9A24D]" />
            <span className="text-[8px] text-[#C9A24D]">✦</span>
            <span className="h-px w-5 bg-[#C9A24D]" />
          </div>

        </div>


        {/* =========================
            PRODUCT CAROUSEL
        ========================== */}

        <ProductCarousel
          products={enrichedBestSellerProducts}
        />

      </div>
    </section>
  );
}