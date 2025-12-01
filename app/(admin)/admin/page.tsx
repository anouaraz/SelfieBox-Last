"use client"

import { useState, useEffect } from "react"
import { 
  Users, 
  FileText, 
  TrendingUp, 
  Shield, 
  PenTool, 
  Clock,
  Package,
  Calendar,
  Activity,
  Target,
  Zap,
  Award,
  Eye,
  UserCheck,
  CheckCircle2,
  XCircle,
  BarChart3,
  PieChart,
  ArrowUp,
  ArrowDown
} from "lucide-react"

interface User {
  id: number
  name: string
  email: string
  mobile: string
  role?: string
  created_at?: string
}

interface Post {
  id: number
  title: string
  author: string
  created_at: string
  updated_at: string
}

interface Commande {
  id: number
  technician_id: number
  client_name: string
  client_contact: string
  service_type: "rental" | "sale"
  event_location: string
  event_date: string
  status: "installed" | "not_yet"
  created_at: string
  updated_at: string
}

interface DashboardStats {
  totalUsers: number
  totalPosts: number
  totalCommandes: number
  adminUsers: number
  writerUsers: number
  technicianUsers: number
  recentUsers: User[]
  recentPosts: Post[]
  recentCommandes: Commande[]
  thisWeekUsers: number
  thisWeekPosts: number
  thisWeekCommandes: number
  installedCommandes: number
  pendingCommandes: number
  rentalCommandes: number
  saleCommandes: number
}

