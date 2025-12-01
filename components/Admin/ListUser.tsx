"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Eye, Pencil, Trash2, User, Shield, Search, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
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

// User interface to include role
interface UserInterface {
  id: number
  name: string
  email: string
  mobile: string
  password: string
  role?: string
}

export default function ListUser() {
  const [users, setUsers] = useState<UserInterface[]>([])
  const [filteredUsers, setFilteredUsers] = useState<UserInterface[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null)

  useEffect(() => {
    getUsers()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, roleFilter])

  function getUsers() {
    setIsLoading(true)
    axios
      .get("http://localhost/devproject/nexjsphpmysql/api/")
      .then((response) => {
        setUsers(response.data)
        setIsLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching users:", error)
        setIsLoading(false)
      })
  }

  const filterUsers = () => {
    let filtered = users

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.mobile.includes(searchTerm),
      )
    }

    // Filter by role
    if (roleFilter !== "all") {
      filtered = filtered.filter((user) => user.role === roleFilter)
    }

    setFilteredUsers(filtered)
  }

  const deleteUser = async (id: number) => {
    setDeleteLoading(id)
    try {
      await axios.delete(`http://localhost/devproject/nexjsphpmysql/api/${id}/delete`)
      getUsers()
    } catch (error) {
      console.error("Error deleting user:", error)
    } finally {
      setDeleteLoading(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-pulse flex space-x-2">
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="p-4 border-b border-pink-500/20">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-black/50 border-pink-500/30 text-white placeholder-pink-300/50 focus:border-pink-400"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 bg-black/50 border border-pink-500/30 rounded-lg text-white focus:outline-none focus:border-pink-400"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="writer">Writer</option>
              <option value="technicien">Technicien</option>
            </select>
            <div className="text-sm text-pink-300/70">
              {filteredUsers.length} of {users.length} users
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-pink-500/20">
              <th className="py-4 px-6 text-left text-pink-300 font-medium">#</th>
              <th className="py-4 px-6 text-left text-pink-300 font-medium">User</th>
              <th className="py-4 px-6 text-left text-pink-300 font-medium">Contact</th>
              <th className="py-4 px-6 text-left text-pink-300 font-medium">Role</th>
              <th className="py-4 px-6 text-left text-pink-300 font-medium">Password</th>
              <th className="py-4 px-6 text-center text-pink-300 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center">
                  <User className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                  <p className="text-gray-400 mb-4">
                    {users.length === 0
                      ? "No users found. Add a new user to get started."
                      : "No users match your search criteria."}
                  </p>
                  <Link
                    href="/admin/users/create"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
                  >
                    <Plus className="w-4 h-4" />
                    Add New User
                  </Link>
                </td>
              </tr>
            ) : (
              filteredUsers.map((user, key) => (
                <tr key={key} className="border-b border-pink-500/10 hover:bg-pink-950/30 transition-colors">
                  <td className="py-4 px-6 text-gray-300 font-mono">{user.id}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">{user.name}</div>
                        <div className="text-gray-400 text-sm">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-gray-300">{user.mobile}</div>
                  </td>
                  <td className="py-4 px-6">
                {user.role ? (
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${
                      user.role === "admin"
                        ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                        : user.role === "technicien" // Added condition for technicien role
                          ? "bg-green-500/20 text-green-300 border border-green-500/30"
                          : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    }`}
                  >
                    <Shield className="w-3 h-3 inline mr-1" />
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                ) : (
                  <span className="text-gray-500 text-sm">No role</span>
                )}
              </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="font-mono text-gray-400 text-sm bg-black/30 px-2 py-1 rounded border">
                        ••••••••
                      </div>
                      {/* <span className="text-xs text-gray-500">Hidden</span> */}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-center gap-2">
                      <Link
                        href={`/admin/users/view/${user.id}`}
                        className="p-2 bg-pink-950/50 hover:bg-pink-900 text-pink-300 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </Link>
                      <Link
                        href={`/admin/users/edit/${user.id}`}
                        className="p-2 bg-purple-950/50 hover:bg-purple-900 text-purple-300 rounded-lg transition-colors"
                        title="Edit User"
                      >
                        <Pencil size={16} />
                      </Link>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button
                            className="p-2 bg-red-950/50 hover:bg-red-900 text-red-300 rounded-lg transition-colors"
                            title="Delete User"
                          >
                            <Trash2 size={16} />
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-slate-800 border-slate-700">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-white">Delete User</AlertDialogTitle>
                            <AlertDialogDescription className="text-slate-400">
                              Are you sure you want to delete <strong>{user.name}</strong>? This action cannot be
                              undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="bg-slate-700 text-white hover:bg-slate-600">
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => deleteUser(user.id)}
                              disabled={deleteLoading === user.id}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              {deleteLoading === user.id ? (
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
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      {filteredUsers.length > 0 && (
        <div className="p-4 border-t border-pink-500/20 bg-pink-500/5">
          <div className="flex items-center justify-between text-sm">
            <div className="text-pink-300/70">
              Showing {filteredUsers.length} of {users.length} users
            </div>
            <div className="flex items-center gap-4 text-pink-300/70">
              <span>Admins: {users.filter((u) => u.role === "admin").length}</span>
              <span>Writers: {users.filter((u) => u.role === "writer").length}</span>
              <span>Techniciens: {users.filter((u) => u.role === "technicien").length}</span>
              <span>No Role: {users.filter((u) => !u.role).length}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
