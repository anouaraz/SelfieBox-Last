"use client"

import { useState, useEffect, type ChangeEvent, type FormEvent } from "react"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  Loader2,
  Save,
  User,
  Mail,
  Phone,
  Lock,
  Shield,
  Sparkles,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
} from "lucide-react"

interface UserData {
  id?: number | string
  name: string
  email: string
  mobile: string
  password: string
  role: string
  [key: string]: string | number | undefined
}

export default function EditUser() {
  const [inputs, setInputs] = useState<UserData>({
    name: "",
    email: "",
    mobile: "",
    password: "",
    role: "writer",
  })

  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Add validation state
  const [validationErrors, setValidationErrors] = useState<{
    email?: string
    mobile?: string
    password?: string
  }>({})

  const { id } = useParams()
  const router = useRouter()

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

  // Password validation function
  const validatePassword = (password: string): boolean => {
    return password.length >= 6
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

    if (name === "password") {
      if (value && !validatePassword(value)) {
        errors.password = "Password must be at least 6 characters long"
      } else {
        delete errors.password
      }
    }

    setValidationErrors(errors)
  }

  useEffect(() => {
    getUser()
  }, [id])

  async function getUser() {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api/${id}`)
      setInputs(response.data)
    } catch (err) {
      console.error("Error fetching user:", err)
      setError("Failed to load user data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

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
    const errors: { email?: string; mobile?: string; password?: string } = {}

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

    if (!validatePassword(inputs.password)) {
      errors.password = "Password must be at least 6 characters long"
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors)
      setMessage({ type: "error", text: "Please fix the validation errors below" })
      return
    }

    try {
      setSaving(true)
      setMessage(null)

      const submitData = {
        ...inputs,
        email: inputs.email.trim(), // Ensure no trailing spaces
        mobile: inputs.mobile.replace(/[\s\-$$$$+]/g, ""), // Clean phone number
      }

      const response = await axios.put(`http://localhost/devproject/nexjsphpmysql/api/`, submitData)

      if (response.data.status === 1) {
        setMessage({ type: "success", text: "User updated successfully!" })
        setTimeout(() => {
          router.push("/admin/users")
        }, 2000)
      } else {
        setMessage({ type: "error", text: response.data.message || "Failed to update user" })
      }
    } catch (err) {
      console.error("Error updating user:", err)
      setMessage({ type: "error", text: "An error occurred while updating the user" })
    } finally {
      setSaving(false)
    }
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
            href="/admin/users"
            className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-8 transition-all duration-300 hover:translate-x-1"
          >
            <ArrowLeft size={18} className="mr-2" /> Back to users
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30">
                <Sparkles className="w-6 h-6 text-pink-400" />
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-pink-200 to-pink-400 bg-clip-text text-transparent">
                Edit User
              </h1>
            </div>
            <p className="text-gray-400 text-lg ml-14">Update user account information for the SelfieBox platform</p>
          </div>

          <div className="w-full max-w-none">
            <div className="relative overflow-hidden rounded-2xl border border-pink-500/20 bg-black/40 backdrop-blur-xl shadow-2xl shadow-pink-900/20">
              {/* Card header with gradient */}
              <div className="relative p-6 lg:p-8 pb-6 bg-gradient-to-r from-pink-500/10 via-purple-500/5 to-pink-500/10 border-b border-pink-500/20">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-500/10 via-transparent to-transparent"></div>
                <div className="relative">
                  <h2 className="text-2xl font-semibold text-white mb-2">User Information</h2>
                  <p className="text-pink-300/70">Update the details below to modify the user account</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-sm text-pink-300/70">User ID:</span>
                    <span className="text-sm font-mono text-pink-300 bg-pink-500/10 px-2 py-1 rounded border border-pink-500/20">
                      {id}
                    </span>
                  </div>
                </div>
              </div>

              {/* Form content */}
              <div className="p-6 lg:p-8">
                {loading ? (
                  <div className="flex justify-center items-center h-60">
                    <Loader2 className="h-8 w-8 text-pink-500 animate-spin" />
                  </div>
                ) : error ? (
                  <div className="p-8 text-center">
                    <p className="text-red-400">{error}</p>
                    <button
                      onClick={getUser}
                      className="mt-4 px-4 py-2 bg-pink-800/50 hover:bg-pink-700/50 rounded-lg transition-colors"
                    >
                      Try Again
                    </button>
                  </div>
                ) : (
                  <>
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
                          <label
                            htmlFor="name"
                            className="flex items-center gap-2 text-sm font-medium text-pink-300 mb-3"
                          >
                            <User className="w-4 h-4" />
                            Full Name
                          </label>
                          <div className="relative group">
                            <input
                              type="text"
                              name="name"
                              id="name"
                              className="w-full px-4 py-4 bg-black/50 border border-pink-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 text-white placeholder-gray-400 transition-all duration-300 group-hover:border-pink-500/40"
                              placeholder="Enter full name..."
                              onChange={handleChange}
                              value={inputs.name || ""}
                              required
                            />
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="email"
                            className="flex items-center gap-2 text-sm font-medium text-pink-300 mb-3"
                          >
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
                              placeholder="Enter email address..."
                              onChange={handleChange}
                              value={inputs.email || ""}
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
                              placeholder="Enter mobile number..."
                              onChange={handleChange}
                              value={inputs.mobile || ""}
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
                            Password
                          </label>
                          <div className="relative group">
                            <input
                              type={showPassword ? "text" : "password"}
                              name="password"
                              id="password"
                              className={`w-full px-4 py-4 pr-12 bg-black/50 border rounded-xl focus:outline-none focus:ring-2 text-white placeholder-gray-400 transition-all duration-300 group-hover:border-pink-500/40 ${
                                validationErrors.password
                                  ? "border-red-500/50 focus:ring-red-500/50 focus:border-red-500/50"
                                  : "border-pink-500/30 focus:ring-pink-500/50 focus:border-pink-500/50"
                              }`}
                              placeholder="Enter secure password..."
                              onChange={handleChange}
                              value={inputs.password || ""}
                              required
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
                          {validationErrors.password && (
                            <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                              <AlertCircle className="w-4 h-4" />
                              {validationErrors.password}
                            </p>
                          )}
                          <p className="text-xs text-pink-300/50 mt-2">
                            Password is {showPassword ? "visible" : "hidden"}. Must be at least 6 characters.
                          </p>
                        </div>

                        <div className="space-y-2 lg:col-span-2">
                          <label
                            htmlFor="role"
                            className="flex items-center gap-2 text-sm font-medium text-pink-300 mb-3"
                          >
                            <Shield className="w-4 h-4" />
                            User Role
                          </label>
                          <div className="relative group max-w-md">
                            <select
                              name="role"
                              id="role"
                              value={inputs.role}
                              onChange={(e) => setInputs((values) => ({ ...values, role: e.target.value }))}
                              className="w-full px-4 py-4 bg-black/50 border border-pink-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 text-white transition-all duration-300 group-hover:border-pink-500/40"
                              required
                            >
                              <option value="writer">Writer</option>
                              <option value="admin">Administrator</option>
                              <option value="technicien">Technicien</option> {/* This option is already here */}
                            </select>
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                          </div>
                          <p className="text-xs text-pink-300/50 mt-2">
                            Choose the appropriate role for this user's access level
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end pt-6">
                        <button
                          type="submit"
                          disabled={saving || Object.keys(validationErrors).length > 0}
                          className="relative group px-10 py-4 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/30 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            {saving ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Updating User...
                              </>
                            ) : (
                              <>
                                <Save className="w-4 h-4" />
                                Update User
                              </>
                            )}
                          </span>
                          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
