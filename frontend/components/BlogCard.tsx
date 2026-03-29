// PATH: components/BlogCard.tsx  →  Reusable blog card (used in home + blogs pages)

import Link from "next/link";
import { Blog } from "@/lib/types";

interface BlogCardProps {
  blog: Blog;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <article className="border border-gray-200 rounded-lg p-5 bg-white hover:shadow-sm transition-shadow">
      <h2 className="font-semibold text-gray-900 text-base mb-1">{blog.title}</h2>

      <p className="text-xs text-gray-400 mb-3">
        {blog.author.username} • {formatDate(blog.created_at)}
      </p>

      <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-4">
        {blog.content}
      </p>

      <Link
        href={`/blogs/${blog.blog_id}`}
        className="text-sm text-indigo-500 hover:text-indigo-700 font-medium"
      >
        Read More →
      </Link>
    </article>
  );
}