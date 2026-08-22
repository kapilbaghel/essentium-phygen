"use client";

import { useState, useRef } from "react";
import Image from "next/image";

export default function ProductGallery({

    images = [],
    video,
    productName,
}) {
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedType, setSelectedType] = useState("image");
    const thumbnailContainerRef = useRef(null);
    const currentImage = images[selectedImage];

   const handleImageSelect = (index) => {
    setSelectedImage(index);
    setSelectedType("image");
};
    return (
        <div className="w-full">

            {/* =========================
          MAIN IMAGE
      ========================== */}

            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F4F7F6]">

               {selectedType === "video" ? (
    <video
        src={video?.src}
        controls
        autoPlay
        playsInline
        className="h-full w-full object-contain"
    />
) : (
    currentImage && (
        <Image
            src={currentImage}
            alt={productName}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-6"
        />
    )
)}
            </div>


            {/* =========================
          THUMBNAILS
      ========================== */}

            <div
                ref={thumbnailContainerRef}
                className="
    mt-5
    flex
    gap-3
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
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setSelectedImage(index)}
                        ref={(element) => {
                            if (selectedImage === index && element) {
                                element.scrollIntoView({
                                    behavior: "smooth",
                                    block: "nearest",
                                    inline: "center",
                                });
                            }
                        }}
                        className={`
              relative
              h-20
              w-20
              shrink-0
              overflow-hidden
              rounded-lg
              bg-white
              transition-all
              duration-300

              ${selectedImage === index
                                ? "scale-[1.03] ring-2 ring-[#397568] ring-offset-2"
                                : "border border-[#ddd] opacity-70 hover:opacity-100"
                            }
            `}
                    >
                        <Image
                            src={image}
                            alt={`${productName} image ${index + 1}`}
                            fill
                            sizes="80px"
                            className="object-contain p-1"
                        />
                    </button>
                ))}

                {video && (
  <button
    type="button"
 onClick={() => {
    setSelectedType("video");
}}
    className="
      relative
      h-20
      w-20
      shrink-0
      overflow-hidden
      rounded-lg
      bg-white
      border
      border-[#ddd]
    "
  >
    <Image
      src={video.thumbnail}
      alt={`${productName} video`}
      fill
      sizes="80px"
      className="object-cover"
    />

    {/* PLAY ICON */}
    <span className="absolute inset-0 flex items-center justify-center bg-black/20">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#397568] shadow-md">
        ▶
      </span>
    </span>
  </button>
)}

            </div>

        </div>
    );
}