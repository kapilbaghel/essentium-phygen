"use client";

import Link from "next/link";
import { CheckCircle2, Package } from "lucide-react";
import { useEffect, useState } from "react";

export default function OrderSuccessPage() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const savedOrder = JSON.parse(
        localStorage.getItem("lastOrder") || "null"
      );

      setOrder(savedOrder);
    } catch (error) {
      console.error("Unable to load order:", error);
    }
  }, []);

  if (!order) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-5">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#222]">
            Order information not found
          </h1>

          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-[#397568] px-8 py-3 font-semibold text-white"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafafa] px-5 py-12">

      <div className="mx-auto max-w-[850px]">

        {/* SUCCESS */}

        <div className="rounded-xl bg-white px-6 py-12 text-center shadow-sm sm:px-10">

          <CheckCircle2
            size={72}
            strokeWidth={1.5}
            className="mx-auto text-[#397568]"
          />

          <h1 className="mt-6 text-4xl font-semibold text-[#222]">
            Thank You!
          </h1>

          <p className="mt-3 text-[#666]">
            Your order has been placed successfully.
          </p>

          {/* ORDER ID */}

          <div className="mt-6 inline-block rounded-lg bg-[#EEF4F2] px-6 py-3">

            <p className="text-sm text-[#666]">
              Order ID
            </p>

            <p className="mt-1 font-semibold text-[#222]">
              {order.id}
            </p>

          </div>

        </div>


        {/* ORDER DETAILS */}

        <div className="mt-6 grid gap-6 md:grid-cols-2">

          {/* CUSTOMER */}

          <div className="rounded-xl bg-white p-6 shadow-sm">

            <h2 className="text-xl font-semibold text-[#222]">
              Delivery Details
            </h2>

            <div className="mt-5 space-y-2 text-sm text-[#555]">

              <p>
                <strong>Name:</strong>{" "}
                {order.customer.firstName}{" "}
                {order.customer.lastName}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {order.customer.email}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {order.customer.phone}
              </p>

              <p>
                <strong>Address:</strong>{" "}
                {order.customer.address}
              </p>

              <p>
                <strong>City:</strong>{" "}
                {order.customer.city}
              </p>

              <p>
                <strong>State:</strong>{" "}
                {order.customer.state}
              </p>

              <p>
                <strong>Pincode:</strong>{" "}
                {order.customer.pincode}
              </p>

            </div>

          </div>


          {/* ORDER SUMMARY */}

          <div className="rounded-xl bg-white p-6 shadow-sm">

            <div className="flex items-center gap-3">

              <Package
                size={22}
                strokeWidth={1.5}
                className="text-[#397568]"
              />

              <h2 className="text-xl font-semibold text-[#222]">
                Order Summary
              </h2>

            </div>

            <div className="mt-5 space-y-4">

              {order.products.map((product) => (

                <div
                  key={product.id}
                  className="flex gap-3 border-b border-[#eee] pb-4"
                >

                  <div className="h-16 w-16 shrink-0 bg-[#EEF4F2]">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />

                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-sm leading-5 text-[#222]">
                      {product.name}
                    </p>

                    <p className="mt-1 text-xs text-[#777]">
                      Qty: {product.quantity}
                    </p>

                  </div>

                  <p className="text-sm font-medium text-[#222]">
                    ₹
                    {(
                      Number(product.salePrice) *
                      Number(product.quantity)
                    ).toFixed(2)}
                  </p>

                </div>

              ))}

            </div>

            {/* TOTAL */}

            <div className="mt-5 flex justify-between border-t border-[#ddd] pt-5">

              <span className="text-lg font-semibold text-[#222]">
                Total
              </span>

              <span className="text-lg font-semibold text-[#222]">
                ₹{Number(order.total).toFixed(2)}
              </span>

            </div>

          </div>

        </div>


        {/* BUTTONS */}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">

          <Link
            href="/shop"
            className="rounded-full bg-[#397568] px-8 py-3 text-center font-semibold text-white transition hover:bg-[#2f6258]"
          >
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="rounded-full border border-[#397568] px-8 py-3 text-center font-semibold text-[#397568] transition hover:bg-[#EEF4F2]"
          >
            Back to Home
          </Link>

        </div>

      </div>

    </main>
  );
}