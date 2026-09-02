"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-2 pb-16">

      {/* PREVIOUS */}

      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-md
          border
          border-[#CFE0D5]
          bg-white
          text-[#075B3A]
          transition-all
          duration-200
          hover:border-[#075B3A]
          hover:bg-[#F3F9ED]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
        aria-label="Previous page"
      >
        <ChevronLeft size={17} />
      </button>


      {/* PAGE NUMBERS */}

      {Array.from({ length: totalPages }, (_, index) => {
        const pageNumber = index + 1;

        return (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            className={`
              flex
              h-10
              min-w-10
              items-center
              justify-center
              rounded-md
              border
              px-3
              text-sm
              font-medium
              transition-all
              duration-200
              ${
                currentPage === pageNumber
                  ? "border-[#075B3A] bg-[#075B3A] text-white"
                  : "border-[#CFE0D5] bg-white text-[#075B3A] hover:border-[#075B3A] hover:bg-[#F3F9ED]"
              }
            `}
          >
            {pageNumber}
          </button>
        );
      })}


      {/* NEXT */}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-md
          border
          border-[#CFE0D5]
          bg-white
          text-[#075B3A]
          transition-all
          duration-200
          hover:border-[#075B3A]
          hover:bg-[#F3F9ED]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
        aria-label="Next page"
      >
        <ChevronRight size={17} />
      </button>

    </div>
  );
}