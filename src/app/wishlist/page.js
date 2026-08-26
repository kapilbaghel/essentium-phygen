"use client";


import Link from "next/link";

const wishlistProducts = [
  {
    id: 1,
    name: "VIOPATCH Feminine Pain Relief Patch",
    slug: "viopatch-feminine-pain-relief-patch-10ct",
    image:
      "https://static.wixstatic.com/media/5b5a16_976904ea122a4c0cbdd60a3f59a150dc~mv2.jpg/v1/fit/w_378,h_378,q_90,enc_avif,quality_auto/5b5a16_976904ea122a4c0cbdd60a3f59a150dc~mv2.jpg",
    originalPrice: 599,
    salePrice: 399,
  },

  {
    id: 1,
    name: "Ever UV Guard SPF50",
    slug: "Ever-UV-Guard-SPF50",
    image:
      "https://static.wixstatic.com/media/2a37a4_588ad9fff2a44b03a3d638828d9d1f26~mv2.jpg/v1/fit/w_471,h_471,q_90,enc_avif,quality_auto/2a37a4_588ad9fff2a44b03a3d638828d9d1f26~mv2.jpg",
    originalPrice: 600,
    salePrice: 499,
  },

  {
    id: 1,
    name: "Vittum Ashwagandha Capsules",
    slug: "Vittum-Ashwagandha-Capsules",
    image:
       "https://static.wixstatic.com/media/2a37a4_0d4ebaba6746445d91d1bea6e4c9fc09~mv2.jpg/v1/fit/w_471,h_471,q_90,enc_avif,quality_auto/2a37a4_0d4ebaba6746445d91d1bea6e4c9fc09~mv2.jpg",
    originalPrice: 699,
    salePrice: 599,
  },

  {
    id: 4,
    name: "Vittum Melatonin Sleep 'n' Stress Support Tablets",
    slug: "Vittum-Melatonin-Sleep-'n'-Stress-Support-Tablets",
    image:
     "https://static.wixstatic.com/media/2a37a4_34e6c27f036f45feb1122428bfaa76f9~mv2.jpg/v1/fit/w_471,h_471,q_90,enc_avif,quality_auto/2a37a4_34e6c27f036f45feb1122428bfaa76f9~mv2.jpg",
    originalPrice: 533,
    salePrice: 499,
  },
];

export default function WishlistPage() {
  return (
    <main className="min-h-screen bg-transparent px-5 py-20 md:px-8 md:py-24 lg:px-14">

      <div className="mx-auto max-w-[1200px]">

        {/* =========================================
            HEADING
        ========================================== */}

        <div className="mb-10 text-center">

          <div className="mb-3 flex items-center justify-center gap-3">

            <span className="h-px w-8 bg-[#C9A24D]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#367968]">
              My Favorites
            </span>

            <span className="h-px w-8 bg-[#C9A24D]" />

          </div>

          <h1 className="text-3xl font-semibold text-[#075B3A] md:text-4xl">
            My Wishlist
          </h1>

          <p className="mx-auto mt-3 max-w-[520px] text-sm leading-6 text-[#657269]">
            Your favorite products, all in one place.
          </p>

        </div>


        {/* =========================================
            WISHLIST PRODUCTS
        ========================================== */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {wishlistProducts.map((product) => (

            <article
              key={product.id}
              className="
                group
                overflow-hidden
                rounded-[18px]
                border
                border-[#DCE9DF]
                bg-white
                shadow-[0_5px_20px_rgba(7,91,58,0.05)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#C9A24D]
                hover:shadow-[0_12px_30px_rgba(7,91,58,0.10)]
              "
            >

              {/* =====================================
                  IMAGE
              ====================================== */}

              <div className="relative aspect-square overflow-hidden bg-[#F5F8F6]">

                

                <Link
                  href={`/shop/products/${product.slug}`}
                  className="block h-full w-full"
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    className="
                      h-full
                      w-full
                      object-contain
                      p-5
                      transition-transform
                      duration-500
                      group-hover:scale-105
                    "
                  />

                </Link>


                {/* HEART */}

                <button
                  type="button"
                  aria-label="Wishlist"
                  className="
                    absolute
                    right-3
                    top-3
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    text-[#08785F]
                    shadow-[0_3px_12px_rgba(0,0,0,0.12)]
                    transition-all
                    duration-300
                    hover:bg-[#08785F]
                    hover:text-white
                  "
                >

                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >

                    <path
                      d="
                        M20.8 8.8
                        c0 5.2-8.8 10.2-8.8 10.2
                        S3.2 14 3.2 8.8
                        C3.2 5.7 5.3 4 8 4
                        c1.7 0 3.2.8 4 2.2
                        C12.8 4.8 14.3 4 16 4
                        c2.7 0 4.8 1.7 4.8 4.8Z
                      "
                    />

                  </svg>

                </button>

              </div>


              {/* =====================================
                  PRODUCT INFORMATION
              ====================================== */}

              <div className="p-4">

                <Link
                  href={`/shop/products/${product.slug}`}
                >

                  <h2
                    className="
                      text-sm
                      font-medium
                      leading-5
                      text-[#17251D]
                      transition-colors
                      duration-300
                      hover:text-[#08785F]
                    "
                  >
                    {product.name}
                  </h2>

                </Link>


                {/* PRICE */}

               <div className="mt-2 flex items-center gap-2">

  {/* SALE PRICE */}

  <span className="text-sm font-semibold text-[#075B3A]">
    ₹{product.salePrice.toFixed(2)}
  </span>


  {/* ORIGINAL PRICE */}

  <span className="text-xs text-[#8A948E] line-through">
    ₹{product.originalPrice.toFixed(2)}
  </span>


  {/* DISCOUNT */}

  <span
    className="
      rounded-md
      bg-[#E8F4EC]
      px-2
      py-1
      text-[10px]
      font-semibold
      text-[#08785F]
    "
  >
    {Math.round(
      ((product.originalPrice - product.salePrice) /
        product.originalPrice) *
        100
    )}
    % OFF
  </span>

</div>


                {/* VIEW PRODUCT */}

                <Link
                  href={`/shop/products/${product.slug}`}
                  className="
                    mt-4
                    block
                    rounded-full
                    border
                    border-[#08785F]
                    px-4
                    py-2.5
                    text-center
                    text-xs
                    font-semibold
                    text-[#08785F]
                    transition-all
                    duration-300
                    hover:bg-[#08785F]
                    hover:text-white
                  "
                >
                  View Product →
                </Link>

              </div>

            </article>

          ))}

        </div>

      </div>

    </main>
  );
}