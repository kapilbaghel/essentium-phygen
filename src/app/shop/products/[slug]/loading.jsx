export default function Loading() {
  return (
    <main className="min-h-screen text-[#17251D] bg-transparent">
      
      {/* PRODUCT AREA */}
      <section
        className="
          mx-auto
          w-full
          max-w-[1380px]
          px-4
          pt-24
          pb-6
          sm:px-5
          sm:pt-28
          sm:pb-7
          md:px-8
          md:pt-32
          md:pb-10
          lg:px-10
          lg:pt-36
          lg:pb-12
        "
      >

        <div
          className="
            grid
            w-full
            min-w-0
            items-start
            gap-5
            md:gap-6
            lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]
            xl:gap-8
          "
        >

          {/* LEFT IMAGE SKELETON */}
          <div
            className="
              w-full
              min-w-0
              animate-pulse
              rounded-[20px]
              bg-[#063D28]
              p-2.5
              sm:rounded-[22px]
              sm:p-4
              lg:rounded-[24px]
              lg:p-5
            "
          >
            <div
              className="
                aspect-square
                w-full
                rounded-[16px]
                bg-[#E5EEE8]
                sm:rounded-[18px]
              "
            />
          </div>


          {/* RIGHT PRODUCT INFO SKELETON */}
          <div
            className="
              w-full
              min-w-0
              animate-pulse
              rounded-[20px]
              bg-[#063D28]
              p-4
              sm:rounded-[22px]
              sm:p-6
              md:p-7
              lg:rounded-[24px]
              lg:p-8
            "
          >

            {/* BADGE */}
            <div className="h-7 w-24 rounded-md bg-[#37664F]" />

            {/* PRODUCT NAME */}
            <div className="mt-5 h-10 w-3/4 rounded bg-[#37664F]" />
            <div className="mt-2 h-10 w-1/2 rounded bg-[#37664F]" />

            {/* SKU */}
            <div className="mt-4 h-3 w-32 rounded bg-[#37664F]" />

            {/* RATING */}
            <div className="mt-5 flex gap-2">
              <div className="h-5 w-28 rounded bg-[#37664F]" />
              <div className="h-5 w-10 rounded bg-[#37664F]" />
              <div className="h-5 w-24 rounded bg-[#37664F]" />
            </div>

            {/* PRICE */}
            <div className="mt-6 flex gap-3">
              <div className="h-8 w-24 rounded bg-[#37664F]" />
              <div className="h-8 w-28 rounded bg-[#C9E6A5]" />
            </div>

            {/* DESCRIPTION */}
            <div className="mt-6 space-y-3">
              <div className="h-4 w-full rounded bg-[#37664F]" />
              <div className="h-4 w-5/6 rounded bg-[#37664F]" />
              <div className="h-4 w-4/6 rounded bg-[#37664F]" />
            </div>

            {/* QUANTITY */}
            <div className="mt-7">
              <div className="mb-2 h-4 w-20 rounded bg-[#37664F]" />

              <div className="h-11 w-28 rounded-lg bg-[#0A4A32]" />
            </div>

            {/* BUTTONS */}
            <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
              <div className="h-14 rounded-lg bg-[#37664F]" />
              <div className="h-14 rounded-lg bg-[#37664F]" />
              <div className="h-14 rounded-lg bg-[#37664F]" />
            </div>

          </div>

        </div>


        {/* PRODUCT INFORMATION SKELETON */}
        <div className="mt-6 overflow-hidden rounded-[20px] bg-[#063D28] sm:mt-7 sm:rounded-[24px] animate-pulse">

          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b border-[#37664F] px-5 py-5"
            >
              <div className="h-4 w-48 rounded bg-[#37664F]" />
              <div className="h-5 w-5 rounded bg-[#C9E6A5]" />
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}