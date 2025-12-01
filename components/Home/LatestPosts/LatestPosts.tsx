"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import axios from "axios"

interface Post {
  id: number
  main_image: string
  title: string
  content: string
  metaDescription: string
  images_attachment: string
  tags: string
  slug: string
  created_at: string
}

const LatestPosts = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
    margin: "0px 0px -100px 0px",
  })
  const [isMobile, setIsMobile] = useState(false)
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < 768)

      const handleResize = () => {
        setIsMobile(window.innerWidth < 768)
      }

      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Fetch posts from database
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true)
        const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api2/")

        if (response.data && Array.isArray(response.data)) {
          // Sort by created_at date (most recent first) and take only 4 posts
          const sortedPosts = response.data
            .sort((a: Post, b: Post) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
            .slice(0, 4)

          setPosts(sortedPosts)
        }
      } catch (error) {
        console.error("Error fetching posts:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPosts()
  }, [])

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  // Truncate content for preview
  const truncateContent = (content: string, maxLength = 100) => {
    if (content.length <= maxLength) return content
    return content.substring(0, maxLength).trim() + "..."
  }

  if (isLoading) {
    return (
      <section ref={ref} className="relative mx-auto sm:px-0 md:px-0 py-8 md:py-16 w-[90%] z-50">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-white text-center text-3xl md:text-3xl font-medium mb-6"
        >
          Nouveautés et articles récents
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 md:pt-12 md:gap-14">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="flex flex-col md:flex-row items-center gap-6 animate-pulse">
              <div className="w-full md:w-[300px] h-[225px] bg-gray-700/50 rounded-tl-[60px] rounded-br-[60px]"></div>
              <div className="flex flex-col gap-3 flex-1">
                <div className="h-6 bg-gray-700/50 rounded w-3/4"></div>
                <div className="h-4 bg-gray-700/30 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (posts.length === 0) {
    return (
      <section ref={ref} className="relative mx-auto sm:px-0 md:px-0 py-8 md:py-16 w-[90%] z-50">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-white text-center text-3xl md:text-3xl font-medium mb-6"
        >
          Nouveautés et articles récents
        </motion.h2>

        <div className="text-center py-12">
          <p className="text-white/70 text-lg mb-4">Aucun article disponible pour le moment</p>
          <Link href="/admin/posts/create">
            <span className="text-pink-500 hover:text-pink-400 transition-colors">Créer le premier article</span>
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} className="relative mx-auto sm:px-0 md:px-0 py-8 md:py-16 w-[90%] z-50">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="text-white text-center text-3xl md:text-3xl font-medium mb-6"
      >
        Nouveautés et articles récents
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 md:pt-12 md:gap-14">
        {posts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.6,
              delay: isMobile ? index * 0.05 : index * 0.1,
            }}
            className="flex flex-col md:flex-row items-center gap-6"
          >
            <Link href={`/blog/${post.slug}`} className="block w-full md:w-[300px] flex-shrink-0">
              <div className="relative w-full md:w-[300px] h-[225px] overflow-hidden group cursor-pointer">
                <Image
                  src={post.main_image || "/placeholder.svg?height=225&width=300"}
                  alt={`Image for ${post.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  priority={index < 2} // Only prioritize first 2 images
                  className="rounded-tl-[60px] rounded-br-[60px] object-cover"
                  quality={90}
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    e.currentTarget.src = "/placeholder.svg?height=225&width=300"
                  }}
                />
                <div
                  className="absolute inset-0 rounded-tl-[60px] rounded-br-[60px] bg-pink-500/40 
                  opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out
                  flex items-center justify-center"
                >
                  <span className="text-white font-medium text-5xl">...</span>
                </div>
              </div>
            </Link>
            <div className="flex flex-col gap-3 flex-1">
              <Link href={`/blog/${post.slug}`}>
                <h3 className="text-white text-lg xl:text-xl font-medium hover:text-pink-500/80 cursor-pointer transition-colors">
                  {post.title}
                </h3>
              </Link>
              <p className="text-white/70 text-sm">
                {post.tags
                  ? post.tags
                      .split(",")
                      .map((tag) => tag.trim())
                      .join(", ")
                  : "Non catégorisé"}{" "}
                / <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
              </p>
              {/* Optional: Add content preview */}
              {post.metaDescription && (
                <p className="text-white/60 text-sm leading-relaxed">{truncateContent(post.metaDescription, 120)}</p>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* "Learn More" Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 text-center"
      >
        <Link href="/blog">
          <p className="sm:text-[12px] md:text-sm mb-[0.2rem] uppercase flex items-center justify-end gap-2 text-pink-500 hover:text-pink-400 transition-colors">
            Learn More <ArrowRight className="w-3 h-3" />
          </p>
        </Link>
      </motion.div>
    </section>
  )
}

export default LatestPosts
