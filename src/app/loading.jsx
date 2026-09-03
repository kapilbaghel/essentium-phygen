export default function Loading() {
  return (
    <main className="min-h-screen bg-transparent">

      {/* =========================
          HERO
      ========================= */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#F5F8F3]">
        <div className="mx-auto flex min-h-[520px] max-w-[1400px] items-center px-5 py-16 md:px-10 lg:px-16">

          <div className="w-full max-w-xl space-y-5">
            <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />

            <div className="h-12 w-full animate-pulse rounded bg-gray-200" />
            <div className="h-12 w-[85%] animate-pulse rounded bg-gray-200" />

            <div className="space-y-2 pt-2">
              <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-[90%] animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-[70%] animate-pulse rounded bg-gray-200" />
            </div>

            <div className="h-12 w-40 animate-pulse rounded-full bg-[#DDE9E2]" />
          </div>

          {/* Hero Image */}
          <div className="ml-auto hidden h-[420px] w-[45%] animate-pulse rounded-3xl bg-[#E6EEE8] lg:block" />
        </div>
      </section>


      {/* =========================
          WELLNESS CATEGORIES
      ========================= */}
      <section className="px-5 py-14 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1250px]">

          <div className="mx-auto h-9 w-64 animate-pulse rounded bg-gray-200" />

          <div className="mx-auto mt-3 h-4 w-96 max-w-full animate-pulse rounded bg-gray-200" />

          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto aspect-square w-full max-w-[180px] animate-pulse rounded-full bg-[#EAF1EC]" />

                <div className="mx-auto mt-4 h-5 w-28 animate-pulse rounded bg-gray-200" />
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================
          BEST SELLER
      ========================= */}
      <section className="bg-[#F8FAF7] px-5 py-14 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1250px]">

          <div className="flex items-center justify-between">
            <div>
              <div className="h-9 w-56 animate-pulse rounded bg-gray-200" />
              <div className="mt-3 h-4 w-72 animate-pulse rounded bg-gray-200" />
            </div>

            <div className="hidden h-10 w-28 animate-pulse rounded-full bg-[#DDE9E2] sm:block" />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="aspect-square w-full animate-pulse bg-[#EEF4F2]" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-[80%] animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-[55%] animate-pulse rounded bg-gray-200" />
                  <div className="h-5 w-24 animate-pulse rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================
          TECHNOLOGY STRIP
      ========================= */}
      <section className="px-5 py-12 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1250px]">

          <div className="rounded-3xl bg-[#064C38] px-6 py-10 md:px-12">
            <div className="grid gap-8 md:grid-cols-3">

              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="text-center">
                  <div className="mx-auto h-14 w-14 animate-pulse rounded-full bg-[#285C4D]" />

                  <div className="mx-auto mt-4 h-5 w-32 animate-pulse rounded bg-[#285C4D]" />

                  <div className="mx-auto mt-3 h-4 w-44 animate-pulse rounded bg-[#285C4D]" />
                </div>
              ))}

            </div>
          </div>

        </div>
      </section>


      {/* =========================
          INNOVATIVE DOSAGE FORMS
      ========================= */}
      <section className="px-5 py-14 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1250px]">

          <div className="grid overflow-hidden rounded-3xl bg-[#FCFCF7] shadow-sm lg:grid-cols-2">

            {/* Image */}
            <div className="min-h-[360px] animate-pulse bg-[#E8EFEA] lg:min-h-[480px]" />

            {/* Content */}
            <div className="flex flex-col justify-center p-8 md:p-12">

              <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />

              <div className="mt-5 space-y-3">
                <div className="h-9 w-full animate-pulse rounded bg-gray-200" />
                <div className="h-9 w-[85%] animate-pulse rounded bg-gray-200" />
              </div>

              <div className="mt-6 space-y-3">
                <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                <div className="h-4 w-[95%] animate-pulse rounded bg-gray-200" />
                <div className="h-4 w-[80%] animate-pulse rounded bg-gray-200" />
              </div>

              <div className="mt-7 h-11 w-36 animate-pulse rounded-full bg-[#DDE9E2]" />

            </div>
          </div>

        </div>
      </section>


      {/* =========================
          DISCOVER OUR CRAFT
      ========================= */}
      <section className="bg-[#F7FAF6] px-5 py-14 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1250px]">

          <div className="mx-auto h-9 w-64 animate-pulse rounded bg-gray-200" />

          <div className="mx-auto mt-3 h-4 w-96 max-w-full animate-pulse rounded bg-gray-200" />

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="aspect-[4/3] animate-pulse bg-[#E8EFEA]" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200" />
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* =========================
          CUSTOMER TESTIMONIALS
      ========================= */}
      <section className="px-5 py-14 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1100px]">

          <div className="mx-auto h-9 w-72 animate-pulse rounded bg-gray-200" />

          <div className="mx-auto mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-gray-200" />

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                {/* Stars */}
                <div className="h-5 w-28 animate-pulse rounded bg-[#EEF4F2]" />

                {/* Review */}
                <div className="mt-5 space-y-3">
                  <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-[90%] animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-[75%] animate-pulse rounded bg-gray-200" />
                </div>

                {/* Customer */}
                <div className="mt-6 h-5 w-32 animate-pulse rounded bg-gray-200" />
              </div>
            ))}

          </div>

        </div>
      </section>


      {/* =========================
          VIDEO SECTION
      ========================= */}
      <section className="px-5 py-14 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1250px]">

          <div className="mx-auto h-9 w-56 animate-pulse rounded bg-gray-200" />

          <div className="mx-auto mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-gray-200" />

          <div className="mt-10 aspect-video w-full animate-pulse rounded-3xl bg-[#E8EFEA]" />

        </div>
      </section>

    </main>
  );
}