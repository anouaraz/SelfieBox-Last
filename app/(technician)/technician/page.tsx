"use client"

import { useEffect, useState } from "react"
import { PackageCheck, User, AlertCircle, CalendarClock, Clock, CheckCircle, MapPin, Phone, Mail, Star, TrendingUp, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import axios from "axios"

interface UserData {
  id: number
  name: string
  email: string
  mobile?: string
  role: string
}

interface CommandeInterface {
  id: number
  technician_id: number
  event_date: string
  status: "installed" | "not_yet"
  client_name?: string
  location?: string
}

export default function TechnicianDashboardPage() {
  const [user, setUser] = useState<UserData | null>(null)
  const [commandes, setCommandes] = useState<CommandeInterface[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const [userRes, commandesRes] = await Promise.all([
          axios.get("/api/auth/session"),
          axios.get("http://localhost/devproject/nexjsphpmysql/api5/"),
        ])

        if (userRes.data && userRes.data.user) {
          setUser(userRes.data.user)
          const technicianId = Number(userRes.data.user.id)
          const assignedCommandes = commandesRes.data.filter(
            (cmd: CommandeInterface) => Number(cmd.technician_id) === technicianId,
          )
          setCommandes(assignedCommandes)
        } else {
          setError("User session not found.")
        }
      } catch (err) {
        console.error("Failed to fetch data:", err)
        setError("Failed to load dashboard data.")
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalAssignedCommandes = commandes.length
  const completedCommandes = commandes.filter((cmd) => cmd.status === "installed").length
  const pendingCommandes = totalAssignedCommandes - completedCommandes

  // Fixed profile status logic
  const profileComplete = user?.mobile && user?.mobile.trim() !== "" && user?.email && user?.name
  const profileStatus = profileComplete ? "Complete" : "Needs Update"
  const profileStatusColor = profileComplete ? "text-green-400" : "text-yellow-400"

  const upcomingEvents = commandes.filter((cmd) => {
    const eventDate = new Date(cmd.event_date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return eventDate >= today && cmd.status === "not_yet"
  }).length

  const nextEventDate = commandes
    .filter((cmd) => {
      const eventDate = new Date(cmd.event_date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return eventDate >= today && cmd.status === "not_yet"
    })
    .sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime())[0]?.event_date

  const nextEventMessage = nextEventDate
    ? `Next event on ${new Date(nextEventDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
    : "No upcoming events"

  // Calculate completion rate
  const completionRate = totalAssignedCommandes > 0 ? Math.round((completedCommandes / totalAssignedCommandes) * 100) : 0

  // Get recent commandes (last 5)
  const recentCommandes = commandes
    .sort((a, b) => new Date(b.event_date).getTime() - new Date(a.event_date).getTime())
    .slice(0, 5)

  // Get today's events
  const todayEvents = commandes.filter((cmd) => {
    const eventDate = new Date(cmd.event_date)
    const today = new Date()
    return eventDate.toDateString() === today.toDateString()
  })

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-pulse flex space-x-2">
          <div className="h-3 w-3 bg-green-400 rounded-full"></div>
          <div className="h-3 w-3 bg-green-400 rounded-full"></div>
          <div className="h-3 w-3 bg-green-400 rounded-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      {/* Gradient header */}
      <div className="relative overflow-hidden rounded-xl p-6">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-lime-800/20 blur-3xl pointer-events-none" />
        <div className="relative">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent mb-2">
            Technician Dashboard
          </h1>
          <p className="text-green-300 text-lg">Welcome back, {user?.name || "Technician"}! Ready to make events magical? ✨</p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-red-500/30 bg-red-950/50 text-red-300 flex items-center gap-3">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-black/80 border-green-500/20 hover:border-green-400/40 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-300">Total Assigned</CardTitle>
            <PackageCheck className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalAssignedCommandes}</div>
            <p className="text-xs text-gray-400">
              {completedCommandes} completed, {pendingCommandes} pending
            </p>
          </CardContent>
        </Card>

        <Card className="bg-black/80 border-green-500/20 hover:border-green-400/40 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-300">Profile Status</CardTitle>
            <User className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${profileStatusColor}`}>{profileStatus}</div>
            <p className="text-xs text-gray-400">
              {profileComplete ? "All information provided" : "Update your profile for better service"}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-black/80 border-green-500/20 hover:border-green-400/40 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-300">Upcoming Events</CardTitle>
            <CalendarClock className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{upcomingEvents}</div>
            <p className="text-xs text-gray-400">{nextEventMessage}</p>
          </CardContent>
        </Card>

        <Card className="bg-black/80 border-green-500/20 hover:border-green-400/40 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-300">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{completionRate}%</div>
            <p className="text-xs text-gray-400">
              {completionRate >= 80 ? "Excellent performance!" : "Keep up the good work!"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Events */}
      {todayEvents.length > 0 && (
        <Card className="bg-black/80 border-green-500/20">
          <CardHeader>
            <CardTitle className="text-green-300 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Today's Events ({todayEvents.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayEvents.map((cmd) => (
                <div
                  key={cmd.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-green-950/30 border border-green-500/20"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${cmd.status === "installed" ? "bg-green-400" : "bg-yellow-400"}`} />
                    <div>
                      <p className="text-white font-medium">Event #{cmd.id}</p>
                      <p className="text-gray-400 text-sm">{cmd.client_name || "Client"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    {cmd.status === "installed" ? (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    ) : (
                      <Clock className="h-4 w-4 text-yellow-400" />
                    )}
                    {cmd.status === "installed" ? "Completed" : "Pending"}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Commandes */}
        <Card className="bg-black/80 border-green-500/20">
          <CardHeader>
            <CardTitle className="text-green-300 flex items-center gap-2">
              <PackageCheck className="h-5 w-5" />
              Recent Commandes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentCommandes.length > 0 ? (
              <div className="space-y-3">
                {recentCommandes.map((cmd) => (
                  <div
                    key={cmd.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-900/50 border border-gray-700/50 hover:border-green-500/30 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${cmd.status === "installed" ? "bg-green-400" : "bg-yellow-400"}`} />
                      <div>
                        <p className="text-white text-sm font-medium">Event #{cmd.id}</p>
                        <p className="text-gray-400 text-xs">
                          {new Date(cmd.event_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      cmd.status === "installed" 
                        ? "bg-green-900/30 text-green-300 border border-green-500/30" 
                        : "bg-yellow-900/30 text-yellow-300 border border-yellow-500/30"
                    }`}>
                      {cmd.status === "installed" ? "Done" : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-center py-8">No recent commandes</p>
            )}
          </CardContent>
        </Card>

        {/* Quick Info & Tips */}
        <Card className="bg-black/80 border-green-500/20">
          <CardHeader>
            <CardTitle className="text-green-300 flex items-center gap-2">
              <Award className="h-5 w-5" />
              Quick Info
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-green-950/20 border border-green-500/20">
                <Phone className="h-4 w-4 text-green-400" />
                <div>
                  <p className="text-white text-sm font-medium">Contact Info</p>
                  <p className="text-gray-400 text-xs">{user?.mobile || "Not provided"}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-green-950/20 border border-green-500/20">
                <Mail className="h-4 w-4 text-green-400" />
                <div>
                  <p className="text-white text-sm font-medium">Email</p>
                  <p className="text-gray-400 text-xs">{user?.email}</p>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-green-900/20 to-lime-900/20 border border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="text-white text-sm font-medium">Pro Tip</span>
                </div>
                <p className="text-gray-300 text-xs">
                  Always arrive 30 minutes early to set up the SelfieBox and ensure everything is working perfectly for your clients!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Motivational Footer */}
      <div className="text-center p-6 rounded-xl bg-gradient-to-r from-green-900/20 to-lime-900/20 border border-green-500/20">
        <p className="text-green-300 font-medium mb-2">
          {completionRate >= 90 ? "🌟 Outstanding work!" : completionRate >= 70 ? "💪 Great job!" : "🚀 Keep pushing forward!"}
        </p>
        <p className="text-gray-400 text-sm">
          You're making events memorable, one SelfieBox at a time. Every installation brings joy to clients and their guests!
        </p>
      </div>
    </div>
  )
}