export default function Loading() {
  return (
    <main className="min-h-screen w-full overflow-hidden">

      {/* =========================
          CATEGORY HERO SKELETON
      ========================== */}
      <section className="relative w-full overflow-hidden bg-[#079FE8]">

        <div className="relative min-h-[300px] w-full lg:min-h-[330px]">

          {/* RIGHT IMAGE SKELETON */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
            <div className="h-full w-full animate-pulse bg-[#62C8F2]" />
          </div>

          {/* LEFT CONTENT */}
          <div className="relative z-10 flex min-h-[300px] items-center lg:min-h-[330px]">

            <div className="w-[70%] px-6 py-8 sm:px-10 lg:px-16 xl:px-20">

              {/* HEADING */}
              <div className="h-12 w-80 animate-pulse rounded bg-[#8ED8F5] sm:h-14 lg:h-16" />

              {/* SUBTITLE */}
              <div className="mt-4 h-5 w-full max-w-xl animate-pulse rounded bg-[#8ED8F5]" />

              {/* FEATURES */}
              <div className="mt-6 space-y-3">

                {/* FEATURE 1 */}
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 shrink-0 animate-pulse rounded-lg bg-white/70" />
                  <div className="h-5 w-56 animate-pulse rounded bg-[#8ED8F5]" />
                </div>

                {/* FEATURE 2 */}
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 shrink-0 animate-pulse rounded-lg bg-white/70" />
                  <div className="h-5 w-48 animate-pulse rounded bg-[#8ED8F5]" />
                </div>

                {/* FEATURE 3 */}
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 shrink-0 animate-pulse rounded-lg bg-white/70" />
                  <div className="h-5 w-52 animate-pulse rounded bg-[#8ED8F5]" />
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>


      {/* =========================
          PRODUCTS SKELETON
      ========================== */}
      <section className="mx-auto w-full max-w-[1400px] px-5 py-10 md:px-8 lg:px-10">

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-xl border border-[#DDEBE1] bg-white"
            >

              {/* IMAGE */}
              <div className="h-64 w-full bg-[#E5EEE8]" />

              {/* DETAILS */}
              <div className="space-y-4 p-5">

                {/* PRODUCT NAME */}
                <div className="h-5 w-3/4 rounded bg-[#DDEBE1]" />

                {/* DESCRIPTION */}
                <div className="h-4 w-full rounded bg-[#E5EEE8]" />
                <div className="h-4 w-2/3 rounded bg-[#E5EEE8]" />

                {/* PRICE */}
                <div className="h-5 w-24 rounded bg-[#DDEBE1]" />

                {/* BUTTON */}
                <div className="h-10 w-full rounded-lg bg-[#E5EEE8]" />

              </div>
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}