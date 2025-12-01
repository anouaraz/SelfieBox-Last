"use client"
import { useState, useEffect } from "react"
import { FileText, Edit3, Eye, TrendingUp, Calendar, Clock, BookOpen, PenTool } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Post {
  id: number
  title: string
  content: string
  author: string
  created_at: string
  updated_at: string
  slug: string
}

interface DashboardStats {
  totalPosts: number
  recentPosts: Post[]
  drafts: number
  thisWeekPosts: number
}

export default function WriterDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPosts: 0,
    recentPosts: [],
    drafts: 0,
    thisWeekPosts: 0,
  })
  const [user, setUser] = useState<{ name: string } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch("/api/auth/session")
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      }
    } catch (error) {
      console.error("Failed to fetch user data:", error)
    }
  }

  const fetchDashboardData = async () => {
    try {
      const response = await fetch("http://localhost/devproject/nexjsphpmysql/api2/")
      if (response.ok) {
        const posts: Post[] = await response.json()

        // Debug: Log all posts and current user
        console.log("All posts from API:", posts)
        console.log("Current user:", user)

        // For now, show all posts regardless of author to test
        // Later we can filter by user if needed
        const userPosts = posts // Remove filtering temporarily

        // Calculate stats
        const now = new Date()
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

        const thisWeekPosts = userPosts.filter((post) => new Date(post.created_at) >= oneWeekAgo).length

        setStats({
          totalPosts: userPosts.length,
          recentPosts: userPosts.slice(0, 5),
          drafts: 0, // You can implement draft functionality
          thisWeekPosts,
        })
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin mx-auto mb-4"></div>
          <span className="text-blue-300 font-medium">Loading dashboard...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-black"></div>

      {/* Header */}
      <div className="relative z-10 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent mb-2">
              Welcome back, {user?.name || "Writer"}!
            </h1>
            <p className="text-slate-400 text-lg">Ready to create amazing content today?</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-slate-800/80 to-blue-900/40 border-blue-500/20 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-blue-300">Total Posts</CardTitle>
                <FileText className="h-4 w-4 text-blue-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{stats.totalPosts}</div>
                <p className="text-xs text-slate-400">All time</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-800/80 to-green-900/40 border-green-500/20 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-green-300">This Week</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{stats.thisWeekPosts}</div>
                <p className="text-xs text-slate-400">Posts published</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-800/80 to-purple-900/40 border-purple-500/20 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-purple-300">Drafts</CardTitle>
                <BookOpen className="h-4 w-4 text-purple-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{stats.drafts}</div>
                <p className="text-xs text-slate-400">Work in progress</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-800/80 to-orange-900/40 border-orange-500/20 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-300">Active</CardTitle>
                <Clock className="h-4 w-4 text-orange-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{stats.totalPosts}</div>
                <p className="text-xs text-slate-400">Published posts</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <Link
              href="/writer/posts/create"
              className="group p-6 bg-gradient-to-br from-blue-600/20 to-blue-800/20 border border-blue-500/30 rounded-xl hover:border-blue-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 rounded-full group-hover:bg-blue-500/30 transition-colors">
                  <Edit3 className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Write New Post</h3>
                  <p className="text-slate-400 text-sm">Start creating your next article</p>
                </div>
              </div>
            </Link>

            <Link
              href="/writer/posts"
              className="group p-6 bg-gradient-to-br from-green-600/20 to-green-800/20 border border-green-500/30 rounded-xl hover:border-green-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-500/20 rounded-full group-hover:bg-green-500/30 transition-colors">
                  <FileText className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Manage Posts</h3>
                  <p className="text-slate-400 text-sm">Edit and organize your content</p>
                </div>
              </div>
            </Link>

            <Link
              href="/writer/drafts"
              className="group p-6 bg-gradient-to-br from-purple-600/20 to-purple-800/20 border border-purple-500/30 rounded-xl hover:border-purple-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/20 rounded-full group-hover:bg-purple-500/30 transition-colors">
                  <BookOpen className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">View Drafts</h3>
                  <p className="text-slate-400 text-sm">Continue your work in progress</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Recent Posts */}
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/40 border-slate-500/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-white flex items-center gap-2">
                <PenTool className="w-5 h-5 text-blue-400" />
                Recent Posts
              </CardTitle>
              <CardDescription className="text-slate-400">Your latest published articles</CardDescription>
            </CardHeader>
            <CardContent>
              {stats.recentPosts.length > 0 ? (
                <div className="space-y-4">
                  {stats.recentPosts.map((post) => (
                    <div
                      key={post.id}
                      className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg border border-slate-600/30 hover:border-slate-500/50 transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-white mb-1">{post.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(post.created_at)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            Published
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/writer/posts/edit/${post.id}`}
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-600/50 rounded-lg transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <PenTool className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">No posts yet. Start writing your first article!</p>
                  <Link
                    href="/writer/posts/create"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    Write Your First Post
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
