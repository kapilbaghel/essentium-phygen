export default function Loading() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-5 py-12">
      <div className="mx-auto max-w-[850px]">

        {/* SUCCESS CARD */}
        <div className="rounded-xl bg-white px-6 py-12 text-center shadow-sm sm:px-10">
          {/* Icon */}
          <div className="mx-auto h-[72px] w-[72px] animate-pulse rounded-full bg-[#EEF4F2]" />

          {/* Title */}
          <div className="mx-auto mt-6 h-10 w-48 animate-pulse rounded bg-gray-200" />

          {/* Description */}
          <div className="mx-auto mt-4 h-5 w-72 animate-pulse rounded bg-gray-200" />

          {/* Order ID */}
          <div className="mx-auto mt-6 h-16 w-44 animate-pulse rounded-lg bg-[#EEF4F2]" />
        </div>

        {/* DETAILS */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">

          {/* DELIVERY DETAILS */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="h-7 w-48 animate-pulse rounded bg-gray-200" />

            <div className="mt-6 space-y-4">
              {Array.from({ length: 7 }).map((_, index) => (
                <div
                  key={index}
                  className="h-4 w-full animate-pulse rounded bg-gray-200"
                />
              ))}
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <div className="rounded-xl bg-white p-6 shadow-sm">

            {/* Heading */}
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 animate-pulse rounded-full bg-[#EEF4F2]" />
              <div className="h-7 w-48 animate-pulse rounded bg-gray-200" />
            </div>

            {/* Products */}
            <div className="mt-6 space-y-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="flex gap-3 border-b border-[#eee] pb-4"
                >
                  {/* Product Image */}
                  <div className="h-16 w-16 shrink-0 animate-pulse rounded bg-[#EEF4F2]" />

                  {/* Product Info */}
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                    <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
                  </div>

                  {/* Price */}
                  <div className="h-4 w-16 animate-pulse rounded bg-gray-200" />
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="mt-5 flex justify-between border-t border-[#ddd] pt-5">
              <div className="h-6 w-20 animate-pulse rounded bg-gray-200" />
              <div className="h-6 w-24 animate-pulse rounded bg-gray-200" />
            </div>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <div className="h-12 w-full animate-pulse rounded-full bg-gray-200 sm:w-44" />
          <div className="h-12 w-full animate-pulse rounded-full bg-gray-200 sm:w-40" />
        </div>

      </div>
    </main>
  );
}