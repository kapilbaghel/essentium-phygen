export default function Loading() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* TOP DECORATIVE GLOW */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          -top-32
          h-80
          w-80
          rounded-full
          bg-[#E5EEE8]
          opacity-70
          blur-3xl
        "
      />

      {/* BOTTOM DECORATIVE GLOW */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-40
          -left-40
          h-96
          w-96
          rounded-full
          bg-[#E5EEE8]
          opacity-50
          blur-3xl
        "
      />

      {/* BLOG CONTENT */}
      <section
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1100px]
          px-5
          py-12
          lg:px-0
        "
      >
        {/* BLOG HEADER SKELETON */}
        <div className="mb-10 animate-pulse">
          <div className="mx-auto h-4 w-24 rounded bg-[#DDEBE1]" />

          <div className="mx-auto mt-4 h-12 w-72 rounded bg-[#DDEBE1]" />

          <div className="mx-auto mt-4 h-4 w-full max-w-2xl rounded bg-[#E5EEE8]" />

          <div className="mx-auto mt-2 h-4 w-3/4 max-w-xl rounded bg-[#E5EEE8]" />
        </div>

        {/* BLOG GRID SKELETON */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {Array.from({ length: 2}).map((_, index) => (
            <div
              key={index}
              className="
                animate-pulse
                overflow-hidden
                rounded-2xl
                border
                border-[#DDEBE1]
                bg-white
              "
            >
              {/* IMAGE */}
              <div className="h-56 w-full bg-[#E5EEE8]" />

              {/* CONTENT */}
              <div className="space-y-4 p-5">
                {/* CATEGORY */}
                <div className="h-3 w-20 rounded bg-[#DDEBE1]" />

                {/* TITLE */}
                <div className="h-5 w-full rounded bg-[#DDEBE1]" />
                <div className="h-5 w-4/5 rounded bg-[#DDEBE1]" />

                {/* DESCRIPTION */}
                <div className="h-4 w-full rounded bg-[#E5EEE8]" />
                <div className="h-4 w-5/6 rounded bg-[#E5EEE8]" />

                {/* DATE / META */}
                <div className="h-3 w-28 rounded bg-[#E5EEE8]" />

                {/* BUTTON / LINK */}
                <div className="h-9 w-28 rounded-lg bg-[#DDEBE1]" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}