// Simple Card components to match ListUser theme
const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-black/50 border border-pink-500/30 rounded-lg ${className}`}>
    {children}
  </div>
)

const CardHeader = ({ children }: { children: React.ReactNode }) => (
  <div className="px-6 py-4 border-b border-pink-500/20">
    {children}
  </div>
)

const CardTitle = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h3 className={`text-lg font-medium text-pink-300 ${className}`}>
    {children}
  </h3>
)

const CardContent = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`px-6 py-4 ${className}`}>
    {children}
  </div>
)

export default function CreativeAdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalPosts: 0,
    totalCommandes: 0,
    adminUsers: 0,
    writerUsers: 0,
    technicianUsers: 0,
    recentUsers: [],
    recentPosts: [],
    recentCommandes: [],
    thisWeekUsers: 0,
    thisWeekPosts: 0,
    thisWeekCommandes: 0,
    installedCommandes: 0,
    pendingCommandes: 0,
    rentalCommandes: 0,
    saleCommandes: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Fetch all data with error handling
      const [usersResponse, postsResponse, commandesResponse] = await Promise.all([
        fetch("http://localhost/devproject/nexjsphpmysql/api/").catch(err => {
          console.error("Users API error:", err)
          return { ok: false, json: () => Promise.resolve([]) }
        }),
        fetch("http://localhost/devproject/nexjsphpmysql/api2/").catch(err => {
          console.error("Posts API error:", err)
          return { ok: false, json: () => Promise.resolve([]) }
        }),
        fetch("http://localhost/devproject/nexjsphpmysql/api5/").catch(err => {
          console.error("Commandes API error:", err)
          return { ok: false, json: () => Promise.resolve([]) }
        })
      ])

      let users: User[] = []
      let posts: Post[] = []
      let commandes: Commande[] = []

      if (usersResponse.ok) {
        users = await usersResponse.json()
      }
      if (postsResponse.ok) {
        posts = await postsResponse.json()
      }
      if (commandesResponse.ok) {
        commandes = await commandesResponse.json()
      }

      // Ensure arrays are valid
      users = Array.isArray(users) ? users : []
      posts = Array.isArray(posts) ? posts : []
      commandes = Array.isArray(commandes) ? commandes : []

      // Calculate stats
      const now = new Date()
      const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

      const adminUsers = users.filter(user => user.role === "admin").length
      const writerUsers = users.filter(user => user.role === "writer").length
      const technicianUsers = users.filter(user => user.role === "technicien").length

      const thisWeekUsers = users.filter(user => {
        if (!user.created_at) return false
        try {
          return new Date(user.created_at) >= oneWeekAgo
        } catch {
          return false
        }
      }).length

      const thisWeekPosts = posts.filter(post => {
        try {
          return new Date(post.created_at) >= oneWeekAgo
        } catch {
          return false
        }
      }).length

      const thisWeekCommandes = commandes.filter(commande => {
        try {
          return new Date(commande.created_at) >= oneWeekAgo
        } catch {
          return false
        }
      }).length

      const installedCommandes = commandes.filter(c => c.status === "installed").length
      const pendingCommandes = commandes.filter(c => c.status === "not_yet").length
      const rentalCommandes = commandes.filter(c => c.service_type === "rental").length
      const saleCommandes = commandes.filter(c => c.service_type === "sale").length

      // Get recent data
      const recentUsers = users
        .sort((a, b) => {
          const dateA = a.created_at ? new Date(a.created_at).getTime() : 0
          const dateB = b.created_at ? new Date(b.created_at).getTime() : 0
          return dateB - dateA
        })
        .slice(0, 5)

      const recentPosts = posts
        .sort((a, b) => {
          const dateA = new Date(a.created_at).getTime()
          const dateB = new Date(b.created_at).getTime()
          return dateB - dateA
        })
        .slice(0, 5)

      const recentCommandes = commandes
        .sort((a, b) => {
          const dateA = new Date(a.created_at).getTime()
          const dateB = new Date(b.created_at).getTime()
          return dateB - dateA
        })
        .slice(0, 5)

      setStats({
        totalUsers: users.length,
        totalPosts: posts.length,
        totalCommandes: commandes.length,
        adminUsers,
        writerUsers,
        technicianUsers,
        recentUsers,
        recentPosts,
        recentCommandes,
        thisWeekUsers,
        thisWeekPosts,
        thisWeekCommandes,
        installedCommandes,
        pendingCommandes,
        rentalCommandes,
        saleCommandes,
      })
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
      setError("Failed to load dashboard data. Please check your API connections.")
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return "Invalid Date"
      
      const day = date.getDate().toString().padStart(2, '0')
      const month = (date.getMonth() + 1).toString().padStart(2, '0')
      const year = date.getFullYear()
      return `${day}/${month}/${year}`
    } catch {
      return "Invalid Date"
    }
  }

  const getGrowthPercentage = (current: number, total: number) => {
    if (total === 0) return 0
    return Math.round((current / total) * 100)
  }

  const getUserInitials = (name: string) => {
    if (!name) return "NA"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const getRoleColor = (role?: string) => {
    switch (role) {
      case "admin":
        return "bg-pink-500/20 text-pink-300 border border-pink-500/30"
      case "writer":
        return "bg-blue-500/20 text-blue-300 border border-blue-500/30"
      case "technicien":
        return "bg-green-500/20 text-green-300 border border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-300 border border-gray-500/30"
    }
  }

  // Simple Link component replacement
  const Link = ({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) => (
    <a href={href} className={`${className} hover:underline`} onClick={(e) => {
      e.preventDefault()
      console.log(`Navigate to: ${href}`)
    }}>
      {children}
    </a>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-pink-500/30 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
          <span className="text-pink-300 font-medium text-lg">Loading dashboard...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Error Loading Dashboard</h2>
          <p className="text-red-300 mb-4">{error}</p>
          <button 
            onClick={fetchDashboardData}
            className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="border-b border-pink-500/20 pb-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                SelfieBox Command Center
              </h1>
              <p className="text-pink-300 text-lg flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Real-time insights into your platform
              </p>
            </div>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{stats.totalUsers + stats.totalPosts + stats.totalCommandes}</div>
                <div className="text-sm text-pink-300">Total Records</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:border-pink-400/50 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-pink-500/20 text-pink-400 group-hover:bg-pink-500/30 transition-colors">
                  <Users className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{stats.totalUsers}</div>
                  <div className="text-sm text-pink-300">Total Users</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-pink-300/70">This week: +{stats.thisWeekUsers}</span>
                <div className="flex items-center text-green-400">
                  <ArrowUp className="w-4 h-4 mr-1" />
                  {getGrowthPercentage(stats.thisWeekUsers, stats.totalUsers)}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:border-pink-400/50 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-purple-500/20 text-purple-400 group-hover:bg-purple-500/30 transition-colors">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{stats.totalPosts}</div>
                  <div className="text-sm text-pink-300">Total Posts</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-pink-300/70">This week: +{stats.thisWeekPosts}</span>
                <div className="flex items-center text-green-400">
                  <ArrowUp className="w-4 h-4 mr-1" />
                  {getGrowthPercentage(stats.thisWeekPosts, stats.totalPosts)}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:border-pink-400/50 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400 group-hover:bg-blue-500/30 transition-colors">
                  <Package className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{stats.totalCommandes}</div>
                  <div className="text-sm text-pink-300">Total Commandes</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-pink-300/70">This week: +{stats.thisWeekCommandes}</span>
                <div className="flex items-center text-green-400">
                  <ArrowUp className="w-4 h-4 mr-1" />
                  {getGrowthPercentage(stats.thisWeekCommandes, stats.totalCommandes)}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:border-pink-400/50 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-green-500/20 text-green-400 group-hover:bg-green-500/30 transition-colors">
                  <Target className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{stats.installedCommandes}</div>
                  <div className="text-sm text-pink-300">Completed</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-pink-300/70">Success rate</span>
                <div className="flex items-center text-green-400">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  {Math.round((stats.installedCommandes / Math.max(stats.totalCommandes, 1)) * 100)}%
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-green-400" />
                Commande Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span className="text-white">Installed</span>
                  </div>
                  <span className="text-xl font-bold text-green-400">{stats.installedCommandes}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-yellow-400" />
                    <span className="text-white">Pending</span>
                  </div>
                  <span className="text-xl font-bold text-yellow-400">{stats.pendingCommandes}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-400" />
                Service Types
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-purple-400" />
                    <span className="text-white">Rental</span>
                  </div>
                  <span className="text-xl font-bold text-purple-400">{stats.rentalCommandes}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-pink-500/10 rounded-lg border border-pink-500/20">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-pink-400" />
                    <span className="text-white">Sale</span>
                  </div>
                  <span className="text-xl font-bold text-pink-400">{stats.saleCommandes}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-400" />
                Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-blue-400" />
                    <span className="text-white">Avg per User</span>
                  </div>
                  <span className="text-xl font-bold text-blue-400">
                    {stats.totalUsers > 0 ? (stats.totalPosts / stats.totalUsers).toFixed(1) : "0"}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <div className="flex items-center gap-3">
                    <UserCheck className="w-5 h-5 text-emerald-400" />
                    <span className="text-white">Active Rate</span>
                  </div>
                  <span className="text-xl font-bold text-emerald-400">
                    {Math.round((stats.technicianUsers / Math.max(stats.totalUsers, 1)) * 100)}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-pink-400" />
                Recent Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentUsers.slice(0, 4).map((user) => (
                  <div key={user.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-pink-950/30 transition-colors border border-pink-500/10">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-sm">{getUserInitials(user.name)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-white text-sm">{user.name}</div>
                      <div className="text-gray-400 text-xs">{user.email}</div>
                    </div>
                    <div className="text-right">
                      {user.role && (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                          {user.role}
                        </span>
                      )}
                      {user.created_at && (
                        <div className="text-xs text-gray-500 mt-1">{formatDate(user.created_at)}</div>
                      )}
                    </div>
                  </div>
                ))}
                <Link href="/admin/users" className="block text-center text-sm text-pink-400 hover:text-pink-300 mt-3 p-2 rounded-lg hover:bg-pink-950/20 transition-colors">
                  View all users →
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" />
                Recent Posts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentPosts.slice(0, 4).map((post) => (
                  <div key={post.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-purple-950/30 transition-colors border border-purple-500/10">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-white text-sm">
                        {post.title.length > 25 ? `${post.title.substring(0, 25)}...` : post.title}
                      </div>
                      <div className="text-gray-400 text-xs">by {post.author}</div>
                    </div>
                    <div className="text-xs text-gray-500">{formatDate(post.created_at)}</div>
                  </div>
                ))}
                <Link href="/admin/posts" className="block text-center text-sm text-purple-400 hover:text-purple-300 mt-3 p-2 rounded-lg hover:bg-purple-950/20 transition-colors">
                  View all posts →
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-400" />
                Recent Commandes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentCommandes.slice(0, 4).map((commande) => (
                  <div key={commande.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-950/30 transition-colors border border-blue-500/10">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-600 flex items-center justify-center">
                      {commande.status === "installed" ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : (
                        <Clock className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-white text-sm">{commande.client_name}</div>
                      <div className="text-gray-400 text-xs">{commande.service_type}</div>
                    </div>
                    <div className="text-xs text-gray-500">{formatDate(commande.created_at)}</div>
                  </div>
                ))}
                <Link href="/admin/commandes" className="block text-center text-sm text-blue-400 hover:text-blue-300 mt-3 p-2 rounded-lg hover:bg-blue-950/20 transition-colors">
                  View all commandes →
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary Footer */}
        <div className="border-t border-pink-500/20 pt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 text-center">
            <div className="p-4 bg-pink-500/5 rounded-lg border border-pink-500/20">
              <div className="text-2xl font-bold text-pink-400">{stats.adminUsers}</div>
              <div className="text-sm text-pink-300">Admin Users</div>
            </div>
            <div className="p-4 bg-blue-500/5 rounded-lg border border-blue-500/20">
              <div className="text-2xl font-bold text-blue-400">{stats.writerUsers}</div>
              <div className="text-sm text-blue-300">Writers</div>
            </div>
            <div className="p-4 bg-green-500/5 rounded-lg border border-green-500/20">
              <div className="text-2xl font-bold text-green-400">{stats.technicianUsers}</div>
              <div className="text-sm text-green-300">Technicians</div>
            </div>
            <div className="p-4 bg-gray-500/5 rounded-lg border border-gray-500/20">
              <div className="text-2xl font-bold text-gray-400">{stats.totalUsers - stats.adminUsers - stats.writerUsers - stats.technicianUsers}</div>
              <div className="text-sm text-gray-300">No Role</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}