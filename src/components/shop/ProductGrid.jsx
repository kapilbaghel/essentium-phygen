"use client";

import skinHairCareProducts from "@/components/shop/data/skinHairCareProducts";

export default function ProductGrid() {
  return (
    <section className="bg-white px-6 py-12 md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1300px]">

        <h2 className="mb-8 text-2xl font-bold">
          Skin & Hair Care Products
        </h2>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {skinHairCareProducts.map((product) => (
            <div
              key={product.id}
              className="border p-4"
            >
              <p className="font-semibold">
                {product.name}
              </p>

              <p className="mt-2">
                ₹{product.salePrice}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}