"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
    const [cart, setCart] = useState([]);
    const [loaded, setLoaded] = useState(false);

    // =========================================
    // LOAD CART
    // =========================================

    useEffect(() => {
        try {
            const savedCart = JSON.parse(
                localStorage.getItem("cart") || "[]"
            );

            const normalizedCart = savedCart.map((item) => ({
                ...item,
                quantity: Math.max(
                    1,
                    Number(item.quantity) || 1
                ),
            }));

            setCart(normalizedCart);
        } catch (error) {
            console.error("Failed to load cart:", error);
            setCart([]);
        }

        setLoaded(true);
    }, []);

    // =========================================
    // UPDATE QUANTITY
    // =========================================

    const updateQuantity = (id, newQuantity) => {
        const quantity = Number(newQuantity);

        if (quantity <= 0) {
            removeItem(id);
            return;
        }

        const updatedCart = cart.map((item) =>
            item.id === id
                ? {
                      ...item,
                      quantity: quantity,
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
    // INCREASE QUANTITY
    // =========================================

    const increaseQuantity = (product) => {
        const currentQuantity =
            Number(product.quantity) || 1;

        updateQuantity(
            product.id,
            currentQuantity + 1
        );
    };

    // =========================================
    // DECREASE QUANTITY
    // =========================================

    const decreaseQuantity = (product) => {
        const currentQuantity =
            Number(product.quantity) || 1;

        updateQuantity(
            product.id,
            currentQuantity - 1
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
        (total, item) => {
            const price =
                Number(item.salePrice) || 0;

            const quantity =
                Number(item.quantity) || 1;

            return total + price * quantity;
        },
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

                        <div className="hidden border-b border-[#ddd] pb-4 text-sm text-[#666] md:grid md:grid-cols-[1fr_140px_1fr] md:gap-5">

                            <span>
                                Product
                            </span>

                            <span></span>

                            <span className="text-right">
                                Total
                            </span>

                        </div>


                        {/* PRODUCTS LIST */}

                        <div>

                            {cart.map((product) => {

                                const quantity =
                                    Number(product.quantity) || 1;

                                const salePrice =
                                    Number(product.salePrice) || 0;

                                const originalPrice =
                                    Number(product.originalPrice) || 0;

                                return (
                                    <article
                                        key={product.id}
                                        className="border-b border-[#ddd] py-4"
                                    >

                                        <div className="grid gap-5 md:grid-cols-[1fr_140px_1fr] md:items-center">

                                            {/* =================================
                                                PRODUCT
                                            ================================== */}

                                            <div className="flex gap-4">

                                                {/* IMAGE */}

                                                <div className="h-[95px] w-[95px] shrink-0 bg-[#EEF4F2]">

                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="h-full w-full object-contain"
                                                    />

                                                </div>


                                                {/* DETAILS */}

                                                <div className="flex-1">

                                                    {/* PRODUCT NAME */}

                                                    <h2 className="text-[17px] leading-6 text-[#222]">
                                                        {product.name}
                                                    </h2>


                                                    {/* =================================
                                                        QUANTITY
                                                    ================================== */}

                                                    <div className="cart-quantity mt-4">

                                                        <div className="quantity-box">

                                                            {/* MINUS */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    decreaseQuantity(
                                                                        product
                                                                    )
                                                                }
                                                                className="quantity-button"
                                                                aria-label={`Decrease ${product.name} quantity`}
                                                            >
                                                                −
                                                            </button>


                                                            {/* QUANTITY */}

                                                            <span className="quantity-value">
                                                                {quantity}
                                                            </span>


                                                            {/* PLUS */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    increaseQuantity(
                                                                        product
                                                                    )
                                                                }
                                                                className="quantity-button"
                                                                aria-label={`Increase ${product.name} quantity`}
                                                            >
                                                                +
                                                            </button>

                                                        </div>

                                                    </div>

                                                </div>

                                            </div>


                                            {/* =================================
                                                EMPTY MIDDLE COLUMN
                                            ================================== */}

                                            <div></div>


                                            {/* =================================
                                                PRICE + DELETE
                                            ================================== */}

                                            <div className="flex flex-col items-end gap-1 text-right">

                                                {/* DELETE */}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeItem(
                                                            product.id
                                                        )
                                                    }
                                                    className="mb-1 cursor-pointer border-0 bg-transparent p-0 text-[#222] transition hover:text-red-600"
                                                    aria-label={`Remove ${product.name}`}
                                                >

                                                    <Trash2
                                                        size={17}
                                                        strokeWidth={1.5}
                                                    />

                                                </button>


                                                {/* ORIGINAL PRICE */}

                                                {product.originalPrice && (
                                                    <span className="text-[13px] text-[#777] line-through">
                                                        ₹
                                                        {originalPrice.toFixed(
                                                            2
                                                        )}
                                                    </span>
                                                )}


                                                {/* SALE PRICE */}

                                                <span className="text-[15px] font-medium text-[#222]">
                                                    ₹
                                                    {salePrice.toFixed(
                                                        2
                                                    )}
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
                                ₹
                                {estimatedTotal.toFixed(
                                    2
                                )}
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
                                ₹
                                {estimatedTotal.toFixed(
                                    2
                                )}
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


            {/* =====================================
                QUANTITY FORCE CSS
            ====================================== */}

            <style jsx>{`

                .cart-quantity .quantity-box {
                    display: flex !important;
                    align-items: center !important;
                    width: 80px !important;
                    height: 36px !important;
                    border: 1px solid #999 !important;
                    background: #ffffff !important;
                    color: #000000 !important;
                    opacity: 1 !important;
                    visibility: visible !important;
                }

                .cart-quantity .quantity-button {
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;

                    width: 25px !important;
                    height: 100% !important;

                    padding: 0 !important;
                    margin: 0 !important;

                    border: 0 !important;
                    outline: none !important;

                    background: transparent !important;

                    color: #000000 !important;

                    font-size: 17px !important;
                    font-family: Arial, sans-serif !important;
                    font-weight: 400 !important;
                    line-height: 1 !important;

                    opacity: 1 !important;
                    visibility: visible !important;

                    cursor: pointer !important;
                }

                .cart-quantity .quantity-value {
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;

                    flex: 1 !important;
                    height: 100% !important;

                    color: #000000 !important;

                    font-size: 14px !important;
                    font-family: Arial, sans-serif !important;
                    font-weight: 400 !important;
                    line-height: 1 !important;

                    opacity: 1 !important;
                    visibility: visible !important;
                }

                .cart-quantity .quantity-button:hover {
                    background: #f5f5f5 !important;
                    color: #000000 !important;
                }

                .cart-quantity .quantity-button:focus {
                    outline: none !important;
                    color: #000000 !important;
                }

                .cart-quantity .quantity-button:active {
                    color: #000000 !important;
                }

            `}</style>

        </main>
    );
}