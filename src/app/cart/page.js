"use client";

import { useEffect, useState } from "react";
import {
    Trash2,
    Minus,
    Plus,
    ArrowRight,
} from "lucide-react";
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
    // TOTAL ITEMS
    // =========================================

    const totalItems = cart.reduce(
        (total, item) =>
            total + (Number(item.quantity) || 1),
        0
    );

    // =========================================
    // LOADING
    // =========================================

    if (!loaded) {
        return (
            <main
                className="
                    flex
                    min-h-[70vh]
                    items-center
                    justify-center
                    bg-[#F2FAF4]
                "
            >
                <p className="text-[#397568]">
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
            <main
                className="
                    min-h-[70vh]
                    bg-[#F2FAF4]
                    px-5
                    py-16
                    md:px-10
                    md:py-20
                "
            >
                <div
                    className="
                        mx-auto
                        flex
                        min-h-[420px]
                        max-w-[1200px]
                        flex-col
                        items-center
                        justify-center
                        rounded-[28px]
                        bg-[#003F2D]
                        px-6
                        text-center
                        shadow-[0_20px_50px_rgba(0,63,45,0.18)]
                    "
                >
                    <h1 className="text-3xl font-semibold text-white md:text-4xl">
                        Your Cart
                    </h1>

                    <p className="mt-3 text-sm text-white/70">
                        Your cart is currently empty.
                    </p>

                    <Link
                        href="/shop"
                        className="
                            mt-7
                            flex
                            items-center
                            gap-2
                            rounded-full
                            bg-[#C9A24D]
                            px-7
                            py-3
                            text-sm
                            font-semibold
                            text-[#003F2D]
                            transition-all
                            duration-300
                            hover:bg-white
                        "
                    >
                        Continue Shopping
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </main>
        );
    }

    // =========================================
    // CART PAGE
    // =========================================

    return (
        <main
    className="
        min-h-screen
        bg-[#F2FAF4]
        px-0
        py-0
    "
>

            {/* =====================================
                MAIN CART BOX
            ====================================== */}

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
                {/* =====================================
                    HEADER
                ====================================== */}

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

                    <h1
                        className="
                            text-3xl
                            font-semibold
                            tracking-tight
                            text-white
                        "
                    >
                        Cart
                    </h1>

                    <p
                        className="
                            mt-1
                            text-xs
                            text-white/65
                            md:text-sm
                        "
                    >
                        {totalItems}{" "}
                        {totalItems === 1
                            ? "product"
                            : "products"}{" "}
                        in your cart
                    </p>

                </section>


                {/* =====================================
                    CART CONTENT
                ====================================== */}

                <section
                    className="
                        px-5
                        py-6
                        md:px-10
                        md:py-8
                    "
                >

                    <div
                        className="
                            grid
                            gap-8
                            lg:grid-cols-[1fr_360px]
                        "
                    >

                        {/* =================================
                            PRODUCTS
                        ================================== */}

                        <div>

                            {/* TABLE HEADER */}

                            <div
                                className="
                                    hidden
                                    border-b
                                    border-[#C9A24D]
                                    pb-3
                                    text-[11px]
                                    font-semibold
                                    uppercase
                                    tracking-wide
                                    text-[#C9A24D]
                                    md:grid
                                    md:grid-cols-[1fr_120px]
                                    md:gap-5
                                "
                            >
                                <span>
                                    Product
                                </span>

                                <span className="text-right">
                                    Total
                                </span>
                            </div>


                            {/* PRODUCTS LIST */}

                            <div>

                                {cart.map((product) => {

                                    const quantity =
                                        Number(
                                            product.quantity
                                        ) || 1;

                                    const salePrice =
                                        Number(
                                            product.salePrice
                                        ) || 0;

                                    const originalPrice =
                                        Number(
                                            product.originalPrice
                                        ) || 0;

                                    const itemTotal =
                                        salePrice *
                                        quantity;

                                    return (
                                        <article
                                            key={product.id}
                                            className="
                                                border-b
                                                border-[#C9A24D]
                                                py-5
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

                                                <div
                                                    className="
                                                        flex
                                                        min-w-0
                                                        gap-4
                                                    "
                                                >

                                                    {/* IMAGE */}

                                                    <div
                                                        className="
                                                            h-[78px]
                                                            w-[78px]
                                                            shrink-0
                                                            overflow-hidden
                                                            rounded-md
                                                            bg-white
                                                            p-2
                                                            md:h-[88px]
                                                            md:w-[88px]
                                                        "
                                                    >
                                                        <img
                                                            src={
                                                                product.image
                                                            }
                                                            alt={
                                                                product.name
                                                            }
                                                            className="
                                                                h-full
                                                                w-full
                                                                object-contain
                                                            "
                                                        />
                                                    </div>


                                                    {/* DETAILS */}

                                                    <div className="min-w-0 flex-1">

                                                        <h2
                                                            className="
                                                                text-sm
                                                                font-medium
                                                                leading-5
                                                                text-white
                                                                md:text-[15px]
                                                            "
                                                        >
                                                            {
                                                                product.name
                                                            }
                                                        </h2>


                                                        {/* QUANTITY */}

                                                        <div
                                                            className="
                                                                mt-3
                                                                flex
                                                                h-[30px]
                                                                w-[78px]
                                                                overflow-hidden
                                                                rounded-sm
                                                                border
                                                                border-[#C9A24D]
                                                            "
                                                        >

                                                            {/* MINUS */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    decreaseQuantity(
                                                                        product
                                                                    )
                                                                }
                                                                className="
                                                                    flex
                                                                    h-full
                                                                    w-[24px]
                                                                    items-center
                                                                    justify-center
                                                                    text-white
                                                                    transition
                                                                    hover:bg-[#C9A24D]
                                                                    hover:text-[#003F2D]
                                                                "
                                                                aria-label={`Decrease ${product.name} quantity`}
                                                            >
                                                                <Minus
                                                                    size={11}
                                                                    strokeWidth={
                                                                        1.7
                                                                    }
                                                                />
                                                            </button>


                                                            {/* VALUE */}

                                                            <span
                                                                className="
                                                                    flex
                                                                    flex-1
                                                                    items-center
                                                                    justify-center
                                                                    text-[11px]
                                                                    font-medium
                                                                    text-white
                                                                "
                                                            >
                                                                {
                                                                    quantity
                                                                }
                                                            </span>


                                                            {/* PLUS */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    increaseQuantity(
                                                                        product
                                                                    )
                                                                }
                                                                className="
                                                                    flex
                                                                    h-full
                                                                    w-[24px]
                                                                    items-center
                                                                    justify-center
                                                                    text-white
                                                                    transition
                                                                    hover:bg-[#C9A24D]
                                                                    hover:text-[#003F2D]
                                                                "
                                                                aria-label={`Increase ${product.name} quantity`}
                                                            >
                                                                <Plus
                                                                    size={11}
                                                                    strokeWidth={
                                                                        1.7
                                                                    }
                                                                />
                                                            </button>

                                                        </div>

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

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeItem(
                                                                product.id
                                                            )
                                                        }
                                                        className="
                                                            order-2
                                                            text-[#C9A24D]
                                                            transition
                                                            hover:text-white
                                                            md:order-1
                                                        "
                                                        aria-label={`Remove ${product.name}`}
                                                    >
                                                        <Trash2
                                                            size={15}
                                                            strokeWidth={
                                                                1.5
                                                            }
                                                        />
                                                    </button>


                                                    {/* PRICE */}

                                                    <div
                                                        className="
                                                            order-1
                                                            text-right
                                                            md:order-2
                                                            md:mt-3
                                                        "
                                                    >

                                                        {originalPrice >
                                                            0 && (
                                                                <div
                                                                    className="
                                                                    text-[10px]
                                                                    text-white/45
                                                                    line-through
                                                                "
                                                                >
                                                                    ₹
                                                                    {originalPrice.toFixed(
                                                                        2
                                                                    )}
                                                                </div>
                                                            )}

                                                        <div
                                                            className="
                                                                mt-0.5
                                                                text-sm
                                                                font-semibold
                                                                text-white
                                                            "
                                                        >
                                                            ₹
                                                            {itemTotal.toFixed(
                                                                2
                                                            )}
                                                        </div>

                                                    </div>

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

                        <aside
                            className="
                                h-fit
                                rounded-md
                                border
                                border-[#C9A24D]
                                p-5
                                md:p-6
                            "
                        >

                            <h2
                                className="
                                    text-lg
                                    font-semibold
                                    text-white
                                "
                            >
                                Order Summary
                            </h2>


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
                                    text-xs
                                "
                            >

                                <span className="text-white/75">
                                    Subtotal
                                </span>

                                <span className="font-semibold text-white">
                                    ₹
                                    {estimatedTotal.toFixed(
                                        2
                                    )}
                                </span>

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
                                    text-xs
                                "
                            >

                                <span className="text-white/75">
                                    Shipping
                                </span>

                                <span className="text-right text-white/70">
                                    Calculated at checkout
                                </span>

                            </div>


                            {/* ESTIMATED TOTAL */}

                            <div
                                className="
                                    flex
                                    items-center
                                    justify-between
                                    py-5
                                "
                            >

                                <span
                                    className="
                                        text-sm
                                        font-semibold
                                        text-white
                                    "
                                >
                                    Estimated Total
                                </span>

                                <span
                                    className="
                                        text-sm
                                        font-semibold
                                        text-white
                                    "
                                >
                                    ₹
                                    {estimatedTotal.toFixed(
                                        2
                                    )}
                                </span>

                            </div>


                            {/* CHECKOUT */}

                            <Link
                                href="/checkout"
                                className="
                                    flex
                                    w-full
                                    items-center
                                    justify-center
                                    rounded-full
                                    border
                                    border-[#C9A24D]
                                    bg-[#C9A24D]
                                    px-5
                                    py-3
                                    text-xs
                                    font-semibold
                                    text-[#003F2D]
                                    transition-all
                                    duration-300
                                    hover:border-white
                                    hover:bg-white
                                    hover:text-black
                                "
                            >
                                Checkout
                            </Link>


                            {/* CONTINUE SHOPPING */}

                            <Link
                                href="/shop"
                                className="
                                    mt-4
                                    block
                                    text-center
                                    text-[11px]
                                    text-[#C9A24D]
                                    underline
                                    underline-offset-4
                                    transition-colors
                                    duration-300
                                    hover:text-white
                                "
                            >
                                Continue Shopping
                            </Link>

                        </aside>

                    </div>

                </section>

            </div>

        </main>
    );
}