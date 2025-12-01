"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Loader2, UserIcon, Mail, Phone, Lock, Shield } from "lucide-react"
import { Pencil } from "lucide-react" // Import Pencil icon

// Updated User interface to include role
interface User {
  id: number
  name: string
  email: string
  mobile: string
  password: string
  role?: string
}

export default function ViewUser() {
  const { id } = useParams()

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchUser()
  }, [id])

  const fetchUser = async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await axios.get(`http://localhost/devproject/nexjsphpmysql/api/${id}`)
      setUser(result.data)
    } catch (err) {
      console.error("Error fetching user:", err)
      setError("Failed to load user data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-800/20 blur-3xl pointer-events-none" />

        <div className="relative px-6 py-20 max-w-7xl mx-auto">
          <Link
            href="/admin/users"
            className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-6 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" /> Back to users
          </Link>

          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent mb-6">
            User Details
          </h1>

          <div className="rounded-xl overflow-hidden border border-pink-500/20 bg-black/40 backdrop-blur-sm shadow-xl shadow-pink-900/10">
            {loading ? (
              <div className="flex justify-center items-center h-60">
                <Loader2 className="h-8 w-8 text-pink-500 animate-spin" />
              </div>
            ) : error ? (
              <div className="p-8 text-center">
                <p className="text-red-400">{error}</p>
                <button
                  onClick={fetchUser}
                  className="mt-4 px-4 py-2 bg-pink-800/50 hover:bg-pink-700/50 rounded-lg transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : user ? (
              <div className="divide-y divide-pink-500/10">
                {/* Header with user avatar */}
                <div className="p-6 bg-gradient-to-r from-pink-500/10 to-purple-500/10">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <UserIcon className="w-8 h-8 text-white" /> {/* Renamed User to UserIcon */}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        {user.role && (
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              user.role === "admin"
                                ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                                : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                            }`}
                          >
                            <Shield className="w-3 h-3 inline mr-1" />
                            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                          </span>
                        )}
                        <span className="text-pink-300/70 text-sm">ID: {user.id}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* User Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-pink-500/5 rounded-lg border border-pink-500/20">
                      <Mail className="w-5 h-5 text-pink-400" />
                      <div>
                        <h3 className="text-sm font-medium text-pink-300 mb-1">Email Address</h3>
                        <p className="text-white">{user.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-purple-500/5 rounded-lg border border-purple-500/20">
                      <Phone className="w-5 h-5 text-purple-400" />
                      <div>
                        <h3 className="text-sm font-medium text-purple-300 mb-1">Mobile Number</h3>
                        <p className="text-white">{user.mobile}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-red-500/5 rounded-lg border border-red-500/20">
                      <Lock className="w-5 h-5 text-red-400" />
                      <div>
                        <h3 className="text-sm font-medium text-red-300 mb-1">Password</h3>
                        <p className="text-white font-mono">{user.password}</p>
                        <p className="text-xs text-red-300/70 mt-1">⚠️ Visible for admin purposes</p>
                      </div>
                    </div>

                    {user.role && (
                      <div className="flex items-center gap-3 p-4 bg-blue-500/5 rounded-lg border border-blue-500/20">
                        <Shield className="w-5 h-5 text-blue-400" />
                        <div>
                          <h3 className="text-sm font-medium text-blue-300 mb-1">User Role</h3>
                          <p className="text-white capitalize">{user.role}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-6 bg-gradient-to-r from-pink-500/5 to-purple-500/5">
                  <div className="flex gap-3">
                    <Link
                      href={`/admin/users/edit/${user.id}`}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
                    >
                      <Pencil className="w-4 h-4" />
                      Edit User
                    </Link>
                    <Link
                      href="/admin/users"
                      className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium text-white transition-colors"
                    >
                      Back to List
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <UserIcon className="w-16 h-16 text-slate-500 mx-auto mb-4" /> {/* Renamed User to UserIcon */}
                <p className="text-gray-400">No user data found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
