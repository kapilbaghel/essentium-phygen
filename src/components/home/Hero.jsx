"use client";

import { useEffect, useState } from "react";

const heroImages = [
  "https://static.wixstatic.com/media/2a37a4_fd2dde3c01564cffbc59ca5ac556298a~mv2.jpg/v1/fit/w_1152,h_600,q_90,enc_avif,quality_auto/2a37a4_fd2dde3c01564cffbc59ca5ac556298a~mv2.jpg",

  "https://static.wixstatic.com/media/2a37a4_3a6ed25849424cbfa412bf9fdeb18c70~mv2.jpg/v1/fit/w_1152,h_600,q_90,enc_avif,quality_auto/2a37a4_3a6ed25849424cbfa412bf9fdeb18c70~mv2.jpg",

  "https://static.wixstatic.com/media/2a37a4_dcdad4e39d1c44fb9c76fc272aeb1e3c~mv2.jpg/v1/fit/w_1152,h_600,q_90,enc_avif,quality_auto/2a37a4_dcdad4e39d1c44fb9c76fc272aeb1e3c~mv2.jpg",

  "https://static.wixstatic.com/media/2a37a4_1378a2fab6344c458bdc225acaa601f9~mv2.jpg/v1/fit/w_1152,h_600,q_90,enc_avif,quality_auto/2a37a4_1378a2fab6344c458bdc225acaa601f9~mv2.jpg",
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  return (
   <section className="relative m-0 mt-[2px] w-full overflow-hidden p-0">
      {/* HERO */}
      <div
  className="
    relative
    m-0
    w-full
    overflow-hidden
    aspect-[1152/600]
    min-h-[280px]
    sm:min-h-[350px]
    md:min-h-[450px]
  "
>
        {/* SLIDES */}
        {heroImages.map((image, index) => {
          const position = index - currentSlide;

          return (
            <div
              key={index}
              className="
                absolute
                inset-0
                h-full
                w-full
                transition-transform
                duration-700
                ease-in-out
              "
              style={{
                transform: `translateX(${position * 100}%)`,
              }}
            >
              <img
                src={image}
                alt={`Essentium Phygen Hero ${index + 1}`}
                className="
                  block
                  h-full
                  w-full
                  object-contain
                  object-center
                "
              />
            </div>
          );
        })}

        {/* LEFT ARROW */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="
            absolute
            left-4
            top-1/2
            z-20
            flex
            h-10
            w-10
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#DCE9DE]
            bg-white/95
            text-lg
            text-[#1F6B3A]
            shadow-md
            backdrop-blur-sm
            transition-all
            duration-300
            hover:scale-110
            hover:bg-white

            sm:left-6
            sm:h-11
            sm:w-11

            lg:left-8
          "
        >
          ←
        </button>

        {/* RIGHT ARROW */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="
            absolute
            right-4
            top-1/2
            z-20
            flex
            h-10
            w-10
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#DCE9DE]
            bg-white/95
            text-lg
            text-[#1F6B3A]
            shadow-md
            backdrop-blur-sm
            transition-all
            duration-300
            hover:scale-110
            hover:bg-white

            sm:right-6
            sm:h-11
            sm:w-11

            lg:right-8
          "
        >
          →
        </button>

        {/* DOTS */}
        <div
          className="
            absolute
            bottom-4
            left-1/2
            z-20
            flex
            -translate-x-1/2
            items-center
            gap-2
            rounded-full
            bg-white/90
            px-3
            py-2
            shadow-md
            backdrop-blur-sm
          "
        >
          {heroImages.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`
                h-2.5
                rounded-full
                transition-all
                duration-300

                ${
                  currentSlide === index
                    ? "w-7 bg-[#1F6B3A]"
                    : "w-2.5 bg-[#B7D1BC]"
                }
              `}
            />
          ))}
        </div>
      </div>
    </section>
  );
}