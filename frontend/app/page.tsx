// PATH: app/page.tsx  →  Home page (/)

import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import { mockBlogs } from "@/lib/mockData";

export default function HomePage() {
  const latestBlogs = mockBlogs.slice(0, 6);

  return (
    <>
      {/* Hero — light blue/purple gradient matching the screenshot */}
      <section className="bg-gradient-to-b from-indigo-100 via-indigo-50 to-white py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Read. Write. Share.
        </h1>
        <p className="text-gray-500 text-base mb-8 max-w-md mx-auto">
          Join our community of writers and readers. Share your thoughts and
          discover amazing content.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1 bg-indigo-500 text-white text-sm font-medium px-5 py-2.5 rounded-md hover:bg-indigo-600 transition-colors"
          >
            Start Reading →
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center border border-indigo-400 text-indigo-500 text-sm font-medium px-5 py-2.5 rounded-md hover:bg-indigo-50 transition-colors"
          >
            Write a Blog
          </Link>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Blogs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {latestBlogs.map((blog) => (
            <BlogCard key={blog.blog_id} blog={blog} />
          ))}
        </div>
      </section>
    </>
  );
}