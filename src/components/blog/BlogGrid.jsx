"use client";

import { motion } from "motion/react";
import BlogCard from "./BlogCard";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function BlogGrid({ blogs }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="
        grid
        grid-cols-1
        gap-x-6
        gap-y-7
        sm:grid-cols-2
        lg:grid-cols-2
      "
    >
      {blogs.map((blog) => (
        <motion.div
          key={blog.id}
          variants={cardVariants}
        >
          <BlogCard blog={blog} />
        </motion.div>
      ))}
    </motion.div>
  );
}