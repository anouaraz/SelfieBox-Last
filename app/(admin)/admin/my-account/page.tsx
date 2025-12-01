"use client"

import { useState, useEffect, type ChangeEvent, type FormEvent } from "react"
import axios from "axios"
import Link from "next/link"
import { ArrowLeft, User, Mail, Phone, Lock, Eye, EyeOff, Save, AlertCircle, CheckCircle } from "lucide-react"

// Define the interface for our form inputs
interface UserData {
  id: number
  name: string
  email: string
  mobile: string
  password: string
  role: string
  created_at?: string
  updated_at?: string
}

interface FormInputs {
  name: string
  email: string
  mobile: string
  password: string
  confirmPassword: string
  [key: string]: string
}

const MyAccountPage = () => {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [inputs, setInputs] = useState<FormInputs>({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Add validation state
  const [validationErrors, setValidationErrors] = useState<{
    email?: string
    mobile?: string
  }>({})

  // Email validation function
  const validateEmail = (email: string): boolean => {
    // Remove any spaces first
    const cleanEmail = email.trim()
    // Check for spaces in the email
    if (cleanEmail.includes(" ")) {
      return false
    }
    // Standard email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(cleanEmail)
  }

  // Phone validation function
  const validatePhone = (phone: string): boolean => {
    // Remove common formatting characters and check if remaining are digits
    const cleanPhone = phone.replace(/[\s\-$$$$+]/g, "")
    // Check if it contains only digits and has reasonable length
    const phoneRegex = /^\d{8,15}$/
    return phoneRegex.test(cleanPhone)
  }

  // Real-time validation function
  const validateField = (name: string, value: string) => {
    const errors = { ...validationErrors }

    if (name === "email") {
      if (value && !validateEmail(value)) {
        if (value.includes(" ")) {
          errors.email = "Email address cannot contain spaces"
        } else {
          errors.email = "Please enter a valid email address"
        }
      } else {
        delete errors.email
      }
    }

    if (name === "mobile") {
      if (value && !validatePhone(value)) {
        errors.mobile = "Phone number should contain only digits (8-15 digits)"
      } else {
        delete errors.mobile
      }
    }

    setValidationErrors(errors)
  }

  // Get current user ID - you might get this from auth context, localStorage, or session
  // For now, I'll assume you have a way to get the current user ID
  const getCurrentUserId = () => {
    // Replace this with your actual method to get current user ID
    // This could be from localStorage, auth context, JWT token, etc.
    return localStorage.getItem("currentUserId") || "1" // fallback to user ID 1 for demo
  }

  // Fetch current user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsLoading(true)
        const userId = getCurrentUserId()
        const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api/${userId}`)

        if (response.data) {
          setUserData(response.data)
          setInputs({
            name: response.data.name || "",
            email: response.data.email || "",
            mobile: response.data.mobile || "",
            password: "",
            confirmPassword: "",
          })
        }
      } catch (error) {
        console.error("Error fetching user data:", error)
        setMessage({ type: "error", text: "Failed to load your account information" })
      } finally {
        setIsLoading(false)
      }
    }

    fetchUserData()
  }, [])

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const name = event.target.name
    const value = event.target.value

    // For email, prevent spaces from being typed
    if (name === "email" && value.includes(" ")) {
      return // Don't update state if email contains spaces
    }

    // For mobile, only allow digits and common formatting characters
    if (name === "mobile") {
      const allowedChars = /^[\d\s\-$$$$+]*$/
      if (!allowedChars.test(value)) {
        return // Don't update state if mobile contains invalid characters
      }
    }

    setInputs((values) => ({ ...values, [name]: value }))

    // Validate field in real-time
    validateField(name, value)

    // Clear any existing messages when user starts typing
    if (message) {
      setMessage(null)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Validate all fields before submission
    const errors: { email?: string; mobile?: string } = {}

    if (!validateEmail(inputs.email)) {
      if (inputs.email.includes(" ")) {
        errors.email = "Email address cannot contain spaces"
      } else {
        errors.email = "Please enter a valid email address"
      }
    }

    if (!validatePhone(inputs.mobile)) {
      errors.mobile = "Phone number should contain only digits (8-15 digits)"
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors)
      setMessage({ type: "error", text: "Please fix the validation errors below" })
      return
    }

    // Validate passwords match if password is being changed
    if (inputs.password && inputs.password !== inputs.confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match" })
      return
    }

    // Validate password length if being changed
    if (inputs.password && inputs.password.length < 6) {
      setMessage({ type: "error", text: "Password must be at least 6 characters long" })
      return
    }

    try {
      setIsSaving(true)
      setMessage(null)

      const updateData = {
        id: userData?.id,
        name: inputs.name,
        email: inputs.email.trim(), // Ensure no trailing spaces
        mobile: inputs.mobile.replace(/[\s\-$$$$+]/g, ""), // Clean phone number
        // Only include password if it's being changed
        password: inputs.password || userData?.password,
        role: userData?.role, // Keep existing role
      }

      const response = await axios.put("http://localhost/devproject/nexjsphpmysql/api/", updateData)

      if (response.data.status === 1) {
        setMessage({ type: "success", text: "Your account has been updated successfully!" })
        // Clear password fields after successful update
        setInputs((prev) => ({ ...prev, password: "", confirmPassword: "" }))
        // Clear validation errors
        setValidationErrors({})
      } else {
        setMessage({ type: "error", text: response.data.message || "Failed to update your account" })
      }
    } catch (error) {
      console.error("Error updating account:", error)
      setMessage({ type: "error", text: "An error occurred while updating your account" })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="h-full w-full relative overflow-hidden flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-pink-400/30 border-t-pink-400 rounded-full animate-spin"></div>
          <p className="text-pink-300">Loading your account information...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full w-full relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-pink-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-40 right-20 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-pink-400/5 rounded-full blur-3xl"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(236,72,153,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(236,72,153,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="relative z-10 h-full overflow-y-auto">
        <div className="max-w-full p-6 lg:p-8">
          <Link
            href="/admin"
            className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-8 transition-all duration-300 hover:translate-x-1"
          >
            <ArrowLeft size={18} className="mr-2" /> Back to Dashboard
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30">
                <User className="w-6 h-6 text-pink-400" />
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-pink-200 to-pink-400 bg-clip-text text-transparent">
                My Account
              </h1>
            </div>
            <p className="text-gray-400 text-lg ml-14">Manage your personal information and account settings</p>
          </div>

          {/* Display current user info */}
          {userData && (
            <div className="mb-6 p-4 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl border border-pink-500/20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{userData.name}</h3>
                  <p className="text-pink-300/70 text-sm">
                    {userData.role === "admin" ? "Administrator" : "Writer"} • Member since{" "}
                    {userData.created_at ? new Date(userData.created_at).toLocaleDateString() : "N/A"}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="w-full max-w-none">
            <div className="relative overflow-hidden rounded-2xl border border-pink-500/20 bg-black/40 backdrop-blur-xl shadow-2xl shadow-pink-900/20">
              {/* Card header with gradient */}
              <div className="relative p-6 lg:p-8 pb-6 bg-gradient-to-r from-pink-500/10 via-purple-500/5 to-pink-500/10 border-b border-pink-500/20">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-500/10 via-transparent to-transparent"></div>
                <div className="relative">
                  <h2 className="text-2xl font-semibold text-white mb-2">Account Information</h2>
                  <p className="text-pink-300/70">Update your personal details below</p>
                </div>
              </div>

              {/* Form content */}
              <div className="p-6 lg:p-8">
                {/* Message display */}
                {message && (
                  <div
                    className={`mb-6 p-4 rounded-xl border flex items-center gap-3 ${
                      message.type === "success"
                        ? "bg-green-950/50 border-green-500/30 text-green-300"
                        : "bg-red-950/50 border-red-500/30 text-red-300"
                    }`}
                  >
                    {message.type === "success" ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    <span>{message.text}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    <div className="space-y-2">
                      <label htmlFor="name" className="flex items-center gap-2 text-sm font-medium text-pink-300 mb-3">
                        <User className="w-4 h-4" />
                        Full Name
                      </label>
                      <div className="relative group">
                        <input
                          type="text"
                          name="name"
                          id="name"
                          className="w-full px-4 py-4 bg-black/50 border border-pink-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 text-white placeholder-gray-400 transition-all duration-300 group-hover:border-pink-500/40"
                          placeholder="Enter your full name..."
                          onChange={handleChange}
                          value={inputs.name}
                          required
                        />
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-pink-300 mb-3">
                        <Mail className="w-4 h-4" />
                        Email Address
                      </label>
                      <div className="relative group">
                        <input
                          type="email"
                          name="email"
                          id="email"
                          className={`w-full px-4 py-4 bg-black/50 border rounded-xl focus:outline-none focus:ring-2 text-white placeholder-gray-400 transition-all duration-300 group-hover:border-pink-500/40 ${
                            validationErrors.email
                              ? "border-red-500/50 focus:ring-red-500/50 focus:border-red-500/50"
                              : "border-pink-500/30 focus:ring-pink-500/50 focus:border-pink-500/50"
                          }`}
                          placeholder="Enter your email address..."
                          onChange={handleChange}
                          value={inputs.email}
                          required
                        />
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      </div>
                      {validationErrors.email && (
                        <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {validationErrors.email}
                        </p>
                      )}
                      <p className="text-xs text-pink-300/50 mt-1">
                        Email must be valid format without spaces (e.g., user@example.com)
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="mobile"
                        className="flex items-center gap-2 text-sm font-medium text-pink-300 mb-3"
                      >
                        <Phone className="w-4 h-4" />
                        Mobile Number
                      </label>
                      <div className="relative group">
                        <input
                          type="tel"
                          name="mobile"
                          id="mobile"
                          className={`w-full px-4 py-4 bg-black/50 border rounded-xl focus:outline-none focus:ring-2 text-white placeholder-gray-400 transition-all duration-300 group-hover:border-pink-500/40 ${
                            validationErrors.mobile
                              ? "border-red-500/50 focus:ring-red-500/50 focus:border-red-500/50"
                              : "border-pink-500/30 focus:ring-pink-500/50 focus:border-pink-500/50"
                          }`}
                          placeholder="Enter your mobile number..."
                          onChange={handleChange}
                          value={inputs.mobile}
                          required
                        />
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      </div>
                      {validationErrors.mobile && (
                        <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {validationErrors.mobile}
                        </p>
                      )}
                      <p className="text-xs text-pink-300/50 mt-1">Phone number should contain 8-15 digits only</p>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="password"
                        className="flex items-center gap-2 text-sm font-medium text-pink-300 mb-3"
                      >
                        <Lock className="w-4 h-4" />
                        New Password (optional)
                      </label>
                      <div className="relative group">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          id="password"
                          className="w-full px-4 py-4 pr-12 bg-black/50 border border-pink-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 text-white placeholder-gray-400 transition-all duration-300 group-hover:border-pink-500/40"
                          placeholder="Leave blank to keep current password..."
                          onChange={handleChange}
                          value={inputs.password}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-pink-400 hover:text-pink-300 transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      </div>
                      <p className="text-xs text-pink-300/50 mt-2">Leave blank to keep your current password</p>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="confirmPassword"
                        className="flex items-center gap-2 text-sm font-medium text-pink-300 mb-3"
                      >
                        <Lock className="w-4 h-4" />
                        Confirm New Password
                      </label>
                      <div className="relative group">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          name="confirmPassword"
                          id="confirmPassword"
                          className="w-full px-4 py-4 pr-12 bg-black/50 border border-pink-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 text-white placeholder-gray-400 transition-all duration-300 group-hover:border-pink-500/40"
                          placeholder="Confirm your new password..."
                          onChange={handleChange}
                          value={inputs.confirmPassword}
                          disabled={!inputs.password}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-pink-400 hover:text-pink-300 transition-colors disabled:opacity-50"
                          disabled={!inputs.password}
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-6">
                    <button
                      type="submit"
                      disabled={isSaving || Object.keys(validationErrors).length > 0}
                      className="relative group px-10 py-4 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {isSaving ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4" />
                            Save Changes
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyAccountPage
