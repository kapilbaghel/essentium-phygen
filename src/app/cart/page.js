"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
    const [cart, setCart] = useState([]);
    const [loaded, setLoaded] = useState(false);

    // =========================================
    // LOAD CART
    // =========================================

    useEffect(() => {
        const savedCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        setCart(savedCart);
        setLoaded(true);
    }, []);

    // =========================================
    // UPDATE QUANTITY
    // =========================================

    const updateQuantity = (id, newQuantity) => {
        if (newQuantity <= 0) {
            removeItem(id);
            return;
        }

        const updatedCart = cart.map((item) =>
            item.id === id
                ? {
                    ...item,
                    quantity: newQuantity,
                }
                : item
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );
    };

    // =========================================
    // REMOVE PRODUCT
    // =========================================

    const removeItem = (id) => {
        const updatedCart = cart.filter(
            (item) => item.id !== id
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );
    };

    // =========================================
    // TOTAL
    // =========================================

    const estimatedTotal = cart.reduce(
        (total, item) =>
            total +
            Number(item.salePrice) *
            Number(item.quantity),
        0
    );

    // =========================================
    // LOADING
    // =========================================

    if (!loaded) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center">
                <p className="text-gray-500">
                    Loading cart...
                </p>
            </main>
        );
    }

    // =========================================
    // EMPTY CART
    // =========================================

    if (cart.length === 0) {
        return (
            <main className="min-h-[70vh] bg-white px-5 py-20">

                <div className="mx-auto max-w-[900px] text-center">

                    <h1 className="text-3xl font-semibold text-[#222]">
                        Your Cart
                    </h1>

                    <p className="mt-4 text-[#666]">
                        Your cart is currently empty.
                    </p>

                    <Link
                        href="/shop"
                        className="mt-8 inline-block bg-[#397568] px-8 py-3 text-white transition hover:bg-[#2f6258]"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </main>
        );
    }

    // =========================================
    // CART PAGE
    // =========================================

    return (
        <main className="min-h-screen bg-white">

            {/* =====================================
          PAGE HEADER
      ====================================== */}

            <section className="border-b border-[#e5e5e5] px-5 py-12">

                <div className="mx-auto max-w-[1230px]">

                    <h1 className="text-4xl font-semibold text-[#222]">
                        Cart
                    </h1>

                    <p className="mt-2 text-[#666]">
                        {cart.length} product
                        {cart.length === 1 ? "" : "s"} in your cart
                    </p>

                </div>

            </section>


            {/* =====================================
          CART CONTENT
      ====================================== */}

            <section className="px-5 py-12">

                <div className="mx-auto grid max-w-[1230px] gap-10 lg:grid-cols-[1fr_360px]">

                    {/* =================================
              PRODUCTS
          ================================== */}

                    <div>

                        {/* TABLE HEADER */}

                        <div className="hidden border-b border-[#ddd] pb-4 text-sm text-[#666] md:grid md:grid-cols-[1fr_140px_120px] md:gap-5">

                            <span>Product</span>
                            <span>Quantity</span>
                            <span className="text-right">
                                Total
                            </span>

                        </div>


                        {/* PRODUCTS */}

                        <div>

                            {cart.map((product) => {

                                const productTotal =
                                    Number(product.salePrice) *
                                    Number(product.quantity);

                                return (
                                    <article
                                        key={product.id}
                                        className="border-b border-[#ddd] py-6"
                                    >

                                        <div className="grid gap-5 md:grid-cols-[1fr_140px_120px] md:items-center">

                                            {/* =====================
                          PRODUCT
                      ====================== */}

                                            <div className="flex gap-5">

                                                <div className="h-[110px] w-[110px] shrink-0 bg-[#EEF4F2]">

                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="h-full w-full object-contain"
                                                    />

                                                </div>


                                                <div>

                                                    <h2 className="text-[17px] leading-6 text-[#222]">
                                                        {product.name}
                                                    </h2>


                                                    <div className="mt-3">

                                                        {product.originalPrice && (
                                                            <span className="mr-2 text-sm text-[#666] line-through">
                                                                ₹
                                                                {Number(
                                                                    product.originalPrice
                                                                ).toFixed(2)}
                                                            </span>
                                                        )}

                                                        <span className="text-sm text-[#222]">
                                                            ₹
                                                            {Number(
                                                                product.salePrice
                                                            ).toFixed(2)}
                                                        </span>

                                                    </div>


                                                    {/* REMOVE */}

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeItem(product.id)
                                                        }
                                                        className="mt-4 flex items-center gap-2 text-sm text-[#777] transition hover:text-red-600"
                                                    >
                                                        <Trash2
                                                            size={16}
                                                            strokeWidth={1.5}
                                                        />

                                                        Remove
                                                    </button>

                                                </div>

                                            </div>


                                            {/* =====================
                          QUANTITY
                      ====================== */}

                                            <div>

                                                <div className="flex h-10 w-[105px] items-center border border-[#999]">

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateQuantity(
                                                                product.id,
                                                                product.quantity - 1
                                                            )
                                                        }
                                                        className="flex h-full w-8 items-center justify-center hover:bg-[#f5f5f5]"
                                                    >
                                                        <Minus size={15} />
                                                    </button>

                                                    <span className="flex flex-1 justify-center text-sm">
                                                        {product.quantity}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateQuantity(
                                                                product.id,
                                                                product.quantity + 1
                                                            )
                                                        }
                                                        className="flex h-full w-8 items-center justify-center hover:bg-[#f5f5f5]"
                                                    >
                                                        <Plus size={15} />
                                                    </button>

                                                </div>

                                            </div>


                                            {/* =====================
                          TOTAL
                      ====================== */}

                                            <div className="text-left md:text-right">

                                                <span className="text-base font-medium text-[#222]">
                                                    ₹
                                                    {productTotal.toFixed(2)}
                                                </span>

                                            </div>

                                        </div>

                                    </article>
                                );
                            })}

                        </div>

                    </div>


                    {/* =================================
              ORDER SUMMARY
          ================================== */}

                    <aside className="h-fit border border-[#ddd] p-6">

                        <h2 className="text-xl font-semibold text-[#222]">
                            Order Summary
                        </h2>


                        {/* SUBTOTAL */}

                        <div className="mt-6 flex justify-between border-b border-[#ddd] pb-5">

                            <span className="text-[#555]">
                                Subtotal
                            </span>

                            <span className="font-medium text-[#222]">
                                ₹{estimatedTotal.toFixed(2)}
                            </span>

                        </div>


                        {/* SHIPPING */}

                        <div className="flex justify-between py-5">

                            <span className="text-[#555]">
                                Shipping
                            </span>

                            <span className="text-[#555]">
                                Calculated at checkout
                            </span>

                        </div>


                        {/* TOTAL */}

                        <div className="flex justify-between border-t border-[#ddd] pt-5">

                            <span className="text-lg font-semibold text-[#222]">
                                Estimated Total
                            </span>

                            <span className="text-lg font-semibold text-[#222]">
                                ₹{estimatedTotal.toFixed(2)}
                            </span>

                        </div>


                        {/* CHECKOUT */}

                        <Link
                            href="/checkout"
                            className="mt-7 block w-full rounded-full bg-[#397568] px-6 py-4 text-center font-semibold text-white transition hover:bg-[#2f6258]"
                        >
                            Checkout
                        </Link>


                        {/* CONTINUE SHOPPING */}

                        <Link
                            href="/shop"
                            className="mt-4 block text-center text-sm text-[#397568] underline underline-offset-4"
                        >
                            Continue Shopping
                        </Link>

                    </aside>

                </div>

            </section>

        </main>
    );
}