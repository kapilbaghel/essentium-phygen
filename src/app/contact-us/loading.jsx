export default function Loading() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F3F8EF]">

      {/* =========================
          HERO SKELETON
      ========================== */}
      <section className="relative overflow-hidden">
        <div
          className="
            relative
            z-10
            mx-auto
            grid
            min-h-[520px]
            max-w-[1400px]
            items-center
            gap-8
            px-6
            py-12
            sm:py-16
            md:px-10
            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-4
            lg:px-14
            lg:py-14
            xl:px-16
          "
        >

          {/* LEFT HERO */}
          <div className="animate-pulse max-w-[560px]">

            {/* LABEL */}
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-10 rounded bg-[#DDEBE1]" />
              <div className="h-3 w-24 rounded bg-[#DDEBE1]" />
            </div>

            {/* HEADING */}
            <div className="mt-6 h-16 w-80 rounded bg-[#DDEBE1] sm:h-20 md:h-20 lg:h-24" />
            <div className="mt-2 h-16 w-64 rounded bg-[#E5EEE8] sm:h-20 md:h-20 lg:h-24" />

            {/* GOLD ACCENT */}
            <div className="mt-7 flex items-center gap-2">
              <div className="h-[2px] w-10 rounded bg-[#C9A24D]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#C9A24D]" />
            </div>

            {/* DESCRIPTION */}
            <div className="mt-7 space-y-2">
              <div className="h-4 w-full max-w-[500px] rounded bg-[#E5EEE8]" />
              <div className="h-4 w-5/6 max-w-[450px] rounded bg-[#E5EEE8]" />
            </div>

            {/* CTA */}
            <div className="mt-8 h-14 w-40 rounded-full bg-[#DDEBE1]" />

          </div>


          {/* RIGHT IMAGE */}
          <div className="flex min-h-[350px] animate-pulse items-center justify-center sm:min-h-[400px] lg:min-h-[500px]">
            <div className="h-[330px] w-full max-w-[700px] rounded-3xl bg-[#E5EEE8] sm:h-[380px] lg:h-[450px]" />
          </div>

        </div>
      </section>


      {/* =========================
          QUICK CONTACT CARDS
      ========================== */}
      <section className="relative z-20 -mt-7 px-5 md:px-8 lg:px-14">

        <div className="mx-auto grid max-w-[1250px] gap-5 md:grid-cols-3">

          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="
                animate-pulse
                rounded-[26px]
                border
                border-[#E3ECE4]
                bg-white
                p-6
                shadow-[0_12px_35px_rgba(18,65,43,0.06)]
              "
            >
              <div className="flex items-start gap-4">

                {/* ICON */}
                <div className="h-12 w-12 shrink-0 rounded-2xl bg-[#EAF5E6]" />

                {/* CONTENT */}
                <div className="flex-1">
                  <div className="h-3 w-20 rounded bg-[#DDEBE1]" />
                  <div className="mt-2 h-5 w-24 rounded bg-[#E5EEE8]" />
                  <div className="mt-3 h-4 w-full rounded bg-[#E5EEE8]" />
                  <div className="mt-2 h-4 w-4/5 rounded bg-[#E5EEE8]" />
                </div>

              </div>
            </div>
          ))}

        </div>

      </section>


      {/* =========================
          CONTACT FORM + MAP
      ========================== */}
      <section className="px-5 py-16 md:px-8 lg:px-14 lg:py-20">

        <div
          className="
            mx-auto
            max-w-[1250px]
            overflow-hidden
            rounded-[32px]
            border
            border-[#E4ECE5]
            bg-white
            shadow-[0_20px_55px_rgba(18,65,43,0.07)]
          "
        >

          <div className="grid lg:grid-cols-[0.9fr_1.4fr]">

            {/* LEFT INFORMATION */}
            <div className="animate-pulse bg-[#F1F7EE] p-8 md:p-10 lg:p-12">

              <div className="h-3 w-24 rounded bg-[#DDEBE1]" />

              <div className="mt-4 h-10 w-72 max-w-full rounded bg-[#DDEBE1]" />

              <div className="mt-5 h-[2px] w-10 bg-[#C9A24D]" />


              {/* ADDRESS */}
              <div className="mt-8 flex gap-3">

                <div className="h-9 w-9 shrink-0 rounded-xl bg-white" />

                <div className="flex-1">
                  <div className="h-5 w-20 rounded bg-[#DDEBE1]" />
                  <div className="mt-2 h-4 w-full rounded bg-[#E5EEE8]" />
                  <div className="mt-2 h-4 w-5/6 rounded bg-[#E5EEE8]" />
                  <div className="mt-2 h-4 w-3/4 rounded bg-[#E5EEE8]" />
                </div>

              </div>


              {/* MAP */}
              <div className="mt-6 h-[245px] w-full rounded-2xl bg-[#E5EEE8]" />


              {/* EMAIL */}
              <div className="mt-7 flex gap-3">
                <div className="h-9 w-9 shrink-0 rounded-xl bg-white" />

                <div>
                  <div className="h-5 w-16 rounded bg-[#DDEBE1]" />
                  <div className="mt-2 h-4 w-48 rounded bg-[#E5EEE8]" />
                </div>
              </div>


              {/* TELEPHONE */}
              <div className="mt-6 flex gap-3">
                <div className="h-9 w-9 shrink-0 rounded-xl bg-white" />

                <div>
                  <div className="h-5 w-24 rounded bg-[#DDEBE1]" />
                  <div className="mt-2 h-4 w-40 rounded bg-[#E5EEE8]" />
                </div>
              </div>


              {/* WHATSAPP */}
              <div className="mt-6 flex gap-3">
                <div className="h-9 w-9 shrink-0 rounded-xl bg-white" />

                <div>
                  <div className="h-5 w-24 rounded bg-[#DDEBE1]" />
                  <div className="mt-2 h-4 w-40 rounded bg-[#E5EEE8]" />
                </div>
              </div>

            </div>


            {/* RIGHT FORM */}
            <div className="animate-pulse bg-white p-8 md:p-10 lg:p-12">

              <div className="h-3 w-32 rounded bg-[#DDEBE1]" />

              <div className="mt-4 h-10 w-72 max-w-full rounded bg-[#DDEBE1]" />

              <div className="mt-5 h-[2px] w-10 bg-[#C9A24D]" />


              {/* FORM */}
              <div className="mt-9 space-y-6">

                {/* FIRST / LAST */}
                <div className="grid gap-5 md:grid-cols-2">

                  <div>
                    <div className="mb-2 h-4 w-24 rounded bg-[#E5EEE8]" />
                    <div className="h-12 w-full rounded-xl bg-[#F3F8EF]" />
                  </div>

                  <div>
                    <div className="mb-2 h-4 w-24 rounded bg-[#E5EEE8]" />
                    <div className="h-12 w-full rounded-xl bg-[#F3F8EF]" />
                  </div>

                </div>


                {/* EMAIL */}
                <div>
                  <div className="mb-2 h-4 w-16 rounded bg-[#E5EEE8]" />
                  <div className="h-12 w-full rounded-xl bg-[#F3F8EF]" />
                </div>


                {/* PHONE */}
                <div>
                  <div className="mb-2 h-4 w-28 rounded bg-[#E5EEE8]" />
                  <div className="h-12 w-full rounded-xl bg-[#F3F8EF]" />
                </div>


                {/* MESSAGE */}
                <div>
                  <div className="mb-2 h-4 w-20 rounded bg-[#E5EEE8]" />
                  <div className="h-36 w-full rounded-xl bg-[#F3F8EF]" />
                </div>


                {/* BUTTON */}
                <div className="h-14 w-44 rounded-full bg-[#DDEBE1]" />

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          RETAIL AVAILABILITY
      ========================== */}
      <section className="px-5 py-16 md:px-8 lg:px-14 lg:py-20">

        <div className="relative z-10 mx-auto max-w-[1250px]">

          {/* HEADING */}
          <div className="mx-auto max-w-2xl text-center animate-pulse">

            <div className="mx-auto flex items-center justify-center gap-3">
              <div className="h-[2px] w-10 bg-[#C9A24D]" />
              <div className="h-3 w-32 rounded bg-[#DDEBE1]" />
              <div className="h-[2px] w-10 bg-[#C9A24D]" />
            </div>

            <div className="mx-auto mt-4 h-10 w-64 rounded bg-[#DDEBE1]" />

            <div className="mx-auto mt-4 h-4 w-full max-w-xl rounded bg-[#E5EEE8]" />
            <div className="mx-auto mt-2 h-4 w-4/5 max-w-md rounded bg-[#E5EEE8]" />

          </div>


          {/* PLATFORM CARDS */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">

            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="
                  animate-pulse
                  flex
                  min-h-[150px]
                  items-center
                  justify-center
                  rounded-[26px]
                  border
                  border-[#DCE8DD]
                  bg-white
                  px-8
                  py-7
                "
              >
                <div className="h-20 w-40 rounded-xl bg-[#E5EEE8]" />
              </div>
            ))}

          </div>


          {/* BOTTOM NOTE */}
          <div className="mt-8 flex items-center justify-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-[#C9A24D]" />
            <div className="h-4 w-64 max-w-full rounded bg-[#E5EEE8]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#C9A24D]" />
          </div>

        </div>

      </section>

    </main>
  );
}