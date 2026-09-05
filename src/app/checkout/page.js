"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function CheckoutPage() {
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      setCart(Array.isArray(savedCart) ? savedCart : []);
    } catch (error) {
      console.error("Unable to load cart:", error);
      setCart([]);
    }

    setLoaded(true);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const estimatedTotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.salePrice || 0) *
        Number(item.quantity || 0),
    0
  );

  const totalItems = cart.reduce(
    (total, item) =>
      total + Number(item.quantity || 0),
    0
  );

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const order = {
      id: `ORD-${Date.now()}`,
      customer: form,
      products: cart,
      total: estimatedTotal,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "lastOrder",
      JSON.stringify(order)
    );

    localStorage.removeItem("cart");

window.location.href = "/order-success";
  };

  if (!loaded) {
    return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#F7EBC8]">
       <p className="text-[#68736b]">
          Loading checkout...
        </p>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
     <main className="min-h-[70vh] bg-[#F7EBC8] px-5 py-20">

        <div className="mx-auto max-w-[700px] text-center">

          <h1 className="text-4xl font-semibold text-[#222]">
            Your Cart Is Empty
          </h1>

          <p className="mt-4 text-[#666]">
            Add a product to your cart before
            proceeding to checkout.
          </p>

          <Link
            href="/shop"
            className="mt-8 inline-block rounded-full bg-[#397568] px-8 py-3 font-semibold text-white hover:bg-[#2f6258]"
          >
            Continue Shopping
          </Link>

        </div>

      </main>
    );
  }

  return (
  <main className="min-h-screen bg-[#F7EBC8]">

      {/* HEADER */}

      <section className="border-b border-[#d8dfd5] bg-[#F7EBC8] px-5 py-12">
  <div className="mx-auto max-w-[1200px]">

    <div className="mb-3 flex items-center gap-2 text-sm text-[#68736b]">
      <span>Home</span>
      <span>›</span>
      <span className="text-[#285D35]">Checkout</span>
    </div>

    <h1 className="font-serif text-5xl font-semibold text-[#285D35] sm:text-6xl">
      Checkout
    </h1>

    <p className="mt-3 text-base text-[#46514a]">
      Complete your details to place your order.
    </p>

  </div>
</section>


      {/* CHECKOUT */}

      <section className="px-5 py-12">

        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1fr_380px]">

          {/* CUSTOMER DETAILS */}

          <form
            onSubmit={handlePlaceOrder}
          className="rounded-2xl border border-[#dfe6df] bg-white p-6 shadow-[0_12px_35px_rgba(40,93,53,0.08)] sm:p-8 lg:p-9"
          >

         <h2 className="font-serif text-2xl font-semibold text-[#285D35] sm:text-3xl">
  Contact Information
</h2>


            {/* EMAIL */}

            <div className="mt-6">

              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#111111]"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
               className="h-12 w-full rounded-lg border border-[#d5ddd7] bg-white px-4 text-sm text-[#111111] outline-none transition-all duration-300 placeholder:text-[#9aa39e] focus:border-[#285D35] focus:ring-2 focus:ring-[#285D35]/10"
              />

            </div>


        <h2 className="mt-10 font-serif text-2xl font-semibold text-[#285D35] sm:text-3xl">
  Delivery Address
