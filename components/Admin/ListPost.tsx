"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Eye,
  Pencil,
  Trash2,
  ExternalLink,
  Calendar,
  ImageIcon,
  Tag,
  FileText,
  ChevronLeft,
  ChevronRight,
  User,
} from "lucide-react"

interface Post {
  id: number
  main_image: string
  title: string
  content: string
  meta_description: string
  images_attachment: string
  tags: string
  created_at: string
  slug: string
  author: string // Added author field
}

export default function ListPost() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6

  useEffect(() => {
    getPosts()
  }, [])

  function getPosts() {
    setIsLoading(true)
    axios
      .get("http://localhost/devproject/nexjsphpmysql/api2/")
      .then((response) => {
        setPosts(response.data)
        setIsLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching posts:", error)
        setIsLoading(false)
      })
  }

  const deletePost = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette publication ?")) {
      axios
        .delete(`http://localhost/devproject/nexjsphpmysql/api2/?id=${id}`)
        .then(() => {
          getPosts()
          // Reset to first page if current page becomes empty
          const newTotalPages = Math.ceil((posts.length - 1) / postsPerPage)
          if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(newTotalPages)
          }
        })
        .catch((error) => {
          console.error("Error deleting post:", error)
        })
    }
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + "..."
  }

  // Pagination calculations
  const totalPages = Math.ceil(posts.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const endIndex = startIndex + postsPerPage
  const currentPosts = posts.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const goToPrevious = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1)
    }
  }

  const goToNext = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-black"></div>
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gradient-to-br from-pink-950/30 to-purple-950/30 rounded-xl p-6 animate-pulse">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-pink-500/20 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-pink-500/20 rounded mb-2"></div>
                    <div className="h-3 bg-pink-500/10 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="h-3 bg-pink-500/10 rounded"></div>
                  <div className="h-3 bg-pink-500/10 rounded w-4/5"></div>
                </div>
                <div className="flex gap-2">
                  <div className="h-8 bg-pink-500/20 rounded w-16"></div>
                  <div className="h-8 bg-pink-500/20 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-black"></div>
        <div className="relative z-10 flex flex-col items-center justify-center py-16 px-6">
          <div className="w-24 h-24 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full flex items-center justify-center mb-6">
            <FileText className="w-12 h-12 text-pink-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Aucune publication trouvée</h3>
          <p className="text-gray-400 text-center mb-6">Commencez par créer votre première publication</p>
          <Link
            href="/admin/posts/create"
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 rounded-full font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
          >
            Créer la première publication
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-black"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Posts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
          {currentPosts.map((post) => (
            <div
              key={post.id}
              className="group bg-gradient-to-br from-pink-950/30 to-purple-950/30 backdrop-blur-sm rounded-xl border border-pink-500/20 hover:border-pink-400/40 transition-all duration-300 hover:shadow-xl hover:shadow-pink-900/20 overflow-hidden"
            >
              {/* Header with Image and Title */}
              <div className="relative">
                {post.main_image && post.main_image.trim() ? (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.main_image || "/placeholder.svg"}
                      alt="Image principale de la publication"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 bg-pink-600/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        #{post.id}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="h-32 bg-gradient-to-br from-pink-900/20 to-purple-900/20 flex items-center justify-center relative">
                    <div className="text-center">
                      <ImageIcon className="w-8 h-8 text-pink-400/50 mx-auto mb-2" />
                      <span className="text-xs text-gray-500">Pas d'image</span>
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 bg-pink-600/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        #{post.id}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                    {post.title || "Publication sans titre"}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {post.created_at ? new Date(post.created_at).toLocaleDateString("fr-FR") : "N/A"}
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3" />
                      <span className="text-pink-300 font-medium">{post.author || "PixLab"}</span>
                    </div>
                  </div>
                </div>

                {/* Meta Description */}
                {post.meta_description && (
                  <div className="mb-4">
                    <div className="text-xs text-gray-500 mb-1">Description Meta :</div>
                    <p className="text-gray-400 text-xs leading-relaxed">{truncateText(post.meta_description, 80)}</p>
                    {post.meta_description.length > 80 && (
                      <Link
                        href={`/admin/posts/edit/${post.id}`}
                        className="inline-flex items-center gap-1 text-pink-400 hover:text-pink-300 text-xs mt-1 transition-colors"
                      >
                        Voir plus <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                )}

                {/* Tags */}
                {post.tags && post.tags.trim() && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {post.tags
                        .split(",")
                        .slice(0, 3)
                        .map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-blue-950/50 text-blue-300 text-xs rounded-full"
                          >
                            <Tag className="w-2 h-2" />
                            {tag.trim()}
                          </span>
                        ))}
                      {post.tags.split(",").length > 3 && (
                        <span className="px-2 py-1 bg-gray-800/50 text-gray-400 text-xs rounded-full">
                          +{post.tags.split(",").length - 3} autres
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Attachments */}
                {post.images_attachment && post.images_attachment.trim() && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <ImageIcon className="w-3 h-3" />
                      {post.images_attachment.split(",").length} pièce
                      {post.images_attachment.split(",").length !== 1 ? "s" : ""} jointe
                      {post.images_attachment.split(",").length !== 1 ? "s" : ""}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-pink-500/10">
                  <div className="flex gap-2">
                    <Link
                      href={`/blog/${post.slug || "sans-titre"}`}
                      className="flex items-center gap-2 px-3 py-2 bg-green-950/50 hover:bg-green-900/50 text-green-300 rounded-lg transition-colors text-xs font-medium"
                      title="Voir la publication"
                    >
                      <Eye className="w-3 h-3" />
                      Voir
                    </Link>
                    <Link
                      href={`/admin/posts/edit/${post.id}`}
                      className="flex items-center gap-2 px-3 py-2 bg-purple-950/50 hover:bg-purple-900/50 text-purple-300 rounded-lg transition-colors text-xs font-medium"
                      title="Modifier la publication"
                    >
                      <Pencil className="w-3 h-3" />
                      Modifier
                    </Link>
                  </div>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="flex items-center gap-2 px-3 py-2 bg-red-950/50 hover:bg-red-900/50 text-red-300 rounded-lg transition-colors text-xs font-medium"
                    title="Supprimer la publication"
                  >
                    <Trash2 className="w-3 h-3" />
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 p-6">
            <button
              onClick={goToPrevious}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-4 py-2 bg-pink-950/50 hover:bg-pink-900/50 disabled:bg-gray-800/50 disabled:text-gray-500 text-pink-300 rounded-lg transition-colors disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Précédent
            </button>

            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                    currentPage === page
                      ? "bg-gradient-to-r from-pink-500 to-pink-700 text-white shadow-lg shadow-pink-500/30"
                      : "bg-pink-950/30 hover:bg-pink-900/50 text-pink-300"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={goToNext}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-4 py-2 bg-pink-950/50 hover:bg-pink-900/50 disabled:bg-gray-800/50 disabled:text-gray-500 text-pink-300 rounded-lg transition-colors disabled:cursor-not-allowed"
            >
              Suivant
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Posts info */}
        {posts.length > 0 && (
          <div className="text-center text-gray-400 text-sm pb-6">
            Affichage de {startIndex + 1}-{Math.min(endIndex, posts.length)} sur {posts.length} publication
            {posts.length !== 1 ? "s" : ""}
          </div>
        )}
      </div>
    </div>
  )
}
