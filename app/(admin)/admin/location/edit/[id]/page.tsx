"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import axios from "axios"
import {
  ArrowLeft,
  X,
  Sparkles,
  Save,
  Eye,
  ImageIcon,
  FileText,
  CheckCircle,
  AlertCircle,
  Package,
  DollarSign,
  Star,
  Plus,
  Loader2,
  Upload,
  Camera,
  LinkIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface FormData {
  id: number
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

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string

  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingProduct, setIsLoadingProduct] = useState(true)
  const [formData, setFormData] = useState<FormData>({
    id: 0,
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
  const [originalSlug, setOriginalSlug] = useState("")
  const [originalData, setOriginalData] = useState<FormData>({
    id: 0,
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

  // Fetch existing product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoadingProduct(true)
        const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api3/?id=${productId}`)

        if (response.data && response.data.id) {
          const product = response.data

          // Set form data with all fields, using empty strings as fallbacks
          setFormData({
            id: product.id,
            name: product.name || "",
            description: product.description || "",
            image_url: product.image_url || "",
            video_url: product.video_url || "",
            type: product.type || "",
            package_price: product.package_price || "",
            includes_list: product.includes_list || "",
            features_list: product.features_list || "",
            gallery_images: product.gallery_images || "",
            slug: product.slug || "",
          })
          setOriginalSlug(product.slug || "")
          setOriginalData({
            id: product.id,
            name: product.name || "",
            description: product.description || "",
            image_url: product.image_url || "",
            video_url: product.video_url || "",
            type: product.type || "",
            package_price: product.package_price || "",
            includes_list: product.includes_list || "",
            features_list: product.features_list || "",
            gallery_images: product.gallery_images || "",
            slug: product.slug || "",
          })

          // Parse and populate includes list
          if (product.includes_list) {
            try {
              const existingIncludes = JSON.parse(product.includes_list)
              if (Array.isArray(existingIncludes)) {
                setIncludesList(existingIncludes)
              }
            } catch (e) {
              console.error("Error parsing includes:", e)
              // If it's a comma-separated string, split it
              if (typeof product.includes_list === "string") {
                const fallbackIncludes = product.includes_list.split(",").filter((item: string) => item.trim())
                setIncludesList(fallbackIncludes)
              }
            }
          }

          // Parse and populate features list
          if (product.features_list) {
            try {
              const existingFeatures = JSON.parse(product.features_list)
              if (Array.isArray(existingFeatures)) {
                setFeaturesList(existingFeatures)
              }
            } catch (e) {
              console.error("Error parsing features:", e)
              // If it's a comma-separated string, split it
              if (typeof product.features_list === "string") {
                const fallbackFeatures = product.features_list.split(",").filter((item: string) => item.trim())
                setFeaturesList(fallbackFeatures)
              }
            }
          }

          // Parse and populate gallery images
          if (product.gallery_images) {
            try {
              const existingGallery = JSON.parse(product.gallery_images)
              if (Array.isArray(existingGallery)) {
                setGalleryImagesList(existingGallery)
              }
            } catch (e) {
              console.error("Error parsing gallery images:", e)
              // If it's a comma-separated string, split it
              if (typeof product.gallery_images === "string") {
                const fallbackGallery = product.gallery_images.split(",").filter((item: string) => item.trim())
                setGalleryImagesList(fallbackGallery)
              }
            }
          }
        } else {
          setMessage({ type: "error", text: "Produit non trouvé" })
        }
      } catch (error) {
        console.error("Error fetching product:", error)
        setMessage({ type: "error", text: "Échec du chargement des données du produit" })
      } finally {
        setIsLoadingProduct(false)
      }
    }

    if (productId) {
      fetchProduct()
    }
  }, [productId])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Auto-generate slug from name if slug is empty or still matches original auto-generated slug
    if (name === "name" && (!formData.slug || formData.slug === originalSlug)) {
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

      console.log("Updating product:", submitData)
      const response = await axios.put("http://localhost/devproject/nexjsphpmysql/api3/", submitData, {
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (response.data.status === 1) {
        setMessage({ type: "success", text: "Produit mis à jour avec succès!" })
        setTimeout(() => {
          router.push("/admin/location")
        }, 2000)
      } else {
        setMessage({ type: "error", text: response.data.message || "Échec de la mise à jour du produit" })
      }
    } catch (error) {
      console.error("Error updating product:", error)
      setMessage({ type: "error", text: "Une erreur s'est produite lors de la mise à jour du produit" })
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoadingProduct) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-black"></div>
        <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-pink-400/30 border-t-pink-400 rounded-full animate-spin"></div>
              <Sparkles className="w-8 h-8 text-pink-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Chargement du produit</h2>
              <p className="text-gray-400">Veuillez patienter pendant que nous récupérons les données...</p>
            </div>
          </div>
        </div>
      </div>
    )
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

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-pink-400/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + Math.random() * 2}s`,
            }}
          ></div>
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
                    Modifier le Produit #{formData.id}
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
                    href={`/location/${formData.slug}`}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-950/50 hover:bg-blue-900/50 text-blue-300 rounded-lg transition-colors"
                  >
                    <Eye size={16} />
                    Aperçu
                  </Link>
                )}
                <button
                  type="submit"
                  form="edit-form"
                  disabled={isLoading || !formData.name.trim() || !formData.description.trim() || !formData.slug.trim()}
                  className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      Sauvegarder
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
                <div className="bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 p-4">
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
                          <span className="text-gray-400">
                            selfieBox.com/location/<span className="text-blue-400 font-normal">{formData.slug}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quick Stats */}
                  <div className="mt-6 pt-4 border-t border-gray-700">
                    <h4 className="text-sm font-medium text-gray-400 mb-3">Statistiques</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Caractères nom:</span>
                        <span className="text-white">{formData.name.length}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Mots description:</span>
                        <span className="text-white">
                          {formData.description.split(" ").filter((word) => word.length > 0).length}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Caractéristiques:</span>
                        <span className="text-white">{featuresList.length}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Inclus:</span>
                        <span className="text-white">{includesList.length}</span>
                      </div>
                    </div>
                  </div>
                  {/* Current Data Preview */}
                  <div className="mt-6 pt-4 border-t border-gray-700">
                    <h4 className="text-sm font-medium text-gray-400 mb-3">Données actuelles</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Nom:</span>
                        <span className="text-white truncate ml-2" title={formData.name}>
                          {formData.name || "Non défini"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Type:</span>
                        <span className="text-white truncate ml-2" title={formData.type}>
                          {formData.type || "Non défini"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Prix:</span>
                        <span className="text-white truncate ml-2" title={formData.package_price}>
                          {formData.package_price || "Non défini"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Image principale:</span>
                        <span className="text-white">{formData.image_url ? "✓" : "✗"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Vidéo:</span>
                        <span className="text-white">{formData.video_url ? "✓" : "✗"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Form */}
            <div className="lg:col-span-3">
              <form id="edit-form" onSubmit={handleSubmit} className="space-y-6">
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
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-pink-500/20 rounded-lg">
                            <FileText className="w-5 h-5 text-pink-400" />
                          </div>
                          <h2 className="text-xl font-semibold text-white">Informations de base</h2>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Reset to original values - you'll need to store original values
                            setFormData((prev) => ({
                              ...prev,
                              name: originalData.name || "",
                              description: originalData.description || "",
                              slug: originalData.slug || "",
                            }))
                          }}
                          className="text-xs"
                        >
                          Réinitialiser
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-pink-300 font-medium mb-2">
                          Nom du produit *
                          {formData.name && (
                            <span className="text-xs text-green-400 font-normal ml-2">
                              (Actuellement: {formData.name.substring(0, 30)}
                              {formData.name.length > 30 ? "..." : ""})
                            </span>
                          )}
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
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-500/20 rounded-lg">
                            <DollarSign className="w-5 h-5 text-green-400" />
                          </div>
                          <h2 className="text-xl font-semibold text-white">Prix & Type</h2>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Reset to original values - you'll need to store original values
                            setFormData((prev) => ({
                              ...prev,
                              type: originalData.type || "",
                              package_price: originalData.package_price || "",
                            }))
                          }}
                          className="text-xs"
                        >
                          Réinitialiser
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Type */}
                      <div>
                        <label htmlFor="type" className="block text-pink-300 font-medium mb-2">
                          Type de produit *
                        </label>
                        <Select value={formData.type} onValueChange={(value) => handleSelectChange("type", value)}>
                          <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-white">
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
                          className="bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                          placeholder="À partir de 6000 MAD"
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Media Section */}
                {activeSection === "media" && (
                  <Card className="bg-black/80 border-pink-500/20">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-purple-500/20 rounded-lg">
                            <ImageIcon className="w-5 h-5 text-purple-400" />
                          </div>
                          <h2 className="text-xl font-semibold text-white">Médias & Images</h2>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Reset to original values - you'll need to store original values
                            setFormData((prev) => ({
                              ...prev,
                              image_url: originalData.image_url || "",
                              video_url: originalData.video_url || "",
                            }))
                          }}
                          className="text-xs"
                        >
                          Réinitialiser
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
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
                            <LinkIcon size={16} />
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
                            <LinkIcon size={16} />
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
                    </CardContent>
                  </Card>
                )}

                {/* Features Section */}
                {activeSection === "features" && (
                  <Card className="bg-black/80 border-pink-500/20">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-yellow-500/20 rounded-lg">
                            <Star className="w-5 h-5 text-yellow-400" />
                          </div>
                          <h2 className="text-xl font-semibold text-white">Caractéristiques</h2>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Reset to original values - you'll need to store original values
                            setFeaturesList(originalData.features_list ? JSON.parse(originalData.features_list) : [])
                          }}
                          className="text-xs"
                        >
                          Réinitialiser
                        </Button>
                      </div>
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
                              className="flex-1 bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                              placeholder="Ex: Écran tactile interactif"
                            />
                            <Button type="button" onClick={addFeature} className="bg-pink-600 hover:bg-pink-700">
                              <Plus size={18} />
                              Ajouter
                            </Button>
                          </div>

                          {featuresList.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">
                                Caractéristiques actuelles ({featuresList.length}):
                              </p>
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
                                      title="Supprimer cette caractéristique"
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
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-500/20 rounded-lg">
                            <Package className="w-5 h-5 text-blue-400" />
                          </div>
                          <h2 className="text-xl font-semibold text-white">Inclus dans le package</h2>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Reset to original values - you'll need to store original values
                            setIncludesList(originalData.includes_list ? JSON.parse(originalData.includes_list) : [])
                          }}
                          className="text-xs"
                        >
                          Réinitialiser
                        </Button>
                      </div>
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
                              className="flex-1 bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
                              placeholder="Ex: Location de la cabine pour 4 heures"
                            />
                            <Button type="button" onClick={addInclude} className="bg-pink-600 hover:bg-pink-700">
                              <Plus size={18} />
                              AjButton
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

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 0.8; }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
