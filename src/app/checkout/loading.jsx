export default function Loading() {
  return (
    <main className="min-h-screen bg-[#fafafa]">

      {/* =========================
          HEADER SKELETON
      ========================== */}
      <section className="border-b border-[#e5e5e5] bg-white px-5 py-10">
        <div className="mx-auto max-w-[1200px] animate-pulse">

          <div className="h-10 w-48 rounded bg-[#E5EEE8]" />

          <div className="mt-3 h-4 w-80 rounded bg-[#EEF4F2]" />

        </div>
      </section>


      {/* =========================
          CHECKOUT SKELETON
      ========================== */}
      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1fr_380px]">

          {/* =========================
              CUSTOMER DETAILS
          ========================== */}
          <div className="animate-pulse rounded-xl bg-white p-6 shadow-sm sm:p-8">

            {/* Contact Information */}
            <div className="h-8 w-64 rounded bg-[#E5EEE8]" />

            {/* Email */}
            <div className="mt-7">
              <div className="mb-2 h-4 w-28 rounded bg-[#EEF4F2]" />
              <div className="h-12 w-full rounded bg-[#E5EEE8]" />
            </div>


            {/* Delivery Address */}
            <div className="mt-10 h-8 w-56 rounded bg-[#E5EEE8]" />


            {/* First / Last Name */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              <div>
                <div className="mb-2 h-4 w-24 rounded bg-[#EEF4F2]" />
                <div className="h-12 w-full rounded bg-[#E5EEE8]" />
              </div>

              <div>
                <div className="mb-2 h-4 w-24 rounded bg-[#EEF4F2]" />
                <div className="h-12 w-full rounded bg-[#E5EEE8]" />
              </div>

            </div>


            {/* Phone */}
            <div className="mt-5">
              <div className="mb-2 h-4 w-32 rounded bg-[#EEF4F2]" />
              <div className="h-12 w-full rounded bg-[#E5EEE8]" />
            </div>


            {/* Address */}
            <div className="mt-5">
              <div className="mb-2 h-4 w-20 rounded bg-[#EEF4F2]" />
              <div className="h-28 w-full rounded bg-[#E5EEE8]" />
            </div>


            {/* City / State */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">

              <div>
                <div className="mb-2 h-4 w-16 rounded bg-[#EEF4F2]" />
                <div className="h-12 w-full rounded bg-[#E5EEE8]" />
              </div>

              <div>
                <div className="mb-2 h-4 w-16 rounded bg-[#EEF4F2]" />
                <div className="h-12 w-full rounded bg-[#E5EEE8]" />
              </div>

            </div>


            {/* Pincode */}
            <div className="mt-5">
              <div className="mb-2 h-4 w-20 rounded bg-[#EEF4F2]" />
              <div className="h-12 w-full rounded bg-[#E5EEE8]" />
            </div>


            {/* Place Order */}
            <div className="mt-8 h-14 w-full rounded-full bg-[#DDEBE1]" />

          </div>


          {/* =========================
              ORDER SUMMARY
          ========================== */}
          <aside className="h-fit animate-pulse rounded-xl bg-white p-6 shadow-sm sm:p-7">

            {/* Title */}
            <div className="h-8 w-44 rounded bg-[#E5EEE8]" />


            {/* Products */}
            <div className="mt-7 space-y-5">

              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="flex gap-4"
                >

                  {/* IMAGE */}
                  <div className="h-[75px] w-[75px] shrink-0 rounded bg-[#EEF4F2]" />

                  {/* PRODUCT DETAILS */}
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="h-4 w-3/4 rounded bg-[#E5EEE8]" />
                    <div className="h-3 w-20 rounded bg-[#EEF4F2]" />
                  </div>

                  {/* PRICE */}
                  <div className="h-4 w-16 shrink-0 rounded bg-[#E5EEE8]" />

                </div>
              ))}

            </div>


            {/* TOTAL */}
            <div className="mt-7 border-t border-[#ddd] pt-5">

              <div className="flex justify-between">
                <div className="h-4 w-12 rounded bg-[#EEF4F2]" />
                <div className="h-4 w-8 rounded bg-[#EEF4F2]" />
              </div>

              <div className="mt-4 flex justify-between">
                <div className="h-4 w-20 rounded bg-[#EEF4F2]" />
                <div className="h-4 w-12 rounded bg-[#EEF4F2]" />
              </div>

              <div className="mt-5 flex justify-between border-t border-[#ddd] pt-5">
                <div className="h-6 w-16 rounded bg-[#E5EEE8]" />
                <div className="h-6 w-24 rounded bg-[#E5EEE8]" />
              </div>

            </div>

          </aside>

        </div>
      </section>

    </main>
  );
}