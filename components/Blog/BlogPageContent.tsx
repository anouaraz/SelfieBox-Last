"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Calendar,
  Tag,
  Clock,
  User,
  ArrowRight,
  Share2,
  Bookmark,
  Quote,
  Coffee,
  MessageCircle,
  ChevronUp,
} from "lucide-react"
import axios from "axios"
import { Eye, Sparkles, Heart } from "lucide-react"

interface Post {
  id: number
  main_image: string
  title: string
  content: string
  meta_description: string
  images_attachment: string
  tags: string
  slug: string
  author: string
  created_at: string
  updated_at?: string
}

interface BlogPageContentProps {
  post: Post
}

export default function BlogPageContent({ post }: BlogPageContentProps) {
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [readingProgress, setReadingProgress] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const fetchRelatedPosts = async () => {
      try {
        const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api2/")
        if (response.data && Array.isArray(response.data)) {
          const otherPosts = response.data
            .filter((p: Post) => p.id !== post.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
          setRelatedPosts(otherPosts)
        }
      } catch (error) {
        console.error("Error fetching related posts:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRelatedPosts()
  }, [post.id])

  // Reading progress and scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setReadingProgress(progress)
      setShowScrollTop(scrollTop > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const estimateReadingTime = (content: string) => {
    const wordsPerMinute = 200
    const wordCount = content.split(" ").length
    return Math.ceil(wordCount / wordsPerMinute)
  }

  const contentParagraphs = post.content.split("\n").filter((p) => p.trim().length > 0)
  const imageUrls = post.images_attachment ? post.images_attachment.split(",").filter((url) => url.trim()) : []

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-black relative">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white/10 z-50">
        <div
          className="h-full bg-gradient-to-r from-rose-500 to-purple-500 transition-all duration-300"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-rose-500 to-purple-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 transition-all duration-300 hover:scale-110 z-40"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Header - Enhanced */}
      <header className="relative h-screen overflow-hidden">
        {post.main_image && (
          <div className="absolute inset-0">
            <Image
              src={post.main_image || "/placeholder.svg"}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20"></div>
            {/* Subtle overlay pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 via-transparent to-purple-500/10"></div>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 z-10 p-6 md:p-12 pb-20">
          <div className="w-[85%] mx-auto max-w-6xl">
            {/* Author info */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white font-medium">{post.author || "SelfieBox"}</p>
                <p className="text-white/60 text-sm">Auteur</p>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
              {post.title}
            </h1>

            {/* Enhanced meta info */}
            <div className="flex flex-wrap items-center gap-6 text-white/80 mb-8">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Calendar className="w-4 h-4 text-rose-400" />
                <time dateTime={post.created_at} className="text-sm">
                  {formatDate(post.created_at)}
                </time>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Clock className="w-4 h-4 text-purple-400" />
                <span className="text-sm">{estimateReadingTime(post.content)} min de lecture</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Coffee className="w-4 h-4 text-amber-400" />
                <span className="text-sm">Avec un café</span>
              </div>
            </div>

            {/* Tags */}
            {post.tags && (
              <div className="flex flex-wrap gap-3">
                {post.tags.split(",").map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-500/20 to-purple-500/20 backdrop-blur-sm text-white border border-white/20 text-sm rounded-full font-medium hover:from-rose-500/30 hover:to-purple-500/30 transition-all duration-300"
                  >
                    <Tag className="w-3 h-3" />
                    {tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Enhanced Main Content */}
      <main className="relative bg-black">
        {/* Floating Action Bar */}
        <div className="sticky top-20 z-30 flex justify-center mb-8">
          <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-lg">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                isLiked
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/25"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              <span className="text-sm font-medium">J'aime</span>
            </button>

            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                isBookmarked
                  ? "bg-purple-500 text-white shadow-lg shadow-purple-500/25"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
              <span className="text-sm font-medium">Sauvegarder</span>
            </button>

            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white/70 hover:bg-white/20 rounded-full transition-all duration-300">
              <Share2 className="w-4 h-4" />
              <span className="text-sm font-medium">Partager</span>
            </button>
          </div>
        </div>

        <div className="w-[85%] mx-auto max-w-4xl pb-20">
          {/* Article Content */}
          <article className="prose prose-lg prose-invert max-w-none">
            {/* Drop cap for first paragraph */}
            {contentParagraphs.map((paragraph, index) => {
              if (index === 0) {
                return (
                  <div key={index} className="relative mb-8">
                    <p className="text-white/90 text-xl leading-relaxed first-letter:text-7xl first-letter:font-bold first-letter:text-transparent first-letter:bg-gradient-to-br first-letter:from-rose-400 first-letter:to-purple-400 first-letter:bg-clip-text first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                      {paragraph}
                    </p>
                  </div>
                )
              }

              // Add quote styling for paragraphs that start with quotes
              if (paragraph.startsWith('"') || paragraph.startsWith("«")) {
                return (
                  <blockquote
                    key={index}
                    className="relative my-12 p-8 bg-gradient-to-br from-white/5 to-white/10 rounded-2xl border border-white/10"
                  >
                    <Quote className="absolute top-4 left-4 w-8 h-8 text-rose-400/50" />
                    <p className="text-white/90 text-xl leading-relaxed italic pl-8 mb-0">{paragraph}</p>
                  </blockquote>
                )
              }

              // Insert images between paragraphs with creative layouts
              const imageIndex = Math.floor(index / 3) - 1
              const shouldShowImage = imageIndex >= 0 && imageIndex < imageUrls.length && (index + 1) % 3 === 0

              return (
                <div key={index}>
                  <div className="mb-8">
                    <p className="text-white/80 text-lg leading-relaxed hover:text-white/90 transition-colors duration-300">
                      {paragraph}
                    </p>
                  </div>

                  {shouldShowImage && (
                    <div className="my-16">
                      {/* Creative Image Layout Variations */}
                      {imageIndex % 4 === 0 && (
                        // Full Width Cinematic Layout
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.8 }}
                          viewport={{ once: true }}
                          className="relative group overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500/10 to-purple-500/10 p-1"
                        >
                          <div className="relative h-[60vh] overflow-hidden rounded-3xl">
                            <Image
                              src={imageUrls[imageIndex] || "/placeholder.svg"}
                              alt={`Image ${imageIndex + 1}`}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                            {/* Floating Caption */}
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3, duration: 0.6 }}
                              className="absolute bottom-6 left-6 right-6"
                            >
                              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                                <p className="text-white font-medium">Image {imageIndex + 1}</p>
                                <p className="text-white/70 text-sm mt-1">Illustration de l'article</p>
                              </div>
                            </motion.div>

                            {/* Decorative Elements */}
                            <div className="absolute top-6 right-6 w-12 h-12 bg-gradient-to-br from-rose-500 to-purple-500 rounded-full flex items-center justify-center opacity-80">
                              <Eye className="w-6 h-6 text-white" />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {imageIndex % 4 === 1 && (
                        // Split Layout with Text Overlay
                        <motion.div
                          initial={{ opacity: 0, x: -50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.8 }}
                          viewport={{ once: true }}
                          className="grid md:grid-cols-2 gap-8 items-center"
                        >
                          <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 to-purple-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                            <div className="relative h-80 overflow-hidden rounded-2xl">
                              <Image
                                src={imageUrls[imageIndex] || "/placeholder.svg"}
                                alt={`Image ${imageIndex + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                              />
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-purple-500 rounded-lg flex items-center justify-center">
                                <Sparkles className="w-4 h-4 text-white" />
                              </div>
                              <h3 className="text-xl font-semibold text-white">Focus Image</h3>
                            </div>
                            <p className="text-white/70 leading-relaxed">
                              Cette image illustre parfaitement les concepts abordés dans cette section de l'article,
                              offrant une perspective visuelle enrichissante.
                            </p>
                            <div className="flex items-center gap-4 text-sm text-white/60">
                              <span className="flex items-center gap-1">
                                <Eye className="w-4 h-4 text-blue-400" />
                                Image {imageIndex + 1}
                              </span>
                              <span className="flex items-center gap-1">
                                <Heart className="w-4 h-4 text-rose-400" />
                                Illustration
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {imageIndex % 4 === 2 && (
                        // Polaroid Style Layout
                        <motion.div
                          initial={{ opacity: 0, rotate: -5 }}
                          whileInView={{ opacity: 1, rotate: 0 }}
                          transition={{ duration: 0.8 }}
                          viewport={{ once: true }}
                          className="flex justify-center"
                        >
                          <div className="relative group max-w-md">
                            {/* Polaroid Frame */}
                            <div className="bg-white p-4 pb-16 rounded-lg shadow-2xl transform hover:rotate-1 transition-transform duration-300">
                              <div className="relative h-64 overflow-hidden rounded">
                                <Image
                                  src={imageUrls[imageIndex] || "/placeholder.svg"}
                                  alt={`Image ${imageIndex + 1}`}
                                  fill
                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                              </div>

                              {/* Polaroid Caption */}
                              <div className="mt-4 text-center">
                                <p className="text-gray-800 font-handwriting text-lg">Image {imageIndex + 1}</p>
                                <p className="text-gray-600 text-sm mt-1">Captured moment</p>
                              </div>
                            </div>

                            {/* Decorative tape */}
                            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-16 h-8 bg-gradient-to-r from-amber-200 to-amber-300 opacity-80 rounded-sm rotate-12"></div>
                          </div>
                        </motion.div>
                      )}

                      {imageIndex % 4 === 3 && (
                        // Hexagonal Mosaic Layout
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.8 }}
                          viewport={{ once: true }}
                          className="relative"
                        >
                          <div className="flex justify-center">
                            <div className="relative group">
                              {/* Hexagonal Clip Path */}
                              <div
                                className="w-80 h-80 relative overflow-hidden"
                                style={{
                                  clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                                }}
                              >
                                <Image
                                  src={imageUrls[imageIndex] || "/placeholder.svg"}
                                  alt={`Image ${imageIndex + 1}`}
                                  fill
                                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-purple-500/20 group-hover:opacity-0 transition-opacity duration-500" />
                              </div>

                              {/* Floating Elements */}
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                                className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-rose-500 to-purple-500 rounded-full opacity-60"
                              />
                              <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                                className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-60"
                              />
                            </div>
                          </div>

                          {/* Caption Below */}
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="text-center mt-6"
                          >
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
                              <Sparkles className="w-4 h-4 text-rose-400" />
                              <span className="text-white/80 text-sm">Image {imageIndex + 1} - Vue artistique</span>
                            </div>
                          </motion.div>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </article>

          <div className="flex items-center justify-center gap-8 mt-16 pt-8 border-t border-white/10">
            <div className="flex items-center gap-2 text-white/60">
              <Eye className="w-5 h-5 text-blue-400" />
              <span>239 vues</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <Heart className="w-5 h-5 text-rose-400" />
              <span>20 j'aime</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <MessageCircle className="w-5 h-5 text-purple-400" />
              <span>8 commentaires</span>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 p-8 bg-gradient-to-br from-rose-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl border border-white/10 text-center">
            <Sparkles className="w-12 h-12 text-rose-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-white mb-4">Vous avez aimé cet article ?</h3>
            <p className="text-white/70 mb-6 max-w-md mx-auto">
              Partagez-le avec vos amis et découvrez d'autres contenus passionnants sur notre blog.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-rose-500 to-purple-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-rose-500/25 transition-all duration-300 hover:scale-105">
                Partager l'article
              </button>
              <Link
                href="/blog"
                className="px-6 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                Voir plus d'articles
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Enhanced Related Articles Section */}
      <section className="relative bg-gradient-to-b from-black via-gray-900/30 to-black py-20">
        <div className="w-[85%] mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-500/20 to-purple-500/20 rounded-full border border-white/20 mb-6">
              <Sparkles className="w-5 h-5 text-rose-400" />
              <span className="text-white font-medium">À découvrir</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-gradient-to-r from-white via-white to-white/80 bg-clip-text">
              Articles similaires
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Continuez votre exploration avec ces articles soigneusement sélectionnés
            </p>
          </div>

          {isLoading ? (
            /* Enhanced Loading State */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/10">
                    <div className="bg-gradient-to-br from-gray-700/50 to-gray-800/50 h-64"></div>
                    <div className="p-6 space-y-4">
                      <div className="h-6 bg-gradient-to-r from-gray-700/50 to-gray-600/50 rounded w-3/4"></div>
                      <div className="h-4 bg-gradient-to-r from-gray-700/30 to-gray-600/30 rounded w-1/2"></div>
                      <div className="flex gap-2">
                        <div className="h-6 bg-gradient-to-r from-rose-500/20 to-purple-500/20 rounded-full w-16"></div>
                        <div className="h-6 bg-gradient-to-r from-rose-500/20 to-purple-500/20 rounded-full w-20"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : relatedPosts.length > 0 ? (
            <>
              {/* Enhanced Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {relatedPosts.map((relatedPost, index) => (
                  <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="group">
                    <article className="bg-white/[0.02] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-rose-500/10 h-full">
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={relatedPost.main_image || "/placeholder.svg?height=256&width=400"}
                          alt={relatedPost.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                        {/* Article number */}
                        <div className="absolute top-4 left-4 w-8 h-8 bg-gradient-to-br from-rose-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-white font-bold text-xl mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-rose-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300 line-clamp-2 leading-tight">
                          {relatedPost.title}
                        </h3>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-sm text-white/60 mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-rose-400" />
                            <time dateTime={relatedPost.created_at}>{formatDate(relatedPost.created_at)}</time>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-purple-400" />
                            <span>{estimateReadingTime(relatedPost.content)} min</span>
                          </div>
                        </div>

                        {/* Tags */}
                        {relatedPost.tags && (
                          <div className="flex flex-wrap gap-2 mb-6">
                            {relatedPost.tags
                              .split(",")
                              .slice(0, 2)
                              .map((tag, tagIndex) => (
                                <span
                                  key={tagIndex}
                                  className="px-3 py-1 bg-gradient-to-r from-rose-500/20 to-purple-500/20 text-white text-xs rounded-full border border-white/20"
                                >
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        )}

                        {/* Read More */}
                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/10">
                          <span className="text-rose-400 font-medium group-hover:text-rose-300 transition-colors">
                            Lire l'article
                          </span>
                          <ArrowRight className="w-5 h-5 text-rose-400 group-hover:text-rose-300 group-hover:translate-x-1 transition-all duration-300" />
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>

              {/* Enhanced View All Button */}
              <div className="text-center">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500/20 to-purple-500/20 hover:from-rose-500/30 hover:to-purple-500/30 text-white font-semibold rounded-full border border-white/20 hover:border-white/30 transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/25 hover:scale-105"
                >
                  Découvrir tous les articles
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </>
          ) : (
            /* Enhanced No Articles State */
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gradient-to-br from-rose-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10">
                <Sparkles className="w-10 h-10 text-rose-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Aucun autre article disponible</h3>
              <p className="text-white/60 text-lg mb-8">Revenez bientôt pour découvrir de nouveaux contenus !</p>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-500 to-purple-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-rose-500/25 transition-all duration-300 hover:scale-105"
              >
                Retour au blog
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