</h2>


            {/* NAME */}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">

              <div>

                <label
                  htmlFor="firstName"
                  className="mb-2 block text-sm font-medium text-[#285D35]"
                >
                  First Name
                </label>

                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="First name"
             className="h-12 w-full rounded-lg border border-[#d5ddd7] bg-white px-4 text-sm text-[#111111] outline-none transition-all duration-300 placeholder:text-[#9aa39e] focus:border-[#285D35] focus:ring-2 focus:ring-[#285D35]/10"
                />

              </div>


              <div>

                <label
                  htmlFor="lastName"
                  className="mb-2 block text-sm font-medium text-[#333]"
                >
                  Last Name
                </label>

                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  className="h-12 w-full rounded-lg border border-[#d5ddd7] bg-white px-4 text-sm text-[#111111] outline-none transition-all duration-300 placeholder:text-[#9aa39e] focus:border-[#285D35] focus:ring-2 focus:ring-[#285D35]/10"
                />

              </div>

            </div>


            {/* PHONE */}

            <div className="mt-5">

              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-[#333]"
              >
                Mobile Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter mobile number"
               className="h-12 w-full rounded-lg border border-[#d5ddd7] bg-white px-4 text-sm text-[#111111] outline-none transition-all duration-300 placeholder:text-[#9aa39e] focus:border-[#285D35] focus:ring-2 focus:ring-[#285D35]/10"
              />

            </div>


            {/* ADDRESS */}

            <div className="mt-5">

              <label
                htmlFor="address"
                className="mb-2 block text-sm font-medium text-[#333]"
              >
                Address
              </label>

              <textarea
                id="address"
                name="address"
                required
                rows={4}
                value={form.address}
                onChange={handleChange}
                placeholder="House number, street, area"
              className="w-full resize-none rounded-lg border border-[#d5ddd7] bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-all duration-300 placeholder:text-[#9aa39e] focus:border-[#285D35] focus:ring-2 focus:ring-[#285D35]/10"
              />

            </div>


            {/* CITY / STATE */}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">

              <div>

                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-medium text-[#333]"
                >
                  City
                </label>

                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  value={form.city}
                  onChange={handleChange}
                  placeholder="City"
                className="h-12 w-full rounded-lg border border-[#d5ddd7] bg-white px-4 text-sm text-[#111111] outline-none transition-all duration-300 placeholder:text-[#9aa39e] focus:border-[#285D35] focus:ring-2 focus:ring-[#285D35]/10"
                />

              </div>


              <div>

                <label
                  htmlFor="state"
                 className="mb-2 block text-sm font-medium text-[#111111]"
                >
                  State
                </label>

                <input
                  id="state"
                  name="state"
                  type="text"
                  required
                  value={form.state}
                  onChange={handleChange}
                  placeholder="State"
                  className="h-12 w-full rounded-lg border border-[#d5ddd7] bg-white px-4 text-sm text-[#111111] outline-none transition-all duration-300 placeholder:text-[#9aa39e] focus:border-[#285D35] focus:ring-2 focus:ring-[#285D35]/10"
                />

              </div>

            </div>


            {/* PINCODE */}

            <div className="mt-5">

              <label
                htmlFor="pincode"
                className="mb-2 block text-sm font-medium text-[#333]"
              >
                Pincode
              </label>

              <input
                id="pincode"
                name="pincode"
                type="text"
                inputMode="numeric"
                required
                value={form.pincode}
                onChange={handleChange}
                placeholder="6-digit pincode"
               className="h-12 w-full rounded-lg border border-[#d5ddd7] bg-white px-4 text-sm text-[#111111] outline-none transition-all duration-300 placeholder:text-[#9aa39e] focus:border-[#285D35] focus:ring-2 focus:ring-[#285D35]/10"
              />

            </div>


            {/* PLACE ORDER */}

            <button
              type="submit"
             className="mt-8 w-full rounded-full bg-[#285D35] px-6 py-4 text-base font-semibold text-white shadow-[0_8px_20px_rgba(40,93,53,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e4d2c] hover:shadow-[0_12px_25px_rgba(40,93,53,0.24)] active:scale-[0.98]"
            >
              Place Order
            </button>

          </form>


         

         {/* ORDER SUMMARY */}

<aside className="h-fit rounded-2xl border border-[#dfe6df] bg-white p-6 shadow-[0_12px_35px_rgba(40,93,53,0.08)] sm:p-7 lg:sticky lg:top-6">

  <h2 className="font-serif text-2xl font-semibold text-[#285D35] sm:text-3xl">
    Your Order
  </h2>


            {/* PRODUCTS */}


<div className="mt-6 space-y-5">

  {cart.map((product) => (
    <div
      key={product.id}
      className="flex gap-4"
    >

      {/* IMAGE */}

   <div className="relative h-[75px] w-[75px] shrink-0 overflow-visible">

  {/* PRODUCT IMAGE */}
  <div className="h-full w-full overflow-hidden rounded-lg border border-[#dfe6df] bg-[#F7EBC8]">

    <img
      src={product.image}
      alt={product.name}
      className="h-full w-full object-contain"
    />

  </div>

  {/* QUANTITY BADGE */}
  <span className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#285D35] text-xs font-semibold text-white shadow-[0_4px_10px_rgba(40,93,53,0.20)]">
    {product.quantity}
  </span>

</div>

      {/* PRODUCT DETAILS */}

      <div className="min-w-0 flex-1">

        <h3 className="text-sm font-medium leading-5 text-[#285D35]">
          {product.name}
        </h3>

        <p className="mt-1 text-xs font-medium text-[#68736b]">
          Qty: {product.quantity}
        </p>

      </div>

      {/* PRICE */}

      <div className="shrink-0 text-sm font-semibold text-[#285D35]">
        ₹{(Number(product.salePrice) * Number(product.quantity)).toFixed(2)}
      </div>

    </div>
  ))}

</div>


            {/* TOTAL */}

            <div className="mt-7 border-t border-[#ddd] pt-5">

              <div className="flex justify-between text-sm font-medium text-[#68736b]">

                <span>
                  Items
                </span>

                <span>
                  {totalItems}
                </span>

              </div>


             <div className="mt-3 flex justify-between text-sm font-medium text-[#68736b]">

                <span>
                  Shipping
                </span>

                <span>
                  Free
                </span>

              </div>


            <div className="mt-5 flex justify-between border-t border-[#dfe6df] pt-5">

            <span className="text-lg font-semibold text-[#285D35]">
  Total
</span>

<span className="text-lg font-semibold text-[#285D35]">
  ₹{estimatedTotal.toFixed(2)}
</span>

              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}