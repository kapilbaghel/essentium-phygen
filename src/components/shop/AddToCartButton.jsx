"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Minus, Plus, Tag, Trash2, X, ShoppingBag } from "lucide-react";

export default function ({ product, variant = "detail" }){
  const [cartOpen, setCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);

  const [cartItem, setCartItem] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(cart);
    if (cart.length > 0) {
      setCartItem(cart[0]);
    } else {
      setCartItem(null);
    }
  };

  const handleAddToCart = () => {
    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          salePrice: product.salePrice,
          originalPrice: product.originalPrice,
          quantity: 1,
        },
      ];
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
    window.dispatchEvent(new Event("cart-updated"));
    loadCart();
    setCartOpen(true);
  };

 const updateQuantity = (itemId, newQuantity) => {
    // if (!cartItem) return;

    if (newQuantity <= 0) {
      removeItem(itemId);
      return;
    }

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const updatedCart = cart.map((item) =>
      item.id === itemId
        ? {
            ...item,
            quantity: newQuantity,
          }
        : item
    );

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

window.dispatchEvent(new Event("cart-updated"));

    loadCart();
  };

 const removeItem = (itemId) => {
    // if (!cartItem) return;

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const updatedCart = cart.filter(
     (item) => item.id !== itemId
    );

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    loadCart();
    setCartItem(null);
  };

  const cartTotal = cartItems.reduce(
  (total, item) =>
    total +
    Number(item.salePrice) * Number(item.quantity || 0),
  0
);

  return (
    <>
      {/* =========================================
          ADD TO CART BUTTON
      ========================================== */}

<button
  type="button"
  onClick={handleAddToCart}
  className={
    variant === "card"
      ? `
        flex
        h-[32px]
        min-w-[125px]
        items-center
        justify-center
        gap-1.5
        rounded-[6px]
        border
        border-transparent
        bg-transparent
        px-3
        text-[10px]
        font-medium
        text-[#15906F]
        shadow-none
        transition-all
        duration-300
        hover:border-[#D8E8DE]
        hover:bg-[#EAF6EC]
        hover:text-[#075B3A]
        hover:shadow-sm
      `
      : `
        flex
        min-w-[130px]
        items-center
        justify-center
        gap-2
        rounded-lg
        border
        border-[#B8D4C1]
        bg-transparent
        px-6
        py-4
        text-sm
        font-semibold
        text-white
        transition-all
        duration-300
        hover:bg-white
        hover:text-[#075B3A]
      `
  }
>
  <ShoppingBag
    size={variant === "card" ? 13 : 17}
    strokeWidth={1.7}
  />

  <span className="whitespace-nowrap">
    Add to Cart
  </span>
</button>

      {/* =========================================
          OVERLAY
      ========================================== */}

      {mounted &&
  createPortal(
    <>
      {cartOpen && (
        <div
          className="fixed inset-0 z-[9998] bg-black/30"
          onClick={() => setCartOpen(false)}
        />
      )}

      <div
        className={`
          fixed right-0 top-0 z-[9999]
          flex h-screen w-full max-w-[420px]
          flex-col bg-white shadow-2xl
          transition-transform duration-300
          ${
            cartOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        {/* =====================================
            HEADER
        ====================================== */}

        <div className="flex h-[58px] shrink-0 items-center justify-between bg-black px-5 text-white">

          <h2 className="text-[20px] font-normal">
            Cart{" "}
            <span className="text-sm">
             ({cartItems.reduce(
            (total, item) => total + Number(item.quantity || 0),
                0
              )} items)
            </span>
          </h2>

          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center"
          >
            <X
              size={25}
              strokeWidth={1.3}
            />
          </button>

        </div>


        {/* =====================================
            CART CONTENT
        ====================================== */}

        <div className="flex flex-1 flex-col overflow-y-auto">

       {cartItems.length > 0 ? (
            <div className="p-5">

              {/* PRODUCT */}
              {cartItems.map((item) => (

              <div key={item.id} className="flex gap-4">

                {/* IMAGE */}

                <div className="h-[76px] w-[76px] shrink-0 border border-[#ddd] bg-white p-1">

                  <img
                   src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />

                </div>


                {/* DETAILS */}

                <div className="min-w-0 flex-1">

                  <div className="flex justify-between gap-3">

                    <h3 className="text-[16px] leading-6 text-[#222]">
                     {item.name}
                    </h3>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="shrink-0 text-[#222] hover:text-red-600"
                    >
                      <Trash2
                        size={18}
                        strokeWidth={1.5}
                      />
                    </button>

                  </div>


                  {/* QUANTITY */}

                  <div className="mt-4 flex items-center justify-between">

                   <div
  className="
    flex
    h-9
    w-[80px]
    shrink-0
    items-center
    overflow-hidden
    border
    border-[#999]
    bg-white
    text-[#222]
  "
>
  <button
    type="button"
onClick={() =>
  updateQuantity(item.id, item.quantity - 1)
}
    className="
      flex
      h-full
      w-7
      shrink-0
      items-center
      justify-center
      text-[#222]
      transition
      hover:bg-[#f5f5f5]
    "
  >
    <Minus
      size={14}
      strokeWidth={1.8}
      className="text-[#222]"
    />
  </button>

  <span
    className="
      flex
      h-full
      flex-1
      items-center
      justify-center
      text-sm
      font-medium
      text-[#222]
    "
  >
    {item.quantity}
  </span>

  <button
    type="button"
onClick={() =>
  updateQuantity(item.id, item.quantity + 1)
}
    className="
      flex
      h-full
      w-7
      shrink-0
      items-center
      justify-center
      text-[#222]
      transition
      hover:bg-[#f5f5f5]
    "
  >
    <Plus
      size={14}
      strokeWidth={1.8}
      className="text-[#222]"
    />
  </button>
</div>


                    {/* PRICE */}

                    <div className="text-right">

                     {item.originalPrice && (
                        <div className="text-sm text-[#555] line-through">
                          ₹
                          {Number(
                           item.originalPrice
                          ).toFixed(2)}
                        </div>
                      )}

                      <div className="text-base text-[#222]">
                        ₹
                        {Number(
                          item.salePrice *
                            item.quantity
                              ).toFixed(2)}
                      </div>

                    </div>

                  </div>

                </div>

              </div>
              ))}

            </div>
          ) : (
            <div className="flex flex-1 items-center justify-center text-[#777]">
              Your cart is empty.
            </div>
          )}

        </div>


        {/* =====================================
            BOTTOM
        ====================================== */}

       {cartItems.length > 0 && (
          <div className="shrink-0 px-5 pb-5">

            {/* PROMO */}

            <button
              type="button"
              className="flex w-full items-center gap-3 border-y border-[#ddd] py-5 text-left text-[#397568]"
            >
              <Tag
                size={18}
                strokeWidth={1.4}
              />

              <span className="text-base">
                Enter a promo code
              </span>
            </button>


            {/* TOTAL */}

            <div className="flex items-center justify-between py-5">

              <span className="text-xl text-[#222]">
                Estimated total
              </span>

              <span className="text-xl text-[#222]">
                ₹{cartTotal.toFixed(2)}
              </span>

            </div>


            {/* VIEW CART */}

            <button
              type="button"
              onClick={() =>
                (window.location.href = "/cart")
              }
              className="w-full rounded-full bg-[#397568] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#2f6258]"
            >
              View Cart
            </button>
        </div>
        )}

      </div>   {/* ← Cart Drawer close */}
   </>,
    document.body
  )}
  </>
  );
}