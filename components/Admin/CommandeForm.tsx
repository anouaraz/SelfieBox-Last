"use client"
import { useState, useEffect, type ChangeEvent, type FormEvent } from "react"
import axios from "axios"
import { Calendar, Sparkles, AlertCircle, CheckCircle, ArrowLeft, Save, FileText } from "lucide-react" // Added CheckCircle2, XCircle
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Define interfaces for data
interface CommandeInputs {
  technician_id: string
  client_name: string
  client_contact: string
  service_type: "rental" | "sale"
  event_location: string
  event_date: string
  event_time: string
  product_id: string
  status: "installed" | "not_yet" // Added status
  [key: string]: string // All form inputs are strings
}

interface InitialCommandeData {
  id: number
  technician_id: number // Fetched as number
  client_name: string
  client_contact: string
  service_type: "rental" | "sale"
  event_location: string
  event_date: string
  event_time: string
  product_id: number // Fetched as number
  status: "installed" | "not_yet" // Added status
}

interface CommandeFormProps {
  initialData?: InitialCommandeData // Use the new interface for initial data
  isEditMode?: boolean
}

interface UserOption {
  id: number
  name: string
  role: string
}

interface ProductOption {
  id: number
  name: string
}

const CommandeForm = ({ initialData, isEditMode = false }: CommandeFormProps) => {
  const router = useRouter()
  const [inputs, setInputs] = useState<CommandeInputs>(
    initialData
      ? {
          technician_id: String(initialData.technician_id), // Convert to string for form
          client_name: initialData.client_name,
          client_contact: initialData.client_contact,
          service_type: initialData.service_type,
          event_location: initialData.event_location,
          event_date: initialData.event_date,
          event_time: initialData.event_time,
          product_id: String(initialData.product_id), // Convert to string for form
          status: initialData.status, // Set initial status
        }
      : {
          technician_id: "",
          client_name: "",
          client_contact: "",
          service_type: "rental", // Default to rental
          event_location: "",
          event_date: "",
          event_time: "",
          product_id: "",
          status: "not_yet", // Default to 'not_yet' for new commandes
        },
  )

  const [technicians, setTechnicians] = useState<UserOption[]>([])
  const [products, setProducts] = useState<ProductOption[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [validationErrors, setValidationErrors] = useState<{
    client_contact?: string
    event_date?: string
    event_time?: string
  }>({})
  const [activeSection, setActiveSection] = useState("basic")

  useEffect(() => {
    const fetchDependencies = async () => {
      try {
        const [usersRes, productsRes] = await Promise.all([
          axios.get("http://localhost/devproject/nexjsphpmysql/api/"),
          axios.get("http://localhost/devproject/nexjsphpmysql/api3/"),
        ])
        setTechnicians(usersRes.data.filter((user: UserOption) => user.role === "technicien"))
        setProducts(productsRes.data)
      } catch (error) {
        console.error("Error fetching technicians or products:", error)
        setMessage({ type: "error", text: "Failed to load form dependencies." })
      }
    }
    fetchDependencies()
  }, [])

  // Validation functions
  const validateContact = (contact: string): boolean => {
    const cleanContact = contact.replace(/[\s\-()$$$$+]/g, "")
    const phoneRegex = /^\d{8,15}$/
    return phoneRegex.test(cleanContact)
  }

  const validateDate = (date: string): boolean => {
    return /^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(new Date(date).getTime())
  }

  const validateTime = (time: string): boolean => {
    return /^\d{2}:\d{2}(:\d{2})?$/.test(time)
  }

  const validateField = (name: string, value: string) => {
    const errors = { ...validationErrors }

    if (name === "client_contact") {
      if (value && !validateContact(value)) {
        errors.client_contact = "Phone number should contain 8-15 digits"
      } else {
        delete errors.client_contact
      }
    }
    if (name === "event_date") {
      if (value && !validateDate(value)) {
        errors.event_date = "Please enter a valid date (YYYY-MM-DD)"
      } else {
        delete errors.event_date
      }
    }
    if (name === "event_time") {
      if (value && !validateTime(value)) {
        errors.event_time = "Please enter a valid time (HH:MM or HH:MM:SS)"
      } else {
        delete errors.event_time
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
      [name]: value as CommandeInputs[typeof name], // Type assertion for status
    }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const errors: { client_contact?: string; event_date?: string; event_time?: string } = {}
    if (!inputs.client_name.trim()) errors.client_contact = "Client name is required"
    if (!inputs.client_contact.trim() || !validateContact(inputs.client_contact))
      errors.client_contact = "Invalid phone number format"
    if (!inputs.event_location.trim()) errors.event_date = "Event location is required"
    if (!inputs.event_date.trim() || !validateDate(inputs.event_date)) errors.event_date = "Invalid date format"
    if (!inputs.event_time.trim() || !validateTime(inputs.event_time)) errors.event_time = "Invalid time format"
    if (!inputs.product_id) errors.event_time = "Product is required"
    if (!inputs.technician_id) errors.event_time = "Technician is required"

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
        technician_id: Number.parseInt(inputs.technician_id),
        product_id: Number.parseInt(inputs.product_id),
        client_contact: inputs.client_contact.replace(/[\s\-()$$$$+]/g, ""), // Clean contact
      }

      let response
      if (isEditMode && initialData?.id) {
        response = await axios.put(`http://localhost/devproject/nexjsphpmysql/api5/${initialData.id}/edit`, {
          id: initialData.id,
          ...submitData,
        })
      } else {
        response = await axios.post("http://localhost/devproject/nexjsphpmysql/api5/", submitData)
      }

      if (response.data.status === 1) {
        setMessage({ type: "success", text: response.data.message })
        setTimeout(() => {
          router.push("/admin/commande")
        }, 2000)
      } else {
        setMessage({ type: "error", text: response.data.message || "Failed to process commande" })
      }
    } catch (error) {
      console.error("Error processing commande:", error)
      setMessage({ type: "error", text: "An error occurred while processing the commande" })
    } finally {
      setIsSubmitting(false)
    }
  }

  const sections = [
    { id: "basic", label: "Basic Information", icon: FileText },
    { id: "event", label: "Event Details", icon: Calendar },
  ]

  const completionPercentage = () => {
    let completed = 0
    const totalFields = 9 // client_name, client_contact, service_type, event_location, event_date, event_time, product_id, technician_id, status

    if (inputs.client_name.trim()) completed++
    if (inputs.client_contact.trim() && !validationErrors.client_contact) completed++
    if (inputs.service_type.trim()) completed++
    if (inputs.event_location.trim()) completed++
    if (inputs.event_date.trim() && !validationErrors.event_date) completed++
    if (inputs.event_time.trim() && !validationErrors.event_time) completed++
    if (inputs.product_id.trim()) completed++
    if (inputs.technician_id.trim()) completed++
    if (inputs.status.trim()) completed++ // Check status field

    return Math.round((completed / totalFields) * 100)
  }

  return (
    <main className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-black"></div>

      {/* Creative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

        {/* Floating sparkles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            <Sparkles className="w-4 h-4 text-pink-400/30 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="sticky top-0 z-20 backdrop-blur-xl bg-gray-900/80 border-b border-pink-500/20">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Moved Link component here */}
                <Link
                  href="/admin/commande"
                  className="p-2 bg-pink-950/50 hover:bg-pink-900 text-pink-300 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <ArrowLeft size={20} />
                </Link>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent">
                    {isEditMode ? "Edit Commande" : "Add New Commande"}
                  </h1>
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-gray-400 text-sm">Progression: {completionPercentage()}%</p>
                    <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300"
                        style={{ width: `${completionPercentage()}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  form="commande-form"
                  disabled={isSubmitting || Object.keys(validationErrors).length > 0}
                  className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      {isEditMode ? "Updating..." : "Creating..."}
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      {isEditMode ? "Update Commande" : "Add Commande"}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main content area, now without top padding */}
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="bg-gradient-to-br from-black/80 to-black/40 backdrop-blur-sm rounded-xl border border-pink-500/20 p-4">
                  <h3 className="text-lg font-semibold text-white mb-4">Sections</h3>
                  <nav className="space-y-2">
                    {sections.map((section) => {
                      const Icon = section.icon
                      return (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                            activeSection === section.id
                              ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                              : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                          }`}
                        >
                          <Icon size={18} />
                          <span className="text-sm font-medium">{section.label}</span>
                        </button>
                      )
                    })}
                  </nav>
                </div>
              </div>
            </div>

            {/* Main Form */}
            <div className="lg:col-span-3">
              <form id="commande-form" onSubmit={handleSubmit} className="space-y-6">
                {/* Message */}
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

                {/* Basic Information */}
                {activeSection === "basic" && (
                  <Card className="bg-black/80 border-pink-500/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-white">
                        <div className="p-2 bg-pink-500/20 rounded-lg">
                          <FileText className="w-5 h-5 text-pink-400" />
                        </div>
                        Basic Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Client Name */}
                      <div>
                        <label htmlFor="client_name" className="block text-pink-300 font-medium mb-2">
                          Client Name *
                        </label>
                        <Input
                          type="text"
                          id="client_name"
                          name="client_name"
                          value={inputs.client_name}
                          onChange={handleChange}
                          required
                          className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                          placeholder="Enter client's full name..."
                        />
                      </div>

                      {/* Client Contact */}
                      <div>
                        <label htmlFor="client_contact" className="block text-pink-300 font-medium mb-2">
                          Client Contact *
                        </label>
                        <Input
                          type="tel"
                          id="client_contact"
                          name="client_contact"
                          value={inputs.client_contact}
                          onChange={handleChange}
                          required
                          className={`bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20 ${
                            validationErrors.client_contact ? "border-red-500/50" : ""
                          }`}
                          placeholder="Enter client's mobile number..."
                        />
                        {validationErrors.client_contact && (
                          <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {validationErrors.client_contact}
                          </p>
                        )}
                        <p className="text-xs text-gray-400 mt-1">Phone number should contain 8-15 digits only</p>
                      </div>

                      {/* Service Type */}
                      <div>
                        <label htmlFor="service_type" className="block text-pink-300 font-medium mb-2">
                          Service Type *
                        </label>
                        <Select
                          value={inputs.service_type}
                          onValueChange={(value) => handleSelectChange("service_type", value)}
                        >
                          <SelectTrigger className="bg-gray-950/50 border-gray-600/50 text-white">
                            <SelectValue placeholder="Select a service type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="rental">Rental</SelectItem>
                            <SelectItem value="sale">Sale</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Product */}
                      <div>
                        <label htmlFor="product_id" className="block text-pink-300 font-medium mb-2">
                          Product *
                        </label>
                        <Select
                          value={inputs.product_id}
                          onValueChange={(value) => handleSelectChange("product_id", value)}
                        >
                          <SelectTrigger className="bg-gray-950/50 border-gray-600/50 text-white">
                            <SelectValue placeholder="Select a product" />
                          </SelectTrigger>
                          <SelectContent>
                            {products.map((product) => (
                              <SelectItem key={product.id} value={String(product.id)}>
                                {product.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Technician */}
                      <div>
                        <label htmlFor="technician_id" className="block text-pink-300 font-medium mb-2">
                          Technician *
                        </label>
                        <Select
                          value={inputs.technician_id}
                          onValueChange={(value) => handleSelectChange("technician_id", value)}
                        >
                          <SelectTrigger className="bg-gray-950/50 border-gray-600/50 text-white">
                            <SelectValue placeholder="Select a technician" />
                          </SelectTrigger>
                          <SelectContent>
                            {technicians.map((tech) => (
                              <SelectItem key={tech.id} value={String(tech.id)}>
                                {tech.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Status */}
                      <div>
                        <label htmlFor="status" className="block text-pink-300 font-medium mb-2">
                          Status *
                        </label>
                        <Select value={inputs.status} onValueChange={(value) => handleSelectChange("status", value)}>
                          <SelectTrigger className="bg-gray-950/50 border-gray-600/50 text-white">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="not_yet">Not Yet</SelectItem>
                            <SelectItem value="installed">Installed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Event Details */}
                {activeSection === "event" && (
                  <Card className="bg-black/80 border-pink-500/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-white">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                          <Calendar className="w-5 h-5 text-blue-400" />
                        </div>
                        Event Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Event Location */}
                      <div>
                        <label htmlFor="event_location" className="block text-pink-300 font-medium mb-2">
                          Event Location *
                        </label>
                        <Input
                          type="text"
                          id="event_location"
                          name="event_location"
                          value={inputs.event_location}
                          onChange={handleChange}
                          required
                          className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                          placeholder="Enter event location..."
                        />
                      </div>

                      {/* Event Date */}
                      <div>
                        <label htmlFor="event_date" className="block text-pink-300 font-medium mb-2">
                          Event Date *
                        </label>
                        <Input
                          type="date"
                          id="event_date"
                          name="event_date"
                          value={inputs.event_date}
                          onChange={handleChange}
                          required
                          className={`bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20 ${
                            validationErrors.event_date ? "border-red-500/50" : ""
                          }`}
                        />
                        {validationErrors.event_date && (
                          <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {validationErrors.event_date}
                          </p>
                        )}
                      </div>

                      {/* Event Time */}
                      <div>
                        <label htmlFor="event_time" className="block text-pink-300 font-medium mb-2">
                          Event Time *
                        </label>
                        <Input
                          type="time"
                          id="event_time"
                          name="event_time"
                          value={inputs.event_time}
                          onChange={handleChange}
                          required
                          className={`bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20 ${
                            validationErrors.event_time ? "border-red-500/50" : ""
                          }`}
                        />
                        {validationErrors.event_time && (
                          <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {validationErrors.event_time}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default CommandeForm
