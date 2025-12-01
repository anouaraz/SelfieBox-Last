"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle2, Loader2, UserIcon, Mail, Phone, ArrowLeft, Eye, EyeOff } from "lucide-react"

interface UserData {
  id: number
  name: string
  email: string
  mobile: string
  phone?: string // Add phone as alternative field name
  password?: string
  role?: string
}

export default function MyProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<UserData | null>(null)
  const [formData, setFormData] = useState<Partial<UserData>>({})
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    const fetchUserProfile = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const sessionResponse = await axios.get("/api/auth/session")
        if (sessionResponse.data && sessionResponse.data.user) {
          const sessionUser = sessionResponse.data.user
          
          if (sessionUser.mobile) {
            setUser(sessionUser)
            setFormData({
              name: sessionUser.name || "",
              email: sessionUser.email || "",
              mobile: sessionUser.mobile || "",
            })
          } else {
            try {
              const userResponse = await axios.get(`http://localhost/devproject/nexjsphpmysql/api/${sessionUser.id}`)
              if (userResponse.data) {
                const fullUser = userResponse.data
                setUser(fullUser)
                setFormData({
                  name: fullUser.name || "",
                  email: fullUser.email || "",
                  mobile: fullUser.mobile || "",
                })
              } else {
                setUser(sessionUser)
                setFormData({
                  name: sessionUser.name || "",
                  email: sessionUser.email || "",
                  mobile: sessionUser.mobile || "",
                })
              }
            } catch (apiErr) {
              setUser(sessionUser)
              setFormData({
                name: sessionUser.name || "",
                email: sessionUser.email || "",
                mobile: sessionUser.mobile || "",
              })
            }
          }
        } else {
          setError("User session not found. Please log in.")
        }
      } catch (err) {
        console.error("Failed to fetch user profile:", err)
        setError("Failed to load user profile.")
      } finally {
        setIsLoading(false)
      }
    }
    fetchUserProfile()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSave = async () => {
    if (!user) {
      setError("No user data to save.")
      return
    }

    setIsSaving(true)
    setError(null)
    setSuccessMessage(null)

    if (newPassword && newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.")
      setIsSaving(false)
      return
    }

    try {
      const updatePayload: Partial<UserData> = {
        id: user.id,
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
      }

      if (newPassword) {
        updatePayload.password = newPassword
      }

      await axios.put(`http://localhost/devproject/nexjsphpmysql/api/`, updatePayload)
      setSuccessMessage("Profile updated successfully!")

      setUser((prevUser) => ({
        ...(prevUser as UserData),
        ...formData,
        ...(newPassword && { password: newPassword }),
      }))

      setNewPassword("")
      setConfirmPassword("")

      setTimeout(() => {
        router.push("/technician")
      }, 1500)
    } catch (err) {
      console.error("Error updating profile:", err)
      setError("Failed to update profile. Please try again.")
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-green-400 mb-4" />
          <span className="text-green-300 font-medium">Loading profile...</span>
        </div>
      </div>
    )
  }

  if (error && !user) {
    return (
      <div className="flex justify-center items-center h-screen text-red-400">
        <AlertCircle className="w-6 h-6 mr-2" />
        {error}
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-400">
        <AlertCircle className="w-6 h-6 mr-2" />
        User profile not available.
      </div>
    )
  }

  console.log("Form data in render:", formData) // Debug log

  return (
    <div className="space-y-6 p-6 max-w-4xl mx-auto">
      <div className="relative overflow-hidden rounded-xl p-6">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-lime-800/20 blur-3xl pointer-events-none" />
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => router.push("/technician")}
            className="group relative p-3 rounded-xl bg-slate-800/40 border border-green-500/20 hover:bg-slate-700/50 hover:border-green-400/40 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/20"
          >
            <ArrowLeft className="w-5 h-5 text-green-300 group-hover:text-green-200 transition-colors duration-300" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-600/10 to-lime-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent mb-2">
              My Profile
            </h1>
            <p className="text-green-300 text-lg">Manage your personal information</p>
          </div>
        </div>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl border border-green-500/30 bg-green-950/50 text-green-300 flex items-center gap-3">
          <CheckCircle2 size={20} />
          <span>{successMessage}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl border border-red-500/30 bg-red-950/50 text-red-300 flex items-center gap-3">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <Card className="bg-slate-900/70 border-green-500/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white">Personal Details</CardTitle>
          <CardDescription className="text-slate-400">
            Update your name, email, and contact information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className="text-green-300 flex items-center gap-2">
                <UserIcon className="w-4 h-4" /> Name
              </Label>
              <Input
                id="name"
                value={formData.name || ""}
                onChange={handleChange}
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-green-300 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ""}
                onChange={handleChange}
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="mobile" className="text-green-300 flex items-center gap-2">
                <Phone className="w-4 h-4" /> Mobile
              </Label>
              <Input
                id="mobile"
                type="tel"
                value={formData.mobile || ""}
                onChange={handleChange}
                className="bg-slate-800/50 border-slate-700 text-white"
                placeholder="Enter your mobile number"
              />
            </div>
            {/* New Password Field */}
            <div>
              <Label htmlFor="newPassword" className="text-green-300 flex items-center gap-2">
                <UserIcon className="w-4 h-4" /> New Password
              </Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="bg-slate-800/50 border-slate-700 text-white pr-12"
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-green-400 transition-colors duration-200 p-1 rounded hover:bg-slate-700/50"
                  aria-label={showNewPassword ? "Hide password" : "Show password"}
                >
                  {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {/* Confirm Password Field */}
            <div>
              <Label htmlFor="confirmPassword" className="text-green-300 flex items-center gap-2">
                <UserIcon className="w-4 h-4" /> Confirm Password
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-slate-800/50 border-slate-700 text-white pr-12"
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-green-400 transition-colors duration-200 p-1 rounded hover:bg-slate-700/50"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className="bg-slate-700 text-white hover:bg-slate-600 border-slate-600"
            >
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={isSaving} className="bg-green-600 hover:bg-green-700">
              {isSaving ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                </div>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}