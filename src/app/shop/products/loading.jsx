export default function Loading() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-[#17251D]">

      {/* PAGE HEADER */}
      <section className="relative overflow-hidden border-b border-[#DDEBE1]">
        <div className="mx-auto max-w-[1400px] px-5 pt-10 pb-8 md:px-8 md:pt-12 lg:px-10 lg:pt-12">

          <div className="mb-5 h-5 w-24 animate-pulse rounded bg-[#E5EEE8]" />

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="w-full">

              {/* Shop */}
              <div className="mb-3 h-4 w-16 animate-pulse rounded bg-[#DDEBE1]" />

              {/* Heading */}
              <div className="h-12 w-64 animate-pulse rounded bg-[#DDEBE1]" />

              {/* Description */}
              <div className="mt-4 h-4 w-full max-w-2xl animate-pulse rounded bg-[#E5EEE8]" />
              <div className="mt-2 h-4 w-3/4 max-w-xl animate-pulse rounded bg-[#E5EEE8]" />

            </div>

            {/* Product Count */}
            <div className="h-10 w-32 animate-pulse rounded-full bg-[#E5EEE8]" />

          </div>
        </div>
      </section>


      {/* PRODUCTS SECTION */}
      <section className="relative z-10 mx-auto max-w-[1400px] px-5 py-10 md:px-8 lg:px-10">

        {/* TOP BAR */}
        <div className="mb-8 border-b border-[#DDEBE1] pb-5">

          <div className="h-6 w-56 animate-pulse rounded bg-[#DDEBE1]" />

          <div className="mt-2 h-4 w-40 animate-pulse rounded bg-[#E5EEE8]" />

        </div>


        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {Array.from({ length: 2}).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-xl border border-[#DDEBE1] bg-white"
            >

              {/* IMAGE */}
              <div className="h-64 w-full bg-[#E5EEE8]" />

              {/* DETAILS */}
              <div className="space-y-4 p-5">

                {/* Product name */}
                <div className="h-5 w-3/4 rounded bg-[#DDEBE1]" />

                {/* Description */}
                <div className="h-4 w-full rounded bg-[#E5EEE8]" />
                <div className="h-4 w-2/3 rounded bg-[#E5EEE8]" />

                {/* Price */}
                <div className="h-5 w-24 rounded bg-[#DDEBE1]" />

                {/* Button */}
                <div className="h-10 w-full rounded-lg bg-[#E5EEE8]" />

              </div>
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}