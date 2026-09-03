import Image from "next/image";
import { notFound } from "next/navigation";
import { blogs } from "../../../components/blog/data/blogs"

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F8F6F0] px-4 py-12 md:px-8 lg:px-16">
      <article className="mx-auto max-w-5xl">
        
        {/* IMAGE */}
        <div className="relative mb-8 h-[300px] overflow-hidden rounded-2xl md:h-[500px]">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            priority
            className="object-contain"
          />
        </div>

        {/* DATE / READ TIME */}
        <div className="mb-4 flex items-center gap-2 text-sm text-gray-600">
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>

        {/* TITLE */}
        <h1 className="mb-6 font-serif text-3xl font-semibold leading-tight text-[#003D2B] md:text-5xl">
          {blog.title}
        </h1>

        {/* EXCERPT */}
        <p className="mb-8 text-lg leading-8 text-gray-700">
          {blog.excerpt}
        </p>

        {/* BLOG CONTENT */}
     {/* BLOG CONTENT */}
<div className="max-w-3xl text-gray-700">
  {blog.content?.map((section, index) => (
    <section key={index} className="mb-10">
      {section.heading && (
        <h2 className="mb-4 font-serif text-2xl font-semibold leading-tight text-[#003D2B] md:text-3xl">
          {section.heading}
        </h2>
      )}

      {section.paragraphs?.map((paragraph, paragraphIndex) => (
        <p
          key={paragraphIndex}
          className="mb-5 text-base leading-8 text-gray-700 md:text-lg"
        >
          {paragraph}
        </p>
      ))}
    </section>
  ))}
</div>

      </article>
    </main>
  );
}