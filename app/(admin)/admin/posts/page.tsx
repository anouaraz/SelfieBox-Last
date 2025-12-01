"use client"

import { Suspense } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import ListPost from "@/components/Admin/ListPost"

export default function PostsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-black"></div>

      {/* Header */}
      <div className="relative z-10 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            {/* Title */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-pink-200 to-purple-300 bg-clip-text text-transparent mb-2">
                Publications SelfieBox
              </h1>
              <p className="text-gray-400 text-lg">Gérez votre contenu facilement</p>
            </div>

            {/* Create Button */}
            <Link
              href="/admin/posts/create"
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              Créer une publication
            </Link>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="relative z-10">
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-96">
              <div className="text-center">
                <div className="w-8 h-8 border-4 border-pink-400/30 border-t-pink-400 rounded-full animate-spin mx-auto mb-4"></div>
                <span className="text-pink-300 font-medium">Chargement des publications...</span>
              </div>
            </div>
          }
        >
          <ListPost />
        </Suspense>
      </div>
    </div>
  )
}
