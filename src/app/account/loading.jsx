export default function Loading() {
  return (
    <main className="min-h-screen bg-transparent px-5 py-20 md:px-8 md:py-24 lg:px-14">
      <div className="mx-auto max-w-[1100px]">

        {/* =========================
            PAGE HEADING
        ========================= */}
        <div className="mb-10 text-center">

          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 animate-pulse bg-[#C9A24D]" />

            <div className="h-3 w-24 animate-pulse rounded bg-gray-200" />

            <span className="h-px w-8 animate-pulse bg-[#C9A24D]" />
          </div>

          <div className="mx-auto h-10 w-64 animate-pulse rounded bg-gray-200" />

          <div className="mx-auto mt-3 h-5 w-[520px] max-w-full animate-pulse rounded bg-gray-200" />
        </div>


        {/* =========================
            PROFILE CARD
        ========================= */}
        <div className="mx-auto max-w-[850px] overflow-hidden rounded-[24px] border border-[#DCE9DF] bg-white/85 shadow-[0_12px_40px_rgba(7,91,58,0.07)]">

          {/* =========================
              PROFILE HEADER
          ========================= */}
          <div className="flex flex-col items-center gap-5 border-b border-[#E5ECE7] px-6 py-8 sm:flex-row sm:px-9">

            {/* PROFILE ICON */}
            <div className="h-20 w-20 shrink-0 animate-pulse rounded-full border border-[#C9A24D]/50 bg-[#EDF6F0]" />

            {/* PROFILE TITLE */}
            <div className="w-full text-center sm:text-left">

              <div className="h-3 w-36 animate-pulse rounded bg-gray-200" />

              <div className="mt-2 h-6 w-40 animate-pulse rounded bg-gray-200" />

              <div className="mt-2 h-4 w-56 animate-pulse rounded bg-gray-200" />

            </div>

          </div>


          {/* =========================
              PROFILE FORM
          ========================= */}
          <div className="px-6 py-8 sm:px-9">

            <div className="grid gap-5 md:grid-cols-2">

              {/* FIRST NAME */}
              <div>
                <div className="mb-2 h-3 w-20 animate-pulse rounded bg-gray-200" />

                <div className="h-12 w-full animate-pulse rounded-xl border border-[#DCE9DF] bg-[#F8FAF8]" />
              </div>


              {/* LAST NAME */}
              <div>
                <div className="mb-2 h-3 w-20 animate-pulse rounded bg-gray-200" />

                <div className="h-12 w-full animate-pulse rounded-xl border border-[#DCE9DF] bg-[#F8FAF8]" />
              </div>


              {/* EMAIL */}
              <div>
                <div className="mb-2 h-3 w-28 animate-pulse rounded bg-gray-200" />

                <div className="h-12 w-full animate-pulse rounded-xl border border-[#DCE9DF] bg-[#F8FAF8]" />
              </div>


              {/* PHONE */}
              <div>
                <div className="mb-2 h-3 w-24 animate-pulse rounded bg-gray-200" />

                <div className="h-12 w-full animate-pulse rounded-xl border border-[#DCE9DF] bg-[#F8FAF8]" />
              </div>

            </div>


            {/* =========================
                ACTION BUTTONS
            ========================= */}
            <div className="mt-8 flex flex-col gap-3 border-t border-[#E5ECE7] pt-6 sm:flex-row sm:justify-end">

              <div className="h-12 w-full animate-pulse rounded-full bg-[#08785F] sm:w-32" />

              <div className="h-12 w-full animate-pulse rounded-full bg-[#08785F] sm:w-36" />

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}