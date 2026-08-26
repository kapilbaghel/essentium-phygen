"use client";

import { useEffect, useRef, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductCarousel({
  products = [],
  isSectionVisible = false,
}) {
  const sliderRef = useRef(null);

  const [cardsPerView, setCardsPerView] = useState(4);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(4);
      }
    };

    updateCards();

    window.addEventListener("resize", updateCards);

    return () => {
      window.removeEventListener("resize", updateCards);
    };
  }, []);

  const totalSlides = Math.max(
    1,
    Math.ceil(products.length / cardsPerView)
  );

  const moveToSlide = (index) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const nextIndex = Math.max(
      0,
      Math.min(index, totalSlides - 1)
    );

    slider.scrollTo({
      left: slider.clientWidth * nextIndex,
      behavior: "smooth",
    });

    setActiveIndex(nextIndex);
  };

  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const index = Math.round(
      slider.scrollLeft / slider.clientWidth
    );

    setActiveIndex(index);
  };

  if (!products.length) {
    return null;
  }

  return (
    <div className="relative">

      {/* LEFT ARROW */}

      {totalSlides > 1 && (
        <button
          type="button"
          onClick={() => moveToSlide(activeIndex - 1)}
          aria-label="Previous products"
          className="
            absolute
            left-[-13px]
            top-1/2
            z-30
            flex
            h-[34px]
            w-[34px]
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#DCE9DF]
            bg-white
            text-[#087B58]
            shadow-[0_3px_12px_rgba(0,0,0,0.12)]
            transition-all
            duration-300
            hover:scale-110
            hover:bg-[#087B58]
            hover:text-white
          "
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M15 18 9 12l6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}


      {/* PRODUCTS */}

      <div
        ref={sliderRef}
        onScroll={handleScroll}
        className="
          flex
          snap-x
          snap-mandatory
          overflow-x-auto
          scroll-smooth
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {Array.from({ length: totalSlides }).map(
          (_, slideIndex) => {
            const start = slideIndex * cardsPerView;

            const slideProducts = products.slice(
              start,
              start + cardsPerView
            );

            return (
              <div
                key={slideIndex}
                className="
                flex
                w-full
                flex-none
                snap-start
                gap-[12px]
                sm:gap-[16px]
                lg:gap-[20px]
                "
              >
            {slideProducts.map((product, productIndex) => (
  <div
    key={product.id}
    className="min-w-0 flex-1"
  >
    <ProductCard
      product={product}
      index={start + productIndex}
      isSectionVisible={isSectionVisible}
    />
  </div>
))}
              </div>
            );
          }
        )}
      </div>


      {/* RIGHT ARROW */}

      {totalSlides > 1 && (
        <button
          type="button"
          onClick={() => moveToSlide(activeIndex + 1)}
          aria-label="Next products"
          className="
            absolute
            right-[-13px]
            top-1/2
            z-30
            flex
            h-[34px]
            w-[34px]
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#DCE9DF]
            bg-white
            text-[#087B58]
            shadow-[0_3px_12px_rgba(0,0,0,0.12)]
            transition-all
            duration-300
            hover:scale-110
            hover:bg-[#087B58]
            hover:text-white
          "
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="m9 18 6-6-6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}


      {/* DOTS */}

      {totalSlides > 1 && (
        <div className="mt-4 flex justify-center gap-[6px]">
          {Array.from({ length: totalSlides }).map(
            (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => moveToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`
                  h-[7px]
                  w-[7px]
                  rounded-full
                  transition-all
                  duration-300
                  ${
                    activeIndex === index
                      ? "scale-125 bg-[#087B58]"
                      : "bg-[#BCD7C1]"
                  }
                `}
              />
            )
          )}
        </div>
      )}

    </div>
  );
}