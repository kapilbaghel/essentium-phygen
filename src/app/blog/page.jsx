import BlogPage from "@/components/blog/BlogPage";

export default async function Blog() {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return <BlogPage />;
}