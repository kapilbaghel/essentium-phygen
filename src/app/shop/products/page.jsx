
import ProductGrid from "@/components/shop/ProductGrid";
import allProducts from "@/components/shop/data/allProducts";

export default function AllProductsPage() {
  return (
<main
  className="
    relative
    min-h-screen
    overflow-hidden
    bg-transparent
    text-[#17251D]
  "
>




      {/* =========================================
          PAGE HEADER
      ========================================= */}
<section
  className="
    relative
    overflow-hidden
    border-b
     border-[#DDEBE1]
  
  "

>
  <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-10 pb-8 md:px-8 md:pt-12 lg:px-10 lg:pt-12">

          {/* Breadcrumb */}
          <div className="mb-5 flex items-center text-sm text-[#66736B]">


          </div>


          {/* Heading */}
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>

              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#397568]">
                Shop
              </p>

              <h1 className="text-3xl font-semibold tracking-tight text-[#17251D] md:text-4xl lg:text-5xl">
                All Products
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#66736B] md:text-base">
                Explore our complete range of science-powered wellness
                products inspired by nature.
              </p>

            </div>


            {/* Product Count */}
            <div className="w-fit rounded-full border border-[#CFE0D5] bg-[#F8FCF9] px-5 py-2.5 text-sm font-medium text-[#397568]">
              {allProducts.length} Products
            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          PRODUCTS SECTION
      ========================================= */}
     <section className="relative z-10 mx-auto max-w-[1400px] px-5 py-10 md:px-8 lg:px-10">


        {/* =========================================
            TOP BAR
        ========================================= */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#DDEBE1] pb-5 sm:flex-row sm:items-center">

          <div>

            <h2 className="text-xl font-semibold text-[#17251D]">
              Shop All Products
            </h2>

            <p className="mt-1 text-sm text-[#66736B]">
              Showing {allProducts.length} products
            </p>

          </div>


         

        </div>


        {/* =========================================
            PRODUCT GRID
        ========================================= */}
   <ProductGrid products={allProducts} />

      </section>

    </main>
  );
}