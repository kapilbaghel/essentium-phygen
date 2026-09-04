"use client";

import { useEffect, useState } from "react";
import Link from "next/link";



export default function WishlistPage() {

const [wishlistProducts, setWishlistProducts] = useState([]);
const [currentPage, setCurrentPage] = useState(1);

useEffect(() => {
  const loadWishlist = () => {
    const savedWishlist = localStorage.getItem("wishlist");

if (savedWishlist) {
  setWishlistProducts(JSON.parse(savedWishlist));
  setCurrentPage(1);
} else {
  setWishlistProducts([]);
  setCurrentPage(1);
}
  };

  // Page load hote hi wishlist load karo
  loadWishlist();

  // Wishlist update hone par dobara load karo
  window.addEventListener("wishlist-updated", loadWishlist);

  return () => {
    window.removeEventListener("wishlist-updated", loadWishlist);
  };
}, []);

const PRODUCTS_PER_PAGE = 10;

const sortedWishlistProducts = [...wishlistProducts].reverse();

const totalPages = Math.ceil(
  sortedWishlistProducts.length / PRODUCTS_PER_PAGE
);

console.log("WISHLIST PRODUCTS:", wishlistProducts.length);
console.log("TOTAL PAGES:", totalPages);
console.log("WISHLIST DATA:", wishlistProducts);

const startIndex =
  (currentPage - 1) * PRODUCTS_PER_PAGE;

const currentProducts = sortedWishlistProducts.slice(
  startIndex,
  startIndex + PRODUCTS_PER_PAGE
);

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

         {currentProducts.map((product) => (

           <article
          key={product.slug}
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
  aria-label={`Remove ${product.name} from wishlist`}
  onClick={() => {
    const savedWishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    const updatedWishlist = savedWishlist.filter(
      (item) => item.slug !== product.slug
    );

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    setWishlistProducts(updatedWishlist);

    window.dispatchEvent(
      new Event("wishlist-updated")
    );

    // Agar current page remove hone ke baad empty ho jaye
    const newTotalPages = Math.max(
      1,
      Math.ceil(updatedWishlist.length / PRODUCTS_PER_PAGE)
    );

    setCurrentPage((page) =>
      Math.min(page, newTotalPages)
    );
  }}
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
  ₹{Number(product.salePrice || 0).toFixed(2)}
  </span>


  {/* ORIGINAL PRICE */}

  <span className="text-xs text-[#8A948E] line-through">
  ₹{Number(product.originalPrice || 0).toFixed(2)}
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
{product.originalPrice && product.salePrice
  ? Math.round(
      ((product.originalPrice - product.salePrice) /
        product.originalPrice) *
        100
    )
  : 0}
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

         {/* ================================
            PAGINATION
        ================================= */}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">

            <button
              type="button"
              onClick={() =>
                setCurrentPage((page) => Math.max(page - 1, 1))
              }
              disabled={currentPage === 1}
              className="rounded-full border border-[#08785F] px-5 py-2.5 text-xs font-semibold text-[#08785F] hover:bg-[#08785F] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Previous
            </button>

            <span className="rounded-full bg-[#075B3A] px-4 py-2.5 text-xs font-semibold text-white">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(page + 1, totalPages)
                )
              }
              disabled={currentPage === totalPages}
              className="rounded-full border border-[#08785F] px-5 py-2.5 text-xs font-semibold text-[#08785F] hover:bg-[#08785F] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
               Next →
            </button>

          </div>
        )}

      </div>

    </main>
  );
}
