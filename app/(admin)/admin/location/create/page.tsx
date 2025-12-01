"use client"

import type React from "react"
import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import axios from "axios"
import {
  ArrowLeft,
  X,
  Save,
  Eye,
  ImageIcon,
  FileText,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Link2Icon as LinkIcon2,
  Package,
  DollarSign,
  Star,
  Video,
  Plus,
  Upload,
  Camera,
  Loader2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FormData {
  name: string
  description: string
  image_url: string
  video_url: string
  type: string
  package_price: string
  includes_list: string
  features_list: string
  gallery_images: string
  slug: string
}

interface CloudinaryResponse {
  secure_url: string
  public_id: string
  [key: string]: any
}

const productTypes = [
  "Cabines Classiques",
  "Cabines Modernes",
  "Cabines Open-Air",
  "Cabines Thématiques",
  "Cabines Interactives",
  "Cabines Innovantes",
]

export default function CreateProductPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: "",
    description: "",
    image_url: "",
    video_url: "",
    type: "",
    package_price: "",
    includes_list: "",
    features_list: "",
    gallery_images: "",
    slug: "",
  })

  const [mainImageMode, setMainImageMode] = useState<"url" | "upload">("url")
  const [galleryImageMode, setGalleryImageMode] = useState<"url" | "upload">("url")
  const [uploadingMainImage, setUploadingMainImage] = useState(false)
  const [uploadingGalleryImage, setUploadingGalleryImage] = useState(false)

  const mainImageFileRef = useRef<HTMLInputElement>(null)
  const galleryImageFileRef = useRef<HTMLInputElement>(null)

  // Arrays for managing list items
  const [includesList, setIncludesList] = useState<string[]>([])
  const [featuresList, setFeaturesList] = useState<string[]>([])
  const [galleryImagesList, setGalleryImagesList] = useState<string[]>([])

  // Input states for adding new items
  const [newInclude, setNewInclude] = useState("")
  const [newFeature, setNewFeature] = useState("")
  const [newGalleryImage, setNewGalleryImage] = useState("")

  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [activeSection, setActiveSection] = useState("basic")

  // Cloudinary upload function
  const uploadToCloudinary = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("upload_preset", "blog_images") // Replace with your Cloudinary upload preset

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/dyoi6yu3r/image/upload`, // Replace with your cloud name
        {
          method: "POST",
          body: formData,
        },
      )

      if (!response.ok) {
        throw new Error("Upload failed")
      }

      const data: CloudinaryResponse = await response.json()
      return data.secure_url
    } catch (error) {
      console.error("Cloudinary upload error:", error)
      throw new Error("Failed to upload image")
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Auto-generate slug from name
    if (name === "name" && !formData.slug) {
      const autoSlug = value
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")

      setFormData((prev) => ({
        ...prev,
        slug: autoSlug,
      }))
    }
  }

  // Handle main image file upload
  const handleMainImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setMessage({ type: "error", text: "Veuillez sélectionner un fichier image valide" })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: "error", text: "La taille du fichier ne doit pas dépasser 5MB" })
      return
    }

    setUploadingMainImage(true)
    try {
      const imageUrl = await uploadToCloudinary(file)
      setFormData((prev) => ({ ...prev, image_url: imageUrl }))
      setMessage({ type: "success", text: "Image principale uploadée avec succès!" })
    } catch (error) {
      setMessage({ type: "error", text: "Erreur lors de l'upload de l'image principale" })
    } finally {
      setUploadingMainImage(false)
    }
  }

  // Handle gallery image file upload
  const handleGalleryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setMessage({ type: "error", text: "Veuillez sélectionner un fichier image valide" })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: "error", text: "La taille du fichier ne doit pas dépasser 5MB" })
      return
    }

    setUploadingGalleryImage(true)
    try {
      const imageUrl = await uploadToCloudinary(file)
      setGalleryImagesList((prev) => [...prev, imageUrl])
      setMessage({ type: "success", text: "Image ajoutée à la galerie avec succès!" })
      // Reset file input
      if (galleryImageFileRef.current) {
        galleryImageFileRef.current.value = ""
      }
    } catch (error) {
      setMessage({ type: "error", text: "Erreur lors de l'upload de l'image" })
    } finally {
      setUploadingGalleryImage(false)
    }
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Functions for managing includes
  const addInclude = () => {
    if (newInclude.trim() && !includesList.includes(newInclude.trim())) {
      setIncludesList((prev) => [...prev, newInclude.trim()])
      setNewInclude("")
    }
  }

  const removeInclude = (index: number) => {
    setIncludesList((prev) => prev.filter((_, i) => i !== index))
  }

  // Functions for managing features
  const addFeature = () => {
    if (newFeature.trim() && !featuresList.includes(newFeature.trim())) {
      setFeaturesList((prev) => [...prev, newFeature.trim()])
      setNewFeature("")
    }
  }

  const removeFeature = (index: number) => {
    setFeaturesList((prev) => prev.filter((_, i) => i !== index))
  }

  // Functions for managing gallery images
  const addGalleryImage = () => {
    if (newGalleryImage.trim() && !galleryImagesList.includes(newGalleryImage.trim())) {
      setGalleryImagesList((prev) => [...prev, newGalleryImage.trim()])
      setNewGalleryImage("")
    }
  }

  const removeGalleryImage = (index: number) => {
    setGalleryImagesList((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const submitData = {
        ...formData,
        includes_list: JSON.stringify(includesList),
        features_list: JSON.stringify(featuresList),
        gallery_images: JSON.stringify(galleryImagesList),
      }

      const response = await axios.post("http://localhost/devproject/nexjsphpmysql/api3/", submitData, {
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (response.data.status === 1) {
        setMessage({ type: "success", text: "Produit créé avec succès!" })
        setTimeout(() => {
          router.push("/admin/location")
        }, 2000)
      } else {
        setMessage({ type: "error", text: response.data.message || "Échec de la création du produit" })
      }
    } catch (error) {
      console.error("Error creating product:", error)
      setMessage({ type: "error", text: "Une erreur s'est produite lors de la création" })
    } finally {
      setIsLoading(false)
    }
  }

  const sections = [
    { id: "basic", label: "Informations de base", icon: FileText },
    { id: "pricing", label: "Prix & Type", icon: DollarSign },
    { id: "media", label: "Médias", icon: ImageIcon },
    { id: "features", label: "Caractéristiques", icon: Star },
    { id: "includes", label: "Inclus dans le package", icon: Package },
  ]

  const completionPercentage = () => {
    let completed = 0
    const total = 6

    if (formData.name.trim()) completed++
    if (formData.description.trim()) completed++
    if (formData.type.trim()) completed++
    if (formData.package_price.trim()) completed++
    if (formData.slug.trim()) completed++
    if (includesList.length > 0 || featuresList.length > 0) completed++

    return Math.round((completed / total) * 100)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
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
                <Link
                  href="/admin/location"
                  className="p-2 bg-pink-950/50 hover:bg-pink-900 text-pink-300 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <ArrowLeft size={20} />
                </Link>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent">
                    Créer un nouveau produit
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
                {formData.slug && (
                  <Link
                    href={`/nos-bornes/${formData.slug}`}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-700/50 hover:bg-blue-600/50 text-blue-300 rounded-lg transition-colors"
                  >
                    <Eye size={16} />
                    Aperçu
                  </Link>
                )}
                <button
                  type="submit"
                  form="create-form"
                  disabled={isLoading || !formData.name.trim() || !formData.description.trim() || !formData.slug.trim()}
                  className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Création...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      Créer le produit
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">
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

                  {/* URL Preview */}
                  {formData.slug && (
                    <div className="mt-6 pt-4 border-t border-gray-700">
                      <h4 className="text-sm font-medium text-gray-400 mb-2">URL du produit</h4>
                      <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-600/30">
                        <div className="flex items-center gap-2 text-xs">
                          <LinkIcon2 className="w-3 h-3 text-blue-400" />
                          <span className="text-gray-400">
                            selfieBox.com/location/<span className="text-blue-400 font-medium">{formData.slug}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Main Form */}
            <div className="lg:col-span-3">
              <form id="create-form" onSubmit={handleSubmit} className="space-y-6">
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
                        Informations de base
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-pink-300 font-medium mb-2">
                          Nom du produit *
                        </label>
                        <Input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                          placeholder="Ex: Le Miroir Magique"
                        />
                      </div>

                      {/* Slug */}
                      <div>
                        <label htmlFor="slug" className="block text-pink-300 font-medium mb-2">
                          Slug de l'URL *
                        </label>
                        <Input
                          type="text"
                          id="slug"
                          name="slug"
                          value={formData.slug}
                          onChange={handleInputChange}
                          required
                          pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
                          className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                          placeholder="miroir-magique"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                          Utilisez uniquement des lettres minuscules, chiffres et tirets
                        </p>
                      </div>

                      {/* Description */}
                      <div>
                        <label htmlFor="description" className="block text-pink-300 font-medium mb-2">
                          Description du produit *
                        </label>
                        <Textarea
                          id="description"
                          name="description"
                          value={formData.description}
                          onChange={handleInputChange}
                          required
                          rows={4}
                          className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                          placeholder="Description détaillée du produit..."
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Pricing & Type */}
                {activeSection === "pricing" && (
                  <Card className="bg-black/80 border-pink-500/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-white">
                        <div className="p-2 bg-green-500/20 rounded-lg">
                          <DollarSign className="w-5 h-5 text-green-400" />
                        </div>
                        Prix & Type
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Type */}
                      <div>
                        <label htmlFor="type" className="block text-pink-300 font-medium mb-2">
                          Type de produit *
                        </label>
                        <Select value={formData.type} onValueChange={(value) => handleSelectChange("type", value)}>
                          <SelectTrigger className="bg-gray-950/50 border-gray-600/50 text-white">
                            <SelectValue placeholder="Sélectionnez un type" />
                          </SelectTrigger>
                          <SelectContent>
                            {productTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Package Price */}
                      <div>
                        <label htmlFor="package_price" className="block text-pink-300 font-medium mb-2">
                          Prix du package *
                        </label>
                        <Input
                          type="text"
                          id="package_price"
                          name="package_price"
                          value={formData.package_price}
                          onChange={handleInputChange}
                          required
                          className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                          placeholder="À partir de 6000 MAD"
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Media Section */}
                {activeSection === "media" && (
                  <div className="bg-black/80 rounded-xl border border-pink-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-purple-500/20 rounded-lg">
                        <ImageIcon className="w-5 h-5 text-purple-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">Médias & Images</h2>
                    </div>

                    <div className="space-y-8">
                      {/* Main Image */}
                      <div>
                        <label className="block text-pink-300 font-medium mb-4">Image principale</label>

                        {/* Mode Toggle for Main Image */}
                        <div className="flex gap-2 mb-4">
                          <button
                            type="button"
                            onClick={() => setMainImageMode("url")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              mainImageMode === "url"
                                ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                                : "bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-600/50"
                            }`}
                          >
                            <LinkIcon2 size={16} />
                            URL
                          </button>
                          <button
                            type="button"
                            onClick={() => setMainImageMode("upload")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              mainImageMode === "upload"
                                ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                                : "bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-600/50"
                            }`}
                          >
                            <Camera size={16} />
                            Upload
                          </button>
                        </div>

                        {/* Main Image Input */}
                        {mainImageMode === "url" ? (
                          <Input
                            type="url"
                            id="image_url"
                            name="image_url"
                            value={formData.image_url}
                            onChange={handleInputChange}
                            className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                            placeholder="https://example.com/image.jpg"
                          />
                        ) : (
                          <div>
                            <input
                              type="file"
                              ref={mainImageFileRef}
                              onChange={handleMainImageUpload}
                              accept="image/*"
                              className="hidden"
                            />
                            <button
                              type="button"
                              onClick={() => mainImageFileRef.current?.click()}
                              disabled={uploadingMainImage}
                              className="w-full flex items-center justify-center gap-3 px-4 py-6 bg-gray-800/50 border-2 border-dashed border-gray-600/50 rounded-lg text-gray-400 hover:text-white hover:border-pink-400/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {uploadingMainImage ? (
                                <>
                                  <Loader2 className="w-5 h-5 animate-spin" />
                                  Upload en cours...
                                </>
                              ) : (
                                <>
                                  <Upload className="w-5 h-5" />
                                  Cliquez pour sélectionner une image principale
                                  <span className="text-xs">(Max 5MB)</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        {/* Main Image Preview */}
                        {formData.image_url && (
                          <div className="mt-4 relative group">
                            <img
                              src={formData.image_url || "/placeholder.svg"}
                              alt="Aperçu de l'image principale"
                              className="w-full max-w-md h-48 object-cover rounded-lg border border-pink-500/20"
                              onError={(e) => {
                                e.currentTarget.style.display = "none"
                              }}
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                              <span className="text-white text-sm">Image principale</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setFormData((prev) => ({ ...prev, image_url: "" }))}
                              className="absolute top-2 right-2 p-1 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Video URL */}
                      <div>
                        <label htmlFor="video_url" className="block text-pink-300 font-medium mb-2">
                          URL de la vidéo (optionnel)
                        </label>
                        <div className="flex items-center gap-2">
                          <Video className="w-5 h-5 text-purple-400" />
                          <Input
                            type="url"
                            id="video_url"
                            name="video_url"
                            value={formData.video_url}
                            onChange={handleInputChange}
                            className="bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                            placeholder="https://youtube.com/watch?v=..."
                          />
                        </div>
                      </div>

                      {/* Gallery Images */}
                      <div>
                        <label className="block text-pink-300 font-medium mb-4">Galerie d'images</label>

                        {/* Mode Toggle for Gallery Images */}
                        <div className="flex gap-2 mb-4">
                          <button
                            type="button"
                            onClick={() => setGalleryImageMode("url")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              galleryImageMode === "url"
                                ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                                : "bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-600/50"
                            }`}
                          >
                            <LinkIcon2 size={16} />
                            URL
                          </button>
                          <button
                            type="button"
                            onClick={() => setGalleryImageMode("upload")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              galleryImageMode === "upload"
                                ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                                : "bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-600/50"
                            }`}
                          >
                            <Camera size={16} />
                            Upload
                          </button>
                        </div>

                        <div className="space-y-4">
                          {galleryImageMode === "url" ? (
                            <div className="flex gap-2">
                              <Input
                                type="url"
                                value={newGalleryImage}
                                onChange={(e) => setNewGalleryImage(e.target.value)}
                                className="flex-1 bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                                placeholder="URL de l'image à ajouter"
                              />
                              <Button type="button" onClick={addGalleryImage} className="bg-pink-600 hover:bg-pink-700">
                                <Plus size={18} />
                                Ajouter
                              </Button>
                            </div>
                          ) : (
                            <div>
                              <input
                                type="file"
                                ref={galleryImageFileRef}
                                onChange={handleGalleryImageUpload}
                                accept="image/*"
                                className="hidden"
                              />
                              <button
                                type="button"
                                onClick={() => galleryImageFileRef.current?.click()}
                                disabled={uploadingGalleryImage}
                                className="w-full flex items-center justify-center gap-3 px-4 py-6 bg-gray-800/50 border-2 border-dashed border-gray-600/50 rounded-lg text-gray-400 hover:text-white hover:border-pink-400/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {uploadingGalleryImage ? (
                                  <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Upload en cours...
                                  </>
                                ) : (
                                  <>
                                    <Upload className="w-5 h-5" />
                                    Cliquez pour ajouter une image à la galerie
                                    <span className="text-xs">(Max 5MB)</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}

                          {galleryImagesList.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">
                                Images de la galerie ({galleryImagesList.length}):
                              </p>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {galleryImagesList.map((url, index) => (
                                  <div key={index} className="relative group">
                                    <img
                                      src={url || "/placeholder.svg"}
                                      alt={`Image ${index + 1}`}
                                      className="w-full h-32 object-cover rounded-lg border border-pink-500/20"
                                      onError={(e) => {
                                        e.currentTarget.style.display = "none"
                                      }}
                                    />
                                    <button
                                      type="button"
                                      onClick={() => removeGalleryImage(index)}
                                      className="absolute top-2 right-2 p-1 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all"
                                    >
                                      <X size={14} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Features Section */}
                {activeSection === "features" && (
                  <Card className="bg-black/80 border-pink-500/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-white">
                        <div className="p-2 bg-yellow-500/20 rounded-lg">
                          <Star className="w-5 h-5 text-yellow-400" />
                        </div>
                        Caractéristiques
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <label className="block text-pink-300 font-medium mb-2">Caractéristiques du produit</label>
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <Input
                              type="text"
                              value={newFeature}
                              onChange={(e) => setNewFeature(e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault()
                                  addFeature()
                                }
                              }}
                              className="flex-1 bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                              placeholder="Ex: Écran tactile interactif"
                            />
                            <Button type="button" onClick={addFeature} className="bg-pink-600 hover:bg-pink-700">
                              <Plus size={18} />
                              Ajouter
                            </Button>
                          </div>

                          {featuresList.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">Caractéristiques ({featuresList.length}):</p>
                              <div className="space-y-2">
                                {featuresList.map((feature, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg border border-gray-600/30"
                                  >
                                    <div className="flex items-center gap-2">
                                      <Star size={16} className="text-yellow-400" />
                                      <span className="text-white">{feature}</span>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removeFeature(index)}
                                      className="p-1 text-red-400 hover:text-red-300 transition-colors"
                                    >
                                      <X size={16} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Includes Section */}
                {activeSection === "includes" && (
                  <Card className="bg-black/80 border-pink-500/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-white">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                          <Package className="w-5 h-5 text-blue-400" />
                        </div>
                        Inclus dans le package
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <label className="block text-pink-300 font-medium mb-2">Éléments inclus</label>
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <Input
                              type="text"
                              value={newInclude}
                              onChange={(e) => setNewInclude(e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault()
                                  addInclude()
                                }
                              }}
                              className="flex-1 bg-gray-950/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                              placeholder="Ex: Location de la cabine pour 4 heures"
                            />
                            <Button type="button" onClick={addInclude} className="bg-pink-600 hover:bg-pink-700">
                              <Plus size={18} />
                              Ajouter
                            </Button>
                          </div>

                          {includesList.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">Éléments inclus ({includesList.length}):</p>
                              <div className="space-y-2">
                                {includesList.map((include, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg border border-gray-600/30"
                                  >
                                    <div className="flex items-center gap-2">
                                      <CheckCircle size={16} className="text-green-400" />
                                      <span className="text-white">{include}</span>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removeInclude(index)}
                                      className="p-1 text-red-400 hover:text-red-300 transition-colors"
                                    >
                                      <X size={16} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
