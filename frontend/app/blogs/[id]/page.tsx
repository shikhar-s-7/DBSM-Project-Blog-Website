// PATH: app/blogs/[id]/page.tsx  →  Single blog detail (/blogs/1, /blogs/2, ...)

"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { mockBlogs, mockComments } from "@/lib/mockData";
import { Comment } from "@/lib/types";
import { useState } from "react";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogDetailPage() {
  const params = useParams();
  const blogId = Number(params.id);

  const blog = mockBlogs.find((b) => b.blog_id === blogId);
  const [comments, setComments] = useState<Comment[]>(
    mockComments.filter((c) => c.blog_id === blogId)
  );
  const [commentText, setCommentText] = useState("");

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-gray-500">Blog not found.</p>
        <Link href="/" className="text-indigo-500 text-sm">← Back to Home</Link>
      </div>
    );
  }

  function handlePostComment() {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      comment_id: Date.now(),
      text: commentText.trim(),
      created_at: new Date().toISOString().split("T")[0],
      author: { user_id: 99, username: "you", email: "you@example.com", is_admin: false },
      blog_id: blogId,
    };
    setComments((prev) => [...prev, newComment]);
    setCommentText("");
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6"
      >
        ← Back to Home
      </Link>

      {/* Blog content card */}
      <div className="border border-gray-200 rounded-lg bg-white p-8 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{blog.title}</h1>
        <p className="text-sm text-gray-400 mb-6">
          {blog.author.username} • {formatDate(blog.created_at)}
        </p>
        <hr className="border-gray-200 mb-6" />
        <div className="space-y-4">
          {blog.content.split("\n\n").filter(Boolean).map((para, i) => (
            <p key={i} className="text-sm text-gray-700 leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Comments card */}
      <div className="border border-gray-200 rounded-lg bg-white p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-5">
          Comments ({comments.length})
        </h2>

        {/* Comment list */}
        <div className="space-y-4 mb-8">
          {comments.length === 0 && (
            <p className="text-sm text-gray-400">No comments yet. Be the first!</p>
          )}
          {comments.map((comment) => (
            <div key={comment.comment_id} className="border-l-4 border-indigo-400 pl-4">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm font-semibold text-gray-800">
                  {comment.author.username}
                </span>
                <span className="text-xs text-gray-400">
                  {formatDate(comment.created_at)}
                </span>
              </div>
              <p className="text-sm text-gray-600">{comment.text}</p>
            </div>
          ))}
        </div>

        {/* Leave a comment */}
        <h3 className="text-base font-semibold text-gray-800 mb-3">Leave a Comment</h3>
        <textarea
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Share your thoughts..."
          rows={4}
          className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-indigo-300 focus:ring-1 focus:ring-indigo-200 resize-none mb-3"
        />
        <button
          onClick={handlePostComment}
          disabled={!commentText.trim()}
          className="inline-flex items-center gap-2 bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ✉ Post Comment
        </button>
      </div>
    </div>
  );
}