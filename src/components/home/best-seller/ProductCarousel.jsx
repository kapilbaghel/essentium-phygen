"use client";

import { useRef } from "react";
import ProductCard from "./ProductCard";

export default function ProductCarousel({ products }) {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">

      {/* ==============================
          LEFT ARROW
      =============================== */}

      <button
        type="button"
        onClick={scrollLeft}
        aria-label="Previous products"
        className="absolute left-0 top-[40%] z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#DCE7DF] bg-white text-[#075B3A] shadow-md transition-all duration-300 hover:bg-[#075B3A] hover:text-white"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M15 18 9 12l6-6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>


      {/* ==============================
          PRODUCT LIST
      =============================== */}

      <div
        ref={sliderRef}
        className="flex gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[270px] flex-1 md:min-w-[285px]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>


      {/* ==============================
          RIGHT ARROW
      =============================== */}

      <button
        type="button"
        onClick={scrollRight}
        aria-label="Next products"
        className="absolute right-0 top-[40%] z-20 flex h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-[#DCE7DF] bg-white text-[#075B3A] shadow-md transition-all duration-300 hover:bg-[#075B3A] hover:text-white"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="m9 18 6-6-6-6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

    </div>
  );
}