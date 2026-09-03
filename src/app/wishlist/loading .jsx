export default function Loading() {
  return (
    <main className="min-h-screen bg-transparent px-5 py-20 md:px-8 md:py-24 lg:px-14">
      <div className="mx-auto max-w-[1200px]">

        {/* =========================
            HEADING SKELETON
        ========================== */}
        <div className="mb-10 text-center animate-pulse">

          {/* MY FAVORITES */}
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#C9A24D]" />

            <span className="h-3 w-24 rounded bg-[#DDEBE1]" />

            <span className="h-px w-8 bg-[#C9A24D]" />
          </div>

          {/* TITLE */}
          <div className="mx-auto h-10 w-56 rounded bg-[#DDEBE1] md:h-11" />

          {/* DESCRIPTION */}
          <div className="mx-auto mt-4 h-4 w-80 max-w-full rounded bg-[#E5EEE8]" />

        </div>


        {/* =========================
            WISHLIST GRID
        ========================== */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {Array.from({ length: 8 }).map((_, index) => (
            <article
              key={index}
              className="
                animate-pulse
                overflow-hidden
                rounded-[18px]
                border
                border-[#DCE9DF]
                bg-white
                shadow-[0_5px_20px_rgba(7,91,58,0.05)]
              "
            >

              {/* IMAGE */}
              <div className="relative aspect-square overflow-hidden bg-[#F5F8F6]">

                {/* HEART */}
                <div className="absolute right-3 top-3 h-9 w-9 rounded-full bg-[#E5EEE8]" />

                {/* IMAGE PLACEHOLDER */}
                <div className="h-full w-full bg-[#E5EEE8]" />

              </div>


              {/* PRODUCT INFORMATION */}
              <div className="p-4">

                {/* PRODUCT NAME */}
                <div className="h-5 w-3/4 rounded bg-[#DDEBE1]" />

                {/* PRICE */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-4 w-20 rounded bg-[#DDEBE1]" />
                  <div className="h-3 w-16 rounded bg-[#E5EEE8]" />
                  <div className="h-5 w-14 rounded-md bg-[#E8F4EC]" />
                </div>

                {/* VIEW PRODUCT */}
                <div className="mt-4 h-10 w-full rounded-full bg-[#E5EEE8]" />

              </div>

            </article>
          ))}

        </div>


        {/* =========================
            PAGINATION SKELETON
        ========================== */}
        <div className="mt-10 flex items-center justify-center gap-3 animate-pulse">

          <div className="h-10 w-28 rounded-full bg-[#E5EEE8]" />

          <div className="h-10 w-16 rounded-full bg-[#DDEBE1]" />

          <div className="h-10 w-24 rounded-full bg-[#E5EEE8]" />

        </div>

      </div>
    </main>
  );
}