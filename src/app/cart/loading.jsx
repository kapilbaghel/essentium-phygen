export default function Loading() {
  return (
    <main className="min-h-screen bg-[#F2FAF4] py-0">

      {/* MAIN CART BOX */}
      <div
        className="
          mx-auto
          w-[calc(100%-14px)]
          max-w-[1400px]
          min-h-[calc(100vh-14px)]
          overflow-hidden
          rounded-[28px]
          bg-[#003F2D]
          text-white
          shadow-[0_20px_55px_rgba(0,63,45,0.20)]
        "
      >

        {/* =========================
            HEADER SKELETON
        ========================== */}
        <section
          className="
            border-b
            border-[#C9A24D]
            px-6
            py-6
            md:px-10
            md:py-7
          "
        >
          <div className="animate-pulse">
            <div className="h-9 w-28 rounded bg-[#37664F]" />
            <div className="mt-2 h-4 w-40 rounded bg-[#37664F]" />
          </div>
        </section>


        {/* =========================
            CART CONTENT
        ========================== */}
        <section className="px-5 py-6 md:px-10 md:py-8">

          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">

            {/* =========================
                PRODUCTS
            ========================== */}
            <div>

              {/* TABLE HEADER */}
              <div
                className="
                  mb-1
                  hidden
                  border-b
                  border-[#C9A24D]
                  pb-3
                  md:grid
                  md:grid-cols-[1fr_120px]
                  md:gap-5
                "
              >
                <div className="h-3 w-20 animate-pulse rounded bg-[#37664F]" />
                <div className="ml-auto h-3 w-12 animate-pulse rounded bg-[#37664F]" />
              </div>


              {/* PRODUCT SKELETONS */}
              <div>

                {Array.from({ length: 4 }).map((_, index) => (
                  <article
                    key={index}
                    className="
                      border-b
                      border-[#C9A24D]
                      py-5
                      animate-pulse
                    "
                  >

                    <div
                      className="
                        grid
                        gap-4
                        md:grid-cols-[1fr_120px]
                        md:items-center
                        md:gap-5
                      "
                    >

                      {/* PRODUCT */}
                      <div className="flex min-w-0 gap-4">

                        {/* IMAGE */}
                        <div
                          className="
                            h-[78px]
                            w-[78px]
                            shrink-0
                            rounded-md
                            bg-[#37664F]
                            md:h-[88px]
                            md:w-[88px]
                          "
                        />


                        {/* DETAILS */}
                        <div className="min-w-0 flex-1">

                          {/* NAME */}
                          <div className="h-5 w-3/4 rounded bg-[#37664F]" />

                          {/* QUANTITY */}
                          <div
                            className="
                              mt-3
                              h-[30px]
                              w-[78px]
                              rounded-sm
                              border
                              border-[#C9A24D]
                              bg-[#0A4A38]
                            "
                          />

                        </div>

                      </div>


                      {/* PRICE */}
                      <div
                        className="
                          flex
                          items-end
                          justify-between
                          md:flex-col
                          md:items-end
                          md:justify-center
                        "
                      >

                        {/* DELETE */}
                        <div className="order-2 h-4 w-4 rounded bg-[#37664F] md:order-1" />

                        {/* PRICE */}
                        <div
                          className="
                            order-1
                            h-5
                            w-20
                            rounded
                            bg-[#37664F]
                            md:order-2
                            md:mt-3
                          "
                        />

                      </div>

                    </div>

                  </article>
                ))}

              </div>

            </div>


            {/* =========================
                ORDER SUMMARY
            ========================== */}
            <aside
              className="
                h-fit
                animate-pulse
                rounded-md
                border
                border-[#C9A24D]
                p-5
                md:p-6
              "
            >

              {/* TITLE */}
              <div className="h-6 w-40 rounded bg-[#37664F]" />


              {/* SUBTOTAL */}
              <div
                className="
                  mt-5
                  flex
                  items-center
                  justify-between
                  border-b
                  border-[#C9A24D]
                  pb-4
                "
              >
                <div className="h-4 w-16 rounded bg-[#37664F]" />
                <div className="h-4 w-20 rounded bg-[#37664F]" />
              </div>


              {/* SHIPPING */}
              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-[#C9A24D]
                  py-4
                "
              >
                <div className="h-4 w-16 rounded bg-[#37664F]" />
                <div className="h-4 w-32 rounded bg-[#37664F]" />
              </div>


              {/* ESTIMATED TOTAL */}
              <div className="flex items-center justify-between py-5">

                <div className="h-5 w-28 rounded bg-[#37664F]" />

                <div className="h-5 w-24 rounded bg-[#37664F]" />

              </div>


              {/* CHECKOUT */}
              <div className="h-11 w-full rounded-full bg-[#C9A24D]/60" />


              {/* CONTINUE SHOPPING */}
              <div className="mx-auto mt-5 h-3 w-28 rounded bg-[#37664F]" />

            </aside>

          </div>

        </section>

      </div>

    </main>
  );
}