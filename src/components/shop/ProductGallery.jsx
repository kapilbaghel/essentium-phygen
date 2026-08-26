"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  images = [],
  video,
  productName,
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedType, setSelectedType] = useState("image");

  const thumbnailContainerRef = useRef(null);
  const thumbnailRefs = useRef([]);

  const currentImage = images[selectedImage];

  const handleImageSelect = (index) => {
    setSelectedImage(index);
    setSelectedType("image");
  };

  const handleVideoSelect = () => {
    setSelectedType("video");
  };

  /* =====================================================
      AUTO SCROLL THUMBNAILS
  ====================================================== */

  useEffect(() => {
    const container = thumbnailContainerRef.current;
    const selectedThumbnail =
      thumbnailRefs.current[selectedImage];

    if (!container || !selectedThumbnail) {
      return;
    }

    const containerRect =
      container.getBoundingClientRect();

    const thumbnailRect =
      selectedThumbnail.getBoundingClientRect();

    if (thumbnailRect.bottom > containerRect.bottom) {
      container.scrollBy({
        top:
          thumbnailRect.bottom -
          containerRect.bottom +
          20,
        behavior: "smooth",
      });
    }

    if (thumbnailRect.top < containerRect.top) {
      container.scrollBy({
        top:
          thumbnailRect.top -
          containerRect.top -
          20,
        behavior: "smooth",
      });
    }
  }, [selectedImage]);


  return (
    <div className="w-full">

      {/* =====================================================
          DESKTOP GALLERY
      ====================================================== */}

      <div
        className="
          hidden
          md:grid
          md:grid-cols-[minmax(0,1fr)_145px]
          lg:grid-cols-[minmax(0,1fr)_155px]
          items-start
          gap-4
          lg:gap-5
        "
      >

        {/* =================================================
            MAIN IMAGE
            IMPORTANT:
            Height is based on actual image ratio
        ================================================== */}

        <div
          className="
            self-start
            w-full
            overflow-hidden
            rounded-[18px]
            border
            border-[#DCE8E0]
            bg-white
          "
        >

          {selectedType === "video" ? (

            <video
              src={video?.src}
              controls
              autoPlay
              playsInline
              className="
                block
                h-auto
                w-full
                object-contain
              "
            />

          ) : (

            currentImage && (

              <Image
                src={currentImage}
                alt={productName}
                width={1200}
                height={1200}
                priority
                quality={95}
                sizes="
                  (max-width: 768px) 100vw,
                  (max-width: 1200px) 60vw,
                  55vw
                "
                className="
                  block
                  h-auto
                  w-full
                  object-contain
                "
              />

            )

          )}


          {/* =================================================
              IMAGE COUNTER
          ================================================== */}

          {images.length > 0 &&
            selectedType === "image" && (

              <div
                className="
                  absolute
                  bottom-3
                  right-3
                  z-10
                  rounded-full
                  bg-white/95
                  px-3
                  py-1.5
                  text-[10px]
                  font-medium
                  text-[#43534B]
                  shadow-md
                "
              >
                {selectedImage + 1} / {images.length}
              </div>

            )}

        </div>


        {/* =================================================
            VERTICAL THUMBNAILS
            Completely separate from main image
        ================================================== */}

        <div
          ref={thumbnailContainerRef}
          className="
            self-start
            max-h-[600px]
            overflow-y-auto
            pr-1
            scroll-smooth

            [scrollbar-width:none]
            [-ms-overflow-style:none]
            [&::-webkit-scrollbar]:hidden
          "
        >

          <div className="flex flex-col gap-3">

            {images.map((image, index) => {

              const isSelected =
                selectedType === "image" &&
                selectedImage === index;

              return (

                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() =>
                    handleImageSelect(index)
                  }
                  ref={(element) => {
                    thumbnailRefs.current[index] =
                      element;
                  }}
                  className={`
                    group
                    relative
                    h-[92px]
                    w-full
                    shrink-0
                    overflow-hidden
                    rounded-[13px]
                    bg-[#F6F9F7]
                    transition-all
                    duration-300

                    ${
                      isSelected
                        ? `
                          border-2
                          border-[#075B3A]
                          shadow-[0_4px_14px_rgba(7,91,58,0.12)]
                        `
                        : `
                          border
                          border-[#E1E9E3]
                          hover:border-[#C9A24D]
                        `
                    }
                  `}
                >

                  <Image
                    src={image}
                    alt={`${productName} image ${index + 1}`}
                    fill
                    sizes="155px"
                    className="
                      object-contain
                      p-2
                      transition-transform
                      duration-300
                      group-hover:scale-[1.04]
                    "
                  />


                  {/* NUMBER */}

                  <span
                    className={`
                      absolute
                      left-2
                      top-2
                      z-10
                      flex
                      h-5
                      min-w-5
                      items-center
                      justify-center
                      rounded-full
                      px-1
                      text-[8px]
                      font-semibold

                      ${
                        isSelected
                          ? "bg-[#075B3A] text-white"
                          : "bg-white/90 text-[#43534B]"
                      }
                    `}
                  >
                    {index + 1}
                  </span>

                </button>

              );
            })}


            {/* =================================================
                VIDEO THUMBNAIL
            ================================================== */}

            {video && (

              <button
                type="button"
                onClick={handleVideoSelect}
                className={`
                  group
                  relative
                  h-[92px]
                  w-full
                  shrink-0
                  overflow-hidden
                  rounded-[13px]
                  bg-[#F6F9F7]
                  transition-all
                  duration-300

                  ${
                    selectedType === "video"
                      ? "border-2 border-[#075B3A]"
                      : "border border-[#E1E9E3]"
                  }
                `}
              >

                <Image
                  src={video.thumbnail}
                  alt={`${productName} video`}
                  fill
                  sizes="155px"
                  className="object-cover"
                />

                <span
                  className="
                    absolute
                    inset-0
                    flex
                    items-center
                    justify-center
                    bg-black/10
                  "
                >

                  <span
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      bg-white
                      text-xs
                      text-[#075B3A]
                      shadow-md
                    "
                  >
                    ▶
                  </span>

                </span>

              </button>

            )}

          </div>

        </div>

      </div>


      {/* =====================================================
          MOBILE
      ====================================================== */}

      <div className="md:hidden">

        {/* MAIN IMAGE */}

        <div
          className="
            relative
            w-full
            overflow-hidden
            rounded-[16px]
            border
            border-[#DCE8E0]
            bg-white
          "
        >

          {selectedType === "video" ? (

            <video
              src={video?.src}
              controls
              autoPlay
              playsInline
              className="
                block
                h-auto
                w-full
                object-contain
              "
            />

          ) : (

            currentImage && (

              <Image
                src={currentImage}
                alt={productName}
                width={1200}
                height={1200}
                priority
                quality={95}
                sizes="100vw"
                className="
                  block
                  h-auto
                  w-full
                  object-contain
                "
              />

            )

          )}

          {images.length > 0 &&
            selectedType === "image" && (

              <div
                className="
                  absolute
                  bottom-3
                  right-3
                  rounded-full
                  bg-white/95
                  px-3
                  py-1.5
                  text-[10px]
                  text-[#43534B]
                  shadow-md
                "
              >
                {selectedImage + 1} / {images.length}
              </div>

            )}

        </div>


        {/* MOBILE THUMBNAILS */}

        <div
          className="
            mt-3
            flex
            gap-2
            overflow-x-auto
            pb-2
            scroll-smooth

            [scrollbar-width:none]
            [-ms-overflow-style:none]
            [&::-webkit-scrollbar]:hidden
          "
        >

          {images.map((image, index) => (

            <button
              key={`${image}-mobile-${index}`}
              type="button"
              onClick={() =>
                handleImageSelect(index)
              }
              className={`
                relative
                h-[70px]
                w-[70px]
                shrink-0
                overflow-hidden
                rounded-[10px]
                bg-white

                ${
                  selectedImage === index &&
                  selectedType === "image"
                    ? "border-2 border-[#075B3A]"
                    : "border border-[#E1E9E3]"
                }
              `}
            >

              <Image
                src={image}
                alt={`${productName} image ${index + 1}`}
                fill
                sizes="70px"
                className="object-contain p-1"
              />

            </button>

          ))}

        </div>

      </div>

    </div>
  );
}