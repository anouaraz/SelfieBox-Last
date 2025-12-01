"use client"
import Link from "next/link"
import { Plus } from "lucide-react"
import WriterListPost from "@/components/Writter/WritterListPost"


export default function WriterPostsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-black"></div>

      {/* Header */}
      <div className="relative z-10 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            {/* Title */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent mb-2">
                All Posts
              </h1>
              <p className="text-slate-400 text-lg">View all posts - edit only your own</p>
            </div>

            {/* Create Button */}
            <Link
              href="/writer/posts/create"
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              Write New Post
            </Link>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="relative z-10">
        <WriterListPost />
      </div>
    </div>
  )
}
