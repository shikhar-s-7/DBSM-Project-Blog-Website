// PATH: app/blogs/page.tsx  →  All blogs listing (/blogs)

import BlogCard from "@/components/BlogCard";
import { mockBlogs } from "@/lib/mockData";

export default function BlogsPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Blogs</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockBlogs.map((blog) => (
          <BlogCard key={blog.blog_id} blog={blog} />
        ))}
      </div>
    </div>
  );
}