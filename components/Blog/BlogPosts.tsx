"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useInView } from "framer-motion"
import {
  Search,
  Calendar,
  ChevronRight,
  ChevronLeft,
  Filter,
  ArrowRight,
  Sparkles,
  Clock,
  Eye,
  Heart,
} from "lucide-react"
import axios from "axios"

// Updated Post interface to match database structure
interface Post {
  id: number
  main_image: string
  title: string
  content: string
  images_attachment: string
  tags: string
  created_at: string
  updated_at?: string
  // Computed properties for compatibility with existing design
  img: string
  label: string
  excerpt: string
  date: string
  tags_array: string[]
  slug: string
  read_time?: number
  views?: number
  likes?: number
}

// CSS utility for hiding scrollbars while allowing scrolling
const noScrollbarStyle = `
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Helper function to transform database post to component format
const transformPost = (dbPost: any): Post => {
  const tagsArray = dbPost.tags ? dbPost.tags.split(",").filter((tag: string) => tag.trim()) : []

  // Generate excerpt from content
  const excerpt = dbPost.content.length > 150 ? dbPost.content.substring(0, 150).trim() + "..." : dbPost.content

  // Format date
  const date = new Date(dbPost.created_at).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  // Calculate estimated read time (assuming 200 words per minute)
  const wordCount = dbPost.content.split(" ").length
  const readTime = Math.ceil(wordCount / 200)

  const slug = dbPost.slug

  return {
    id: dbPost.id,
    main_image: dbPost.main_image,
    title: dbPost.title,
    content: dbPost.content,
    images_attachment: dbPost.images_attachment,
    tags: dbPost.tags,
    created_at: dbPost.created_at,
    updated_at: dbPost.updated_at,
    // Mapped properties for existing component compatibility
    img: dbPost.main_image,
    label: dbPost.title,
    excerpt: excerpt,
    date: date,
    tags_array: tagsArray,
    slug: slug,
    read_time: readTime,
    views: Math.floor(Math.random() * 1000) + 100, // Mock data
    likes: Math.floor(Math.random() * 50) + 5, // Mock data
  }
}

// Enhanced PostCard component with better design
const PostCard = ({ post }: { post: Post }) => {
  const [isInView, setIsInView] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const postRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: "0px",
        threshold: 0.2,
      },
    )

    if (postRef.current) {
      observer.observe(postRef.current)
    }

    return () => {
      if (postRef.current) {
        observer.unobserve(postRef.current)
      }
    }
  }, [])

  return (
    <Link href={`/blog/${post.slug}`} className="block">
      <motion.article
        ref={postRef}
        style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0px)" : "translateY(50px)",
          transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.1s",
        }}
        className="group relative bg-white/[0.02] backdrop-blur-sm rounded-2xl overflow-hidden h-full border border-white/[0.08] hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-rose-500/10 cursor-pointer"
      >
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {/* Subtle glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-br from-rose-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10" />

        <div className="relative z-10 h-full flex flex-col">
          {/* Image Section */}
          <div className="relative w-full aspect-[16/10] overflow-hidden">
            <Image
              src={post.img || "/placeholder.svg"}
              alt={`Image for ${post.label}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-all duration-700 group-hover:scale-105"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Tags overlay */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-20">
              {post.tags_array.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs font-medium bg-black/40 backdrop-blur-md text-white rounded-full border border-white/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Like button */}
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setIsLiked(!isLiked)
              }}
              className="absolute top-4 right-4 w-8 h-8 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:bg-black/60 transition-colors z-20"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${isLiked ? "text-rose-500 fill-rose-500" : "text-white"}`}
              />
            </button>

            {/* Read more overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-rose-500/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2 text-white font-medium bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>Lire l'article</span>
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 flex flex-col flex-grow">
            {/* Meta information */}
            <div className="flex items-center justify-between mb-4 text-xs text-white/60">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-rose-400" />
                  <time dateTime={post.created_at}>{post.date}</time>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>{post.read_time} min</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-blue-400" />
                  <span>{post.views}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-400" />
                  <span>{post.likes}</span>
                </div>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-white text-xl font-semibold leading-tight mb-3 line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-rose-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
              {post.label}
            </h3>

            {/* Excerpt */}
            <p className="text-white/70 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">{post.excerpt}</p>

            {/* Footer */}
            <div className="flex items-center justify-end pt-4 border-t border-white/10">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-rose-400 group-hover:text-rose-300 transition-colors">
                <span>Lire plus</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}

interface BlogPostsProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
}

export default function BlogPosts({ searchTerm, setSearchTerm }: BlogPostsProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [activeFilter, setActiveFilter] = useState("All")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const paginationRef = useRef(null)
  const noResultsRef = useRef(null)
  const postsPerPage = 9

  const isPaginationInView = useInView(paginationRef, { once: true, amount: 0.2 })
  const isNoResultsInView = useInView(noResultsRef, { once: true, amount: 0.2 })

  // Fetch posts from database
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api2/")

        // Transform database posts to match component format
        const transformedPosts = response.data.map(transformPost)
        setPosts(transformedPosts)
      } catch (error) {
        console.error("Error fetching posts:", error)
        // Fallback to empty array if API fails
        setPosts([])
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  // Extract unique tags from posts
  const allTags = ["All", ...Array.from(new Set(posts.flatMap((post) => post.tags_array)))]

  // Filter posts based on search term and active filter
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = activeFilter === "All" || post.tags_array.includes(activeFilter)

    return matchesSearch && matchesFilter
  })

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)

  // Get current posts
  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost)

  // Change page
  const paginate = (pageNumber: number) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber)
      // Scroll to top of posts section
      document.getElementById("posts-section")?.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Ensure currentPage is valid when filteredPosts changes
  useEffect(() => {
    const newTotalPages = Math.ceil(filteredPosts.length / postsPerPage)
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(1)
    }
  }, [filteredPosts.length, currentPage, postsPerPage])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, activeFilter])

  // Add the no-scrollbar style to the document
  useEffect(() => {
    const styleElement = document.createElement("style")
    styleElement.textContent = noScrollbarStyle
    document.head.appendChild(styleElement)

    return () => {
      document.head.removeChild(styleElement)
    }
  }, [])

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-rose-500/30 border-t-rose-500 rounded-full animate-spin"></div>
          <p className="text-white/70">Chargement des articles...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Enhanced Filter bar */}
      <section className="relative bg-black/50 backdrop-blur-sm py-6 border-b border-white/10 z-20">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Filter className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-medium">Filtrer par catégorie</span>
          </div>

          {/* Desktop filters - now full width and wrapping */}
          <div className="hidden md:flex flex-wrap items-center justify-center gap-3 flex-grow w-full">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border ${
                  activeFilter === tag
                    ? "bg-gradient-to-r from-rose-500 to-purple-500 text-white border-transparent shadow-lg shadow-rose-500/25"
                    : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:border-white/20"
                } hover:scale-105 transform`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Mobile filter button */}
          <button
            className="md:hidden flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 text-white/80 border border-white/20 hover:bg-white/20 transition-colors"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <span>{activeFilter}</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${isFilterOpen ? "rotate-90" : ""}`} />
          </button>
        </div>

        {/* Mobile filters dropdown - now full width and wrapping */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden container mx-auto px-4 overflow-hidden"
            >
              <div className="py-4 flex flex-wrap gap-3 justify-center">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setActiveFilter(tag)
                      setIsFilterOpen(false)
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                      activeFilter === tag
                        ? "bg-gradient-to-r from-rose-500 to-purple-500 text-white border-transparent"
                        : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:border-white/20"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Blog Posts Grid */}
      <section id="posts-section" className="relative mx-auto px-4 sm:px-6 py-12 md:py-20 w-full max-w-[1400px]">
        {filteredPosts.length > 0 ? (
          <>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
            >
              {currentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </motion.div>

            {/* Enhanced Pagination */}
            {totalPages > 1 && (
              <div className="mt-16 flex justify-center items-center gap-4 px-4">
                <motion.div
                  ref={paginationRef}
                  style={{
                    opacity: isPaginationInView ? 1 : 0,
                    transform: isPaginationInView ? "translateY(0px)" : "translateY(30px)",
                    transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s",
                  }}
                  className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-2 border border-white/10"
                >
                  {/* Previous button */}
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all ${
                      currentPage === 1
                        ? "bg-white/5 text-white/30 cursor-not-allowed"
                        : "bg-gradient-to-br from-rose-500 to-purple-500 text-white hover:shadow-lg hover:shadow-rose-500/25 hover:scale-105"
                    }`}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {/* Page numbers */}
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => {
                      if (
                        totalPages <= 5 ||
                        i === 0 ||
                        i === totalPages - 1 ||
                        (i >= currentPage - 2 && i <= currentPage + 0)
                      ) {
                        return (
                          <button
                            key={i + 1}
                            onClick={() => paginate(i + 1)}
                            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all font-medium ${
                              currentPage === i + 1
                                ? "bg-gradient-to-br from-rose-500 to-purple-500 text-white shadow-lg shadow-rose-500/25 scale-110"
                                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {i + 1}
                          </button>
                        )
                      } else if (
                        (i === 1 && currentPage > 3) ||
                        (i === totalPages - 2 && currentPage < totalPages - 2)
                      ) {
                        return (
                          <span key={i} className="text-white/50 w-8 text-center">
                            ...
                          </span>
                        )
                      }
                      return null
                    })}
                  </div>

                  {/* Next button */}
                  <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all ${
                      currentPage === totalPages
                        ? "bg-white/5 text-white/30 cursor-not-allowed"
                        : "bg-gradient-to-br from-rose-500 to-purple-500 text-white hover:shadow-lg hover:shadow-rose-500/25 hover:scale-105"
                    }`}
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              ref={noResultsRef}
              style={{
                opacity: isNoResultsInView ? 1 : 0,
                transform: isNoResultsInView ? "translateY(0px)" : "translateY(30px)",
                transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1)",
              }}
              className="flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-rose-500/20 to-purple-500/20 flex items-center justify-center mb-6 border border-white/10">
                <Search className="w-12 h-12 text-rose-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">Aucun résultat trouvé</h3>
              <p className="text-white/70 mb-8 text-center max-w-md leading-relaxed">
                Nous n'avons pas trouvé d'articles correspondant à votre recherche. Essayez avec d'autres termes ou
                explorez nos catégories.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("")
                  setActiveFilter("All")
                }}
                className="px-8 py-3 bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white rounded-full transition-all shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105"
              >
                Réinitialiser les filtres
              </button>
            </motion.div>
          </div>
        )}
      </section>
    </>
  )
}
