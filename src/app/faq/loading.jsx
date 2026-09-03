export default function Loading() {
  return (
    <main className="min-h-screen bg-[var(--essentium-background)]">

      {/* =========================
          FAQ HERO SKELETON
      ========================== */}
      <section className="relative overflow-hidden px-5 pb-14 pt-16 sm:px-6 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">

        {/* LEFT GLOW */}
        <div
          className="
            pointer-events-none
            absolute
            -left-32
            top-10
            h-72
            w-72
            rounded-full
            bg-[#E5EEE8]
            opacity-50
            blur-3xl
          "
        />

        {/* RIGHT GLOW */}
        <div
          className="
            pointer-events-none
            absolute
            -right-32
            top-20
            h-80
            w-80
            rounded-full
            bg-[#E5EEE8]
            opacity-40
            blur-3xl
          "
        />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto max-w-4xl text-center animate-pulse">

          {/* TOP ACCENT */}
          <div className="mx-auto mb-6 h-[2px] w-12 rounded-full bg-[#DDEBE1]" />

          {/* FAQ TITLE */}
          <div className="mx-auto h-16 w-40 rounded bg-[#DDEBE1] sm:h-20 sm:w-48 lg:h-24 lg:w-56" />

          {/* SUBTITLE */}
          <div className="mx-auto mt-5 h-5 w-full max-w-xl rounded bg-[#E5EEE8]" />
          <div className="mx-auto mt-2 h-5 w-3/4 max-w-md rounded bg-[#E5EEE8]" />

          {/* DECORATIVE LINE */}
          <div className="mx-auto mt-7 h-px w-24 bg-[#DDEBE1]" />

        </div>

      </section>


      {/* =========================
          FAQ LIST SKELETON
      ========================== */}
      <section className="relative px-5 pb-20 sm:px-6 lg:pb-28">

        <div className="mx-auto max-w-4xl">

          {/* SECTION HEADING */}
          <div className="mb-8 text-center animate-pulse sm:mb-10">

            <div className="mx-auto h-4 w-48 rounded bg-[#DDEBE1]" />

            <div className="mx-auto mt-4 h-8 w-80 max-w-full rounded bg-[#E5EEE8]" />

          </div>


          {/* FAQ ITEMS */}
          <div className="space-y-3 animate-pulse">

            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="
                  flex
                  min-h-[64px]
                  items-center
                  justify-between
                  rounded-lg
                  border
                  border-[#DDEBE1]
                  bg-white
                  px-5
                  py-4
                "
              >

                {/* QUESTION */}
                <div className="h-4 w-3/4 rounded bg-[#E5EEE8]" />

                {/* PLUS ICON */}
                <div className="h-5 w-5 shrink-0 rounded bg-[#DDEBE1]" />

              </div>
            ))}

          </div>

        </div>

      </section>

    </main>
  );
}