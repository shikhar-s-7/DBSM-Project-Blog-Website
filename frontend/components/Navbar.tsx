// PATH: components/Navbar.tsx  →  Shared navbar (imported in app/layout.tsx)

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <BookOpen size={20} className="text-indigo-500" />
          <span className="font-semibold text-gray-900 text-base">BlogSpace</span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm ${pathname === "/" ? "text-indigo-500 font-medium" : "text-gray-600 hover:text-gray-900"}`}
          >
            Home
          </Link>
          <Link
            href="/blogs"
            className={`text-sm ${pathname === "/blogs" ? "text-indigo-500 font-medium" : "text-gray-600 hover:text-gray-900"}`}
          >
            Blogs
          </Link>
          <Link
            href="/login"
            className={`text-sm ${pathname === "/login" ? "text-indigo-500 font-medium" : "text-gray-600 hover:text-gray-900"}`}
          >
            Login
          </Link>
          <Link
            href="/register"
            className="text-sm font-medium bg-indigo-500 text-white px-4 py-1.5 rounded-md hover:bg-indigo-600 transition-colors"
          >
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}