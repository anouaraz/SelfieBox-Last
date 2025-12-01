"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import axios from "axios"
import { AlertCircle, CheckCircle, Save, UserIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface UserInputs {
  name: string
  email: string
  mobile: string
  password?: string // Password can be optional for edits
  role?: string // Role might not be editable by user themselves
  [key: string]: string | undefined // Allow for optional password
}

interface InitialUserData {
  id: number
  name: string
  email: string
  mobile: string
  password?: string
  role?: string
}

interface UserFormProps {
  initialData?: InitialUserData
  isEditMode?: boolean
  onSuccess?: () => void // Callback for successful submission
  allowRoleEdit?: boolean // Whether the role field should be editable
}

const UserForm = ({ initialData, isEditMode = false, onSuccess, allowRoleEdit = false }: UserFormProps) => {
  const [inputs, setInputs] = useState<UserInputs>(
    initialData
      ? {
          name: initialData.name,
          email: initialData.email,
          mobile: initialData.mobile,
          password: "", // Password should not be pre-filled for security
          role: initialData.role || "writer",
        }
      : {
          name: "",
          email: "",
          mobile: "",
          password: "",
          role: "writer", // Default role for new users
        },
  )

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [validationErrors, setValidationErrors] = useState<{
    email?: string
    mobile?: string
    password?: string
  }>({})

  // Validation functions
  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const validateMobile = (mobile: string): boolean => {
    const cleanMobile = mobile.replace(/[\s\-()$$$$+]/g, "")
    return /^\d{8,15}$/.test(cleanMobile)
  }

  const validatePassword = (password: string, isNewUser: boolean): boolean => {
    if (isNewUser) {
      return password.length >= 6 // Require password for new users
    }
    return true // Password is optional for edits if not changed
  }

  const validateField = (name: string, value: string) => {
    const errors = { ...validationErrors }

    if (name === "email") {
      if (value && !validateEmail(value)) {
        errors.email = "Please enter a valid email address"
      } else {
        delete errors.email
      }
    }
    if (name === "mobile") {
      if (value && !validateMobile(value)) {
        errors.mobile = "Mobile number should contain 8-15 digits"
      } else {
        delete errors.mobile
      }
    }
    if (name === "password") {
      if (value && !validatePassword(value, !isEditMode)) {
        errors.password = "Password must be at least 6 characters long"
      } else {
        delete errors.password
      }
    }
    setValidationErrors(errors)
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setInputs((values) => ({ ...values, [name]: value }))
    validateField(name, value)
    if (message) setMessage(null)
  }

  const handleSelectChange = (name: string, value: string) => {
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const errors: { email?: string; mobile?: string; password?: string } = {}
    if (!inputs.name.trim()) errors.email = "Name is required"
    if (!inputs.email.trim() || !validateEmail(inputs.email)) errors.email = "Invalid email format"
    if (!inputs.mobile.trim() || !validateMobile(inputs.mobile)) errors.mobile = "Invalid mobile number format"
    if (!isEditMode && (!inputs.password || !validatePassword(inputs.password, true)))
      errors.password = "Password is required and must be at least 6 characters"
    if (isEditMode && inputs.password && !validatePassword(inputs.password, false))
      errors.password = "Password must be at least 6 characters long if provided"

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors)
      setMessage({ type: "error", text: "Please fix the validation errors below" })
      return
    }

    try {
      setIsSubmitting(true)
      setMessage(null)

      const submitData = {
        ...inputs,
        mobile: inputs.mobile.replace(/[\s\-()$$$$+]/g, ""), // Clean mobile
      }

      // Remove password if empty for edit mode
      if (isEditMode && !submitData.password) {
        delete submitData.password
      }

      let response
      if (isEditMode && initialData?.id) {
        response = await axios.put(`http://localhost/devproject/nexjsphpmysql/api/${initialData.id}/edit`, {
          id: initialData.id,
          ...submitData,
        })
      } else {
        response = await axios.post("http://localhost/devproject/nexjsphpmysql/api/", submitData)
      }

      if (response.data.status === 1) {
        setMessage({ type: "success", text: response.data.message })
        if (onSuccess) {
          setTimeout(onSuccess, 1500) // Call onSuccess after a short delay
        }
      } else {
        setMessage({ type: "error", text: response.data.message || "Failed to process user" })
      }
    } catch (error) {
      console.error("Error processing user:", error)
      setMessage({ type: "error", text: "An error occurred while processing the user" })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="bg-black/80 border-green-500/20"> {/* Green border for technician theme */}
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <div className="p-2 bg-green-500/20 rounded-lg"> {/* Green background */}
            <UserIcon className="w-5 h-5 text-green-400" /> {/* Green icon */}
          </div>
          {isEditMode ? "Edit Profile" : "Add New User"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form id="user-form" onSubmit={handleSubmit} className="space-y-6">
          {message && (
            <div
              className={`p-4 rounded-xl border flex items-center gap-3 ${
                message.type === "success"
                  ? "bg-green-950/50 border-green-500/30 text-green-300"
                  : "bg-red-950/50 border-red-500/30 text-red-300"
              }`}
            >
              {message.type === "success" ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
              <span>{message.text}</span>
            </div>
          )}

          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-green-300 font-medium mb-2"> {/* Green label */}
              Name *
            </label>
            <Input
              type="text"
              id="name"
              name="name"
              value={inputs.name}
              onChange={handleChange}
              required
              className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-green-400 focus:ring-green-400/20\"
              placeholder="Enter full name..."
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-green-300 font-medium mb-2"> {/* Green label */}
              Email *
            </label>
            <Input
              type="email"
              id="email"
              name="email"
              value={inputs.email}
              onChange={handleChange}
              required
              className={`bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-green-400 focus:ring-green-400/20 ${ /* Green focus */
                validationErrors.email ? "border-red-500/50" : ""
              }`}
              placeholder="Enter email address..."
            />
            {validationErrors.email && (
              <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.email}
              </p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <label htmlFor="mobile" className="block text-green-300 font-medium mb-2"> {/* Green label */}
              Mobile *
            </label>
            <Input
              type="tel"
              id="mobile"
              name="mobile"
              value={inputs.mobile}
              onChange={handleChange}
              required
              className={`bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-green-400 focus:ring-green-400/20 ${ /* Green focus */
                validationErrors.mobile ? "border-red-500/50" : ""
              }`}
              placeholder="Enter mobile number..."
            />
            {validationErrors.mobile && (
              <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.mobile}
              </p>
            )}
            <p className="text-xs text-gray-400 mt-1">Phone number should contain 8-15 digits only</p>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-green-300 font-medium mb-2"> {/* Green label */}
              Password {isEditMode ? "(Leave blank to keep current)" : "*"}
            </label>
            <Input
              type="password"
              id="password"
              name="password"
              value={inputs.password}
              onChange={handleChange}
              required={!isEditMode} // Required only for new users
              className={`bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-green-400 focus:ring-green-400/20 ${ /* Green focus */
                validationErrors.password ? "border-red-500/50" : ""
              }`}
              placeholder={isEditMode ? "••••••••" : "Enter password..."}
            />
            {validationErrors.password && (
              <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.password}
              </p>
            )}
          </div>

          {/* Role (only if allowed to edit) */}
          {allowRoleEdit && (
            <div>
              <label htmlFor="role" className="block text-green-300 font-medium mb-2"> {/* Green label */}
                Role *
              </label>
              <Select value={inputs.role} onValueChange={(value) => handleSelectChange("role", value)}>
                <SelectTrigger className="bg-gray-950/50 border-gray-600/50 text-white">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="writer">Writer</SelectItem>
                  <SelectItem value="admin">Administrator</SelectItem>
                  <SelectItem value="technicien">Technicien</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <button
            type="submit"
            form="user-form"
            disabled={isSubmitting || Object.keys(validationErrors).length > 0}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-500 to-green-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                {isEditMode ? "Updating..." : "Creating..."}
              </>
            ) : (
              <>
                <Save size={16} />
                {isEditMode ? "Update Profile" : "Add User"}
              </>
            )}
          </button>
        </form>
      </CardContent>
    </Card>
  )
}

export default UserForm
