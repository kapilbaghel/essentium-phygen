"use client";

import { useState } from "react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex h-11 w-[120px] items-center border border-[#aaa]">

      <button
        type="button"
        onClick={() =>
          setQuantity((current) => Math.max(1, current - 1))
        }
        className="flex h-full w-10 items-center justify-center text-lg hover:bg-[#f5f5f5]"
      >
        −
      </button>

      <span className="flex flex-1 items-center justify-center">
        {quantity}
      </span>

      <button
        type="button"
        onClick={() =>
          setQuantity((current) => current + 1)
        }
        className="flex h-full w-10 items-center justify-center text-lg hover:bg-[#f5f5f5]"
      >
        +
      </button>

    </div>
  );
}