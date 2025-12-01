"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import axios from "axios"
import { Edit, Trash2, Eye, Calendar, Search, MoreVertical, ExternalLink, Clock, FileText, Lock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface Post {
  id: number
  title: string
  content: string
  author: string
  created_at: string
  updated_at: string
  slug: string
  main_image: string
  meta_description: string
  tags: string
}

export default function WriterListPost() {
  const [posts, setPosts] = useState<Post[]>([])
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentUser, setCurrentUser] = useState<{ name: string } | null>(null)
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchCurrentUser()
    fetchPosts()
  }, [])

  useEffect(() => {
    filterPosts()
  }, [posts, searchTerm])

  const fetchCurrentUser = async () => {
    try {
      const response = await fetch("/api/auth/session")
      if (response.ok) {
        const data = await response.json()
        console.log("Current user:", data.user)
        setCurrentUser(data.user)
      }
    } catch (error) {
      console.error("Failed to fetch current user:", error)
    }
  }

  const fetchPosts = async () => {
    try {
      console.log("Fetching posts from API...")
      const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api2/")
      console.log("API Response:", response)
      console.log("Posts data:", response.data)

      if (response.data && Array.isArray(response.data)) {
        setPosts(response.data)
        console.log("Posts set successfully:", response.data.length, "posts")
      } else {
        console.error("Invalid data format:", response.data)
        setError("Invalid data format received from server")
      }
    } catch (error) {
      console.error("Error fetching posts:", error)
      if (axios.isAxiosError(error)) {
        console.error("Axios error details:", {
          message: error.message,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
        })
        setError(`API Error: ${error.message}`)
      } else {
        setError("Failed to fetch posts")
      }
    } finally {
      setLoading(false)
    }
  }

  const filterPosts = () => {
    console.log("Filtering posts. Total posts:", posts.length)
    let filtered = posts

    // Show ALL posts, don't filter by user
    // Filter only by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (post.tags && post.tags.toLowerCase().includes(searchTerm.toLowerCase())) ||
          post.author.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    console.log("Filtered posts:", filtered.length)
    setFilteredPosts(filtered)
  }

  // Check if current user can edit/delete this post
  const canModifyPost = (post: Post) => {
    return currentUser && post.author === currentUser.name
  }

  const handleDelete = async (id: number) => {
    setDeleteLoading(id)
    try {
      await axios.delete(`http://localhost/devproject/nexjsphpmysql/api2/?id=${id}`)
      setPosts(posts.filter((post) => post.id !== id))
    } catch (error) {
      console.error("Error deleting post:", error)
    } finally {
      setDeleteLoading(null)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin mx-auto mb-4"></div>
          <span className="text-blue-300 font-medium">Loading posts...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <Card className="bg-gradient-to-br from-red-900/20 to-red-800/20 border-red-500/20 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 text-red-400 mb-4">⚠️</div>
            <h3 className="text-xl font-semibold text-white mb-2">Error Loading Posts</h3>
            <p className="text-red-300 text-center mb-6 max-w-md">{error}</p>
            <Button
              onClick={() => {
                setError(null)
                setLoading(true)
                fetchPosts()
              }}
              className="bg-red-600 hover:bg-red-700"
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pb-8">

      {/* Search and Filter Bar */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search all posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800/50 border-slate-600/50 text-white placeholder-slate-400 focus:border-blue-400"
            />
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>{filteredPosts.length} posts found</span>
            </div>
            {currentUser && (
              <div className="flex items-center gap-2">
                <Edit className="w-4 h-4 text-blue-400" />
                <span>{filteredPosts.filter((post) => canModifyPost(post)).length} editable by you</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/40 border-slate-500/20 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FileText className="w-16 h-16 text-slate-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {posts.length === 0 ? "No posts in database" : searchTerm ? "No posts found" : "No posts to display"}
            </h3>
            <p className="text-slate-400 text-center mb-6 max-w-md">
              {posts.length === 0
                ? "There are no posts in the database yet. Create the first post!"
                : searchTerm
                  ? "Try adjusting your search terms or create a new post."
                  : "Start writing your first post and share your thoughts with the world."}
            </p>
            <Link
              href="/writer/posts/create"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
            >
              <Edit className="w-4 h-4" />
              Write Your First Post
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => {
            const canEdit = canModifyPost(post)
            return (
              <Card
                key={post.id}
                className={`bg-gradient-to-br from-slate-800/80 to-slate-900/40 border-slate-500/20 backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300 group ${
                  !canEdit ? "opacity-75" : ""
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-lg font-semibold text-white line-clamp-2 group-hover:text-blue-300 transition-colors">
                          {post.title}
                        </CardTitle>
                        {!canEdit && (
                          <div className="flex-shrink-0" title="You can only view this post">
                            <Lock className="w-4 h-4 text-slate-500" />
                          </div>
                        )}
                      </div>
                      <CardDescription className="text-slate-400 text-sm">
                        {truncateText(post.meta_description || post.content, 100)}
                      </CardDescription>
                      <div className="mt-2 text-xs text-slate-500">
                        By:{" "}
                        <span className={canEdit ? "text-blue-400 font-medium" : "text-slate-400"}>{post.author}</span>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-slate-800 border-slate-700">
                        <DropdownMenuItem asChild>
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            className="flex items-center gap-2 text-slate-300 hover:text-white"
                          >
                            <ExternalLink className="h-4 w-4" />
                            View Post
                          </Link>
                        </DropdownMenuItem>
                        {canEdit ? (
                          <>
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/writer/posts/edit/${post.id}`}
                                className="flex items-center gap-2 text-slate-300 hover:text-white"
                              >
                                <Edit className="h-4 w-4" />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-slate-700" />
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem
                                  onSelect={(e) => e.preventDefault()}
                                  className="text-red-400 hover:text-red-300 hover:bg-red-950/50"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="bg-slate-800 border-slate-700">
                                <AlertDialogHeader>
                                  <AlertDialogTitle className="text-white">Delete Post</AlertDialogTitle>
                                  <AlertDialogDescription className="text-slate-400">
                                    Are you sure you want to delete "{post.title}"? This action cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel className="bg-slate-700 text-white hover:bg-slate-600">
                                    Cancel
                                  </AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDelete(post.id)}
                                    disabled={deleteLoading === post.id}
                                    className="bg-red-600 hover:bg-red-700"
                                  >
                                    {deleteLoading === post.id ? (
                                      <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Deleting...
                                      </div>
                                    ) : (
                                      "Delete"
                                    )}
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </>
                        ) : (
                          <DropdownMenuItem disabled className="text-slate-500">
                            <Lock className="h-4 w-4 mr-2" />
                            Cannot edit (not your post)
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Featured Image */}
                  {post.main_image && (
                    <div className="mt-3 rounded-lg overflow-hidden">
                      <img
                        src={post.main_image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.currentTarget.style.display = "none"
                        }}
                      />
                    </div>
                  )}
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Tags */}
                  {post.tags && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {post.tags
                        .split(",")
                        .slice(0, 3)
                        .map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-500/10 text-blue-300 text-xs rounded-full border border-blue-500/20"
                          >
                            #{tag.trim()}
                          </span>
                        ))}
                      {post.tags.split(",").length > 3 && (
                        <span className="px-2 py-1 bg-slate-500/10 text-slate-400 text-xs rounded-full">
                          +{post.tags.split(",").length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(post.created_at)}</span>
                      </div>
                      {post.updated_at && post.updated_at !== post.created_at && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>Updated</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 mt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded-lg transition-colors text-sm font-medium"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </Link>
                    {canEdit ? (
                      <Link
                        href={`/writer/posts/edit/${post.id}`}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-600/20 hover:bg-slate-600/30 text-slate-300 rounded-lg transition-colors text-sm font-medium"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </Link>
                    ) : (
                      <div className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-700/20 text-slate-500 rounded-lg text-sm font-medium cursor-not-allowed">
                        <Lock className="w-4 h-4" />
                        Locked
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
