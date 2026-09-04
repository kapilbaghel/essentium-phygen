import Image from "next/image";
import { notFound } from "next/navigation";

import { blogs } from "../../../components/blog/data/blogs";
import RecentPosts from "../../../components/blog/RecentPosts";

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F8F6F0]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="bg-[#064E3B]">
        <div className="mx-auto max-w-[1500px] px-4 py-8 md:px-8 lg:px-10 lg:py-10">

    <div className="grid items-stretch overflow-hidden rounded-[28px] bg-[#075B45] shadow-2xl lg:grid-cols-[44%_56%]">

            {/* HERO CONTENT */}
            <div className="px-6 py-8 md:px-10 lg:px-12 lg:py-12">

              <div className="mb-5 flex items-center gap-3 text-sm text-white/70">
                <span>Blog</span>
                <span>/</span>
                <span>Wellness</span>
              </div>

              <div className="mb-6 flex items-center gap-3 text-sm text-white/70">
                <span>{blog.date}</span>
                <span>•</span>
                <span>{blog.readTime}</span>
              </div>

              <h1 className="max-w-2xl font-serif text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl">
                {blog.title}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">
                {blog.excerpt}
              </p>

            </div>

            {/* HERO IMAGE */}
            <div className="relative min-h-[300px] overflow-hidden md:min-h-[400px] lg:min-h-[520px]">

           <Image
  src={blog.detailImage || blog.image}
  alt={blog.title}
  fill
  priority
  sizes="(max-width: 1024px) 100vw, 56vw"
  className="object-contain"
/>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          BLOG CONTENT
      ===================================================== */}

      <section className="bg-[#F4EBC8]">

        <article className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16 lg:px-12">

          {/* CONTENT CONTAINER */}
          <div className="mx-auto max-w-4xl">

            {blog.content?.map((section, index) => (

              <section
                key={index}
                className="mb-12 last:mb-0 md:mb-14"
              >

                {/* =================================================
                    SECTION HEADING
                ================================================= */}

                {section.heading && (
                  <h2 className="mb-5 font-serif text-2xl font-semibold leading-tight text-[#075B45] md:text-3xl lg:text-4xl">
                    {section.heading}
                  </h2>
                )}


                {/* =================================================
                    SECTION PARAGRAPHS
                ================================================= */}

<div className="space-y-5">

  {/* INGREDIENTS TABLE */}
  {section.paragraphs?.includes("Ingredients | Role") ? (
    <>
      {/* Intro paragraph */}
      <p className="mb-6 text-base leading-8 text-black md:text-lg md:leading-9">
        {section.paragraphs[0]}
      </p>

      {/* Table */}
      <div className="w-full overflow-x-auto">
  <table className="w-full border-collapse border border-gray-600 bg-transparent text-sm text-black md:text-base">

    <thead>
      <tr>
        <th className="w-1/2 border border-gray-600 px-3 py-3 text-left font-semibold text-black">
          Ingredients
        </th>

        <th className="w-1/2 border border-gray-600 px-3 py-3 text-left font-semibold text-black">
          Role
        </th>
      </tr>
    </thead>

    <tbody>
      {section.paragraphs
        .filter(
          (paragraph) =>
            paragraph !== "Ingredients | Role" &&
            !paragraph.startsWith(
              "Best ayurvedic medicine for vigour and vitality:"
            )
        )
        .map((paragraph, paragraphIndex) => {
          const [ingredient, role] =
            paragraph.split("|");

          return (
            <tr key={paragraphIndex}>

              <td className="border border-gray-600 px-3 py-3 align-top leading-6 text-black">
                {ingredient?.trim()}
              </td>

              <td className="border border-gray-600 px-3 py-3 align-top leading-6 text-black">
                {role?.trim()}
              </td>

            </tr>
          );
        })}
    </tbody>

  </table>
</div>
    </>
  ) : (
    /* NORMAL CONTENT */
    section.paragraphs?.map(
      (paragraph, paragraphIndex) => {

        const colonIndex =
          paragraph.indexOf(":");

        if (colonIndex === -1) {
          return (
            <p
              key={paragraphIndex}
              className="text-base leading-8 text-black md:text-lg md:leading-9"
            >
              {paragraph}
            </p>
          );
        }

        const beforeColon =
          paragraph.slice(0, colonIndex);

        const afterColon =
          paragraph.slice(colonIndex + 1);

        const match =
          beforeColon.match(
            /^(\d+\.\s*)(.*)$/
          );

        return (
          <p
            key={paragraphIndex}
            className="text-base leading-8 text-black md:text-lg md:leading-9"
          >
            {match && (
              <span>
                {match[1]}
              </span>
            )}

            <strong className="font-semibold text-black">
              {match
                ? match[2]
                : beforeColon}
              :
            </strong>

            {afterColon}
          </p>
        );
      }
    )
  )}

</div>

              </section>

            ))}

          </div>


          {/* =====================================================
              RECENT POSTS
          ===================================================== */}

          <RecentPosts currentSlug={blog.slug} />

        </article>

      </section>

    </main>
  );
}