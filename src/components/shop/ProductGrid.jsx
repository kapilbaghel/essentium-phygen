"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import allProducts from "@/components/shop/data/allProducts";


export default function ProductGrid({ products = [] }) {
 

  const PRODUCTS_PER_PAGE = 12;

const [currentPage, setCurrentPage] = useState(1);
const [sortOpen, setSortOpen] = useState(false);
const [sortValue, setSortValue] = useState("Sort by");
const [searchTerm, setSearchTerm] = useState("");
const [showNotFound, setShowNotFound] = useState(false);
const searchResultRef = useRef(null);

useEffect(() => {
  const handleProductSearch = (event) => {
    const value = event.detail;

    setSearchTerm(value);

    if (value.trim()) {
      const query = value.toLowerCase().trim();

      const found = allProducts.some((product) =>
  product.name.toLowerCase().includes(query)
);

      setShowNotFound(!found);
    } else {
      setShowNotFound(false);
    }
  };

  window.addEventListener("product-search", handleProductSearch);

  return () => {
    window.removeEventListener(
      "product-search",
      handleProductSearch
    );
  };
}, [products]);

  const handleSort = (value) => {
    setSortValue(value);
    setSortOpen(false);
  };

  /* =====================================================
     SORT PRODUCTS
  ====================================================== */

  const sortedProducts = useMemo(() => {
    const sorted = [...products];

    switch (sortValue) {
      case "Newest":
        return sorted.reverse();

      case "Price (low to high)":
        return sorted.sort(
          (a, b) => Number(a.salePrice) - Number(b.salePrice)
        );

      case "Price (high to low)":
        return sorted.sort(
          (a, b) => Number(b.salePrice) - Number(a.salePrice)
        );

      case "Name A-Z":
        return sorted.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

      case "Name Z-A":
        return sorted.sort((a, b) =>
          b.name.localeCompare(a.name)
        );

      default:
        return sorted;
    }
  }, [products, sortValue]);

const filteredProducts = useMemo(() => {
  if (!searchTerm.trim()) {
    return sortedProducts;
  }

  const query = searchTerm.toLowerCase().trim();

  return allProducts.filter((product) =>
    product.name.toLowerCase().includes(query)
  );
}, [sortedProducts, searchTerm]);

useEffect(() => {
  setCurrentPage(1);
}, [products, sortValue, searchTerm]);

useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "instant",
  });
}, [currentPage]);

const totalPages = Math.ceil(
  filteredProducts.length / PRODUCTS_PER_PAGE
);

const startIndex =
  (currentPage - 1) * PRODUCTS_PER_PAGE;

const currentProducts = filteredProducts.slice(
  startIndex,
  startIndex + PRODUCTS_PER_PAGE
);

  return (
   <section
  className="
    w-full
    min-h-screen
  "
>

  {showNotFound && (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 px-5">
    <div className="w-full max-w-[400px] rounded-[12px] bg-white p-6 text-center shadow-[0_15px_40px_rgba(0,0,0,0.18)]">
      
      <h3 className="text-lg font-semibold text-[#173F8A]">
        Product Not Found
      </h3>

      <p className="mt-2 text-sm text-[#666]">
        Sorry, we couldn't find any product matching your search.
      </p>

      <button
        type="button"
        onClick={() => setShowNotFound(false)}
        className="mt-5 rounded-[5px] bg-[#173F8A] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#0F2D68]"
      >
        Close
      </button>

    </div>
  </div>
)}

      {/* =====================================================
          TOP SORT AREA
      ====================================================== */}

      <div
        className="
          mx-auto
          flex
          max-w-[1230px]
          justify-end
          px-5
          pt-5
          sm:px-8
          lg:px-0
        "
      >

        <div className="relative w-[150px] sm:w-[170px]">

          {/* SORT BUTTON */}

          <button
            type="button"
            onClick={() => setSortOpen((prev) => !prev)}
            className="
              flex
              h-[36px]
              w-full
              items-center
              justify-between
              rounded-[5px]
              border-[1.5px]
              border-[#173F8A]
              bg-white/95
              px-3
              text-[13px]
              font-medium
              text-[#173F8A]
              shadow-[0_2px_8px_rgba(23,63,138,0.08)]
              transition-all
              duration-200
              hover:bg-[#F5FAFF]
            "
          >

            <span>
              {sortValue}
            </span>

            <ChevronDown
              size={17}
              strokeWidth={1.8}
              className={`
                transition-transform
                duration-200
                ${sortOpen ? "rotate-180" : ""}
              `}
            />

          </button>


          {/* SORT OPTIONS */}

          {sortOpen && (
            <div
              className="
                absolute
                right-0
                top-[41px]
                z-[300]
                w-full
                overflow-hidden
                rounded-[5px]
                border
                border-[#173F8A]
                bg-white
                shadow-[0_8px_20px_rgba(23,63,138,0.15)]
              "
            >

              {[
                "Sort by",
                "Newest",
                "Price (low to high)",
                "Price (high to low)",
                "Name A-Z",
                "Name Z-A",
              ].map((option) => (

                <button
                  key={option}
                  type="button"
                  onClick={() => handleSort(option)}
                  className="
                    block
                    w-full
                    px-4
                    py-2.5
                    text-left
                    text-[12px]
                    text-[#173F8A]
                    transition-colors
                    duration-200
                    hover:bg-[#EAF7FA]
                  "
                >
                  {option}
                </button>

              ))}

            </div>
          )}

        </div>

      </div>


      {/* =====================================================
          PRODUCT GRID
      ====================================================== */}

      <div
        className="
          mx-auto
          grid
          max-w-[1230px]
          grid-cols-1
          gap-x-5
          gap-y-5
          px-5
          pb-16
          pt-5
          sm:grid-cols-2
          sm:px-8
          lg:grid-cols-4
          lg:px-0
        "
      >

      {currentProducts.map((product, index) => (
  <ProductCard
    key={`${product.id}-${product.slug}-${index}`}
    product={product}
    isSectionVisible={true}
    index={index}
   isSearchMatch={
  searchTerm.trim() !== "" &&
  product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase().trim())
}
  />
))}

          </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

    </section>
  );
}