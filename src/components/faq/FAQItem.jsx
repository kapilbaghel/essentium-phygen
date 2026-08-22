"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";

export default function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.article
      variants={{
        hidden: {
          opacity: 0,
          y: 25,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      whileHover={{
        y: -2,
      }}
      className={`
        group
        overflow-hidden
        rounded-2xl
        border
        bg-white
        transition-all
        duration-300
        ${
          isOpen
            ? "border-[var(--essentium-green)]/30 shadow-[0_12px_35px_rgba(7,91,58,0.10)]"
            : "border-[#dfeae2] shadow-[0_5px_20px_rgba(7,91,58,0.04)] hover:border-[#bcd6c3] hover:shadow-[0_10px_30px_rgba(7,91,58,0.08)]"
        }
      `}
    >
      {/* QUESTION BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="
          relative
          flex
          w-full
          items-center
          justify-between
          gap-5
          px-5
          py-5
          text-left
          sm:px-6
        "
      >
        {/* ACTIVE ACCENT */}
        <motion.span
          initial={false}
          animate={{
            scaleY: isOpen ? 1 : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="
            absolute
            left-0
            top-0
            h-full
            w-[3px]
            origin-top
            rounded-r-full
            bg-[var(--essentium-green)]
          "
        />

        {/* QUESTION */}
        <span
          className={`
            text-sm
            font-medium
            transition-colors
            duration-300
            sm:text-base
            ${
              isOpen
                ? "text-[var(--essentium-green)]"
                : "text-[var(--essentium-text)]"
            }
          `}
        >
          {question}
        </span>

        {/* PLUS ICON */}
        <motion.span
          animate={{
            rotate: isOpen ? 45 : 0,
            scale: isOpen ? 1.05 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 20,
          }}
          className={`
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full
            transition-colors
            duration-300
            ${
              isOpen
                ? "bg-[var(--essentium-green)] text-white"
                : "bg-[var(--essentium-green-light)] text-[var(--essentium-green)] group-hover:bg-[#dcefdF]"
            }
          `}
        >
          <Plus size={17} strokeWidth={1.8} />
        </motion.span>
      </button>

      {/* ANSWER */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              height: {
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              },
              opacity: {
                duration: 0.25,
                ease: "easeOut",
              },
            }}
          >
            <div className="border-t border-[#e5eee7] bg-[var(--essentium-green-light)]/45 px-5 pb-6 pt-4 sm:px-6">
              <motion.p
                initial={{
                  opacity: 0,
                  y: 8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.3,
                  delay: 0.08,
                }}
                className="
                  max-w-3xl
                  text-sm
                  leading-7
                  text-gray-600
                "
              >
                {answer}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}