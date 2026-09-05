"use client";

import Link from "next/link";
import Image from "next/image";

import { blogs } from "./data/blogs";

export default function RecentPosts({ currentSlug }) {

  const recentPosts = blogs
    .filter((blog) => blog.slug !== currentSlug)
    .slice(0, 3);

  return (
    <section className="mt-16 border-t border-[#075B45]/20 pt-10 md:mt-20 md:pt-12">

      {/* HEADING */}
      <div className="mb-7 flex items-center justify-between">

        <h2 className="font-serif text-2xl font-semibold text-[#075B45] md:text-3xl">
          Recent Posts
        </h2>

        <Link
          href="/blog"
          className="text-sm font-medium text-[#075B45] transition-colors hover:text-black md:text-base"
        >
          View All →
        </Link>

      </div>


      {/* POSTS */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

        {recentPosts.map((blog) => (

          <Link
            key={blog.slug}
            href={`/blog/${blog.slug}`}
            className="group block"
          >

            <article className="overflow-hidden rounded-2xl border border-black/5 bg-[#FFFDF6] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

              {/* IMAGE */}
              <div className="relative h-[190px] overflow-hidden">

                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

              </div>


              {/* CONTENT */}
              <div className="p-5">

                {/* DATE */}
                <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">

                  <span>
                    {blog.date}
                  </span>

                  <span>•</span>

                  <span>
                    {blog.readTime}
                  </span>

                </div>


                {/* TITLE */}
                <h3 className="line-clamp-2 font-serif text-lg font-semibold leading-tight text-[#075B45] transition-colors group-hover:text-black">
                  {blog.title}
                </h3>


                {/* EXCERPT */}
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-black/60">
                  {blog.excerpt}
                </p>


                {/* READ MORE */}
                <div className="mt-5 flex items-center justify-between">

                  <span className="text-sm font-semibold text-[#075B45]">
                    Read Article
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8EFD9] text-[#075B45] transition-all duration-300 group-hover:bg-[#075B45] group-hover:text-white">
                    →
                  </span>

                </div>

              </div>

            </article>

          </Link>

        ))}

      </div>

    </section>
  );
}