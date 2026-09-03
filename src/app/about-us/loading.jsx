export default function Loading() {
  return (
    <main className="overflow-hidden text-[#173A2A]">

      {/* =========================
          HERO / INTRO
      ========================= */}
      <section className="relative px-5 pb-16 pt-14 md:px-8 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="mx-auto max-w-[1250px]">

          {/* Heading */}
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto h-4 w-28 animate-pulse rounded bg-gray-200" />

            <div className="mx-auto mt-5 h-16 w-[500px] max-w-full animate-pulse rounded bg-gray-200" />

            <div className="mx-auto mt-4 h-5 w-72 animate-pulse rounded bg-gray-200" />

            <div className="mx-auto mt-5 h-5 w-36 animate-pulse rounded bg-[#EEF4F2]" />
          </div>

          {/* Feature Cards */}
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[16px] border border-[#4D806B] bg-[#003F2D] p-3"
              >
                {/* Circular Image */}
                <div className="mx-auto aspect-square w-full max-w-[190px] animate-pulse rounded-full bg-[#285C4D]" />

                {/* Icon */}
                <div className="relative z-10 mx-auto -mt-7 h-14 w-14 animate-pulse rounded-full bg-[#F8F7ED]" />

                {/* Content */}
                <div className="px-2 pb-3 pt-2 text-center">
                  <div className="mx-auto h-4 w-24 animate-pulse rounded bg-[#285C4D]" />

                  <div className="mx-auto my-3 h-px w-24 animate-pulse bg-[#C9A24D]/40" />

                  <div className="mx-auto h-8 w-36 animate-pulse rounded bg-[#285C4D]" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================
          BOTANICAL SCIENCE
      ========================= */}
      <section className="relative px-5 py-14 md:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1250px]">

          <div className="relative overflow-hidden rounded-[24px] border border-[#D8B45A] bg-[#FCFCF7] px-6 py-10 shadow-sm md:px-12 lg:px-16 lg:py-14">

            {/* Heading */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto h-9 w-80 max-w-full animate-pulse rounded bg-gray-200" />

              <div className="mx-auto mt-2 h-7 w-72 max-w-full animate-pulse rounded bg-gray-200" />

              <div className="mx-auto mt-5 h-px w-48 animate-pulse bg-gray-200" />

              <div className="mx-auto mt-5 h-5 w-80 max-w-full animate-pulse rounded bg-gray-200" />
            </div>

            {/* Content */}
            <div className="mx-auto mt-10 max-w-[1080px] space-y-7">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-start gap-4">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-[#064C38]" />

                  <div className="w-full space-y-2">
                    <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-[95%] animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-[85%] animate-pulse rounded bg-gray-200" />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* =========================
          OUR FOUNDERS
      ========================= */}
      <section className="relative px-5 py-10 md:px-8 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-[1150px]">

          <div className="relative overflow-hidden rounded-[28px] border border-[#C9A24D] bg-[#003F2D] px-6 py-10 shadow-sm md:px-12 md:py-12 lg:px-16 lg:py-14">

            {/* Heading */}
            <div className="text-center">
              <div className="mx-auto h-9 w-52 animate-pulse rounded bg-[#285C4D]" />

              <div className="mx-auto mt-4 h-px w-28 animate-pulse bg-[#C9A24D]/50" />
            </div>

            {/* Message */}
            <div className="mx-auto mt-8 max-w-[950px]">
              <div className="space-y-3 pl-10 md:pl-14">
                <div className="h-4 w-full animate-pulse rounded bg-[#285C4D]" />
                <div className="h-4 w-full animate-pulse rounded bg-[#285C4D]" />
                <div className="h-4 w-[96%] animate-pulse rounded bg-[#285C4D]" />
                <div className="h-4 w-[90%] animate-pulse rounded bg-[#285C4D]" />
                <div className="h-4 w-[75%] animate-pulse rounded bg-[#285C4D]" />
              </div>

              {/* Signature */}
              <div className="mt-7 flex justify-end">
                <div className="space-y-2">
                  <div className="h-5 w-28 animate-pulse rounded bg-[#285C4D]" />
                  <div className="ml-auto h-px w-24 animate-pulse bg-[#C9A24D]/50" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* =========================
          BRAND PROMISE
      ========================= */}
      <section className="px-5 py-14 md:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-[1250px] overflow-hidden rounded-[28px] border border-[#E3ECE2] bg-[#FCFCF7] shadow-sm lg:grid-cols-[1.05fr_0.95fr]">

          {/* Text Skeleton */}
          <div className="flex min-h-[500px] flex-col justify-center bg-[#064C38] p-7 md:p-10 lg:p-12 xl:p-14">

            <div className="h-4 w-40 animate-pulse rounded bg-[#285C4D]" />

            <div className="mt-5 h-12 w-80 max-w-full animate-pulse rounded bg-[#285C4D]" />

            <div className="mt-6 space-y-3">
              <div className="h-4 w-full animate-pulse rounded bg-[#285C4D]" />
              <div className="h-4 w-[95%] animate-pulse rounded bg-[#285C4D]" />
              <div className="h-4 w-[88%] animate-pulse rounded bg-[#285C4D]" />
              <div className="h-4 w-[92%] animate-pulse rounded bg-[#285C4D]" />
            </div>

            <div className="mt-4 space-y-3">
              <div className="h-4 w-full animate-pulse rounded bg-[#285C4D]" />
              <div className="h-4 w-[90%] animate-pulse rounded bg-[#285C4D]" />
              <div className="h-4 w-[75%] animate-pulse rounded bg-[#285C4D]" />
            </div>

          </div>

          {/* Image Skeleton */}
          <div className="min-h-[360px] animate-pulse bg-gray-200 lg:min-h-[500px]" />

        </div>
      </section>


      {/* =========================
          TECHNOLOGY SECTION
      ========================= */}
      <section className="px-5 py-14 md:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-[1250px] overflow-hidden rounded-[32px] bg-white shadow-sm lg:grid-cols-2">

          {/* Image */}
          <div className="min-h-[340px] animate-pulse bg-gray-200 lg:min-h-[470px]" />

          {/* Content */}
          <div className="flex flex-col justify-center bg-[#064C38] p-8 md:p-12 lg:p-14">

            <div className="h-4 w-28 animate-pulse rounded bg-[#285C4D]" />

            <div className="mt-5 space-y-3">
              <div className="h-9 w-full animate-pulse rounded bg-[#285C4D]" />
              <div className="h-9 w-[85%] animate-pulse rounded bg-[#285C4D]" />
              <div className="h-9 w-[70%] animate-pulse rounded bg-[#285C4D]" />
            </div>

            {/* Technology List */}
            <div className="mt-8 space-y-0">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-14 items-center gap-4"
                >
                  <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-[#285C4D]" />

                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-full animate-pulse rounded bg-[#285C4D]" />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* =========================
          FINAL BRAND STATEMENT
      ========================= */}
      <section className="relative px-5 py-14 text-center md:px-8">
        <div className="mx-auto max-w-3xl">

          <div className="mx-auto mt-4 h-8 w-[500px] max-w-full animate-pulse rounded bg-gray-200" />

          <div className="mx-auto mt-4 space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
            <div className="mx-auto h-4 w-[80%] animate-pulse rounded bg-gray-200" />
          </div>

        </div>
      </section>

    </main>
  );
}