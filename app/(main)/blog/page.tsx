"use client"

import { useState } from "react"
import BlogHero from "@/components/Blog/BlogHero"
import BlogPosts from "@/components/Blog/BlogPosts"

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="relative overflow-hidden bg-black">
      <BlogHero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <BlogPosts searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
    </div>
  )
}
