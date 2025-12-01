"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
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
  LinkIcon,
  Upload,
  Camera,
  Link2Icon as LinkIcon2,
  Loader2,
  Star,
} from "lucide-react"

interface FormData {
  id: number
  name: string
  description: string
  image_url: string
  product_price: string
  dimensions: string
  softwareFeatures: string
  additionalFeatures: string
  slug: string
  meta_description: string
  gallery_images: string
}

interface CloudinaryResponse {
  secure_url: string
  public_id: string
  [key: string]: any
}

export default function EditVentePage() {
  const router = useRouter()
  const params = useParams()
  const slug = params.slug as string

  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [formData, setFormData] = useState<FormData>({
    id: 0,
    name: "",
    description: "",
    image_url: "",
    product_price: "",
    dimensions: "",
    softwareFeatures: "",
    additionalFeatures: "",
    slug: "",
    meta_description: "",
    gallery_images: "",
  })
  const [galleryImagesList, setGalleryImagesList] = useState<string[]>([])
  const [newGalleryImage, setNewGalleryImage] = useState("")
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [activeSection, setActiveSection] = useState("basic")

  // New states for image upload functionality
  const [mainImageMode, setMainImageMode] = useState<"url" | "upload">("url")
  const [galleryImageMode, setGalleryImageMode] = useState<"url" | "upload">("url")
  const [uploadingMainImage, setUploadingMainImage] = useState(false)
  const [uploadingGalleryImage, setUploadingGalleryImage] = useState(false)

  const mainImageFileRef = useRef<HTMLInputElement>(null)
  const galleryImageFileRef = useRef<HTMLInputElement>(null)

  // New states for content lists
  const [dimensionsList, setDimensionsList] = useState<string[]>([])
  const [softwareFeaturesList, setSoftwareFeaturesList] = useState<string[]>([])
  const [additionalFeaturesList, setAdditionalFeaturesList] = useState<string[]>([])

  // Input states for adding new items
  const [newDimension, setNewDimension] = useState("")
  const [newSoftwareFeature, setNewSoftwareFeature] = useState("")
  const [newAdditionalFeature, setNewAdditionalFeature] = useState("")

  // Original slug to track if it changed
  const [originalSlug, setOriginalSlug] = useState("")

  // Fetch existing vente data
  useEffect(() => {
    const fetchVenteData = async () => {
      if (!slug) return

      try {
        setIsLoadingData(true)
        const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api4/?slug=${slug}`)

        if (response.data.status === 1 && response.data.data) {
          const venteData = response.data.data

          setFormData({
            id: venteData.id,
            name: venteData.name || "",
            description: venteData.description || "",
            image_url: venteData.image_url || "",
            product_price: venteData.product_price || "",
            dimensions: venteData.dimensions || "",
            softwareFeatures: venteData.softwareFeatures || "",
            additionalFeatures: venteData.additionalFeatures || "",
            slug: venteData.slug || "",
            meta_description: venteData.meta_description || "",
            gallery_images: venteData.gallery_images || "",
          })

          setOriginalSlug(venteData.slug || "")

          // Parse and set the lists from stored data
          if (venteData.dimensions) {
            setDimensionsList(venteData.dimensions.split("\n").filter((item: string) => item.trim()))
          }
          if (venteData.softwareFeatures) {
            setSoftwareFeaturesList(venteData.softwareFeatures.split("\n").filter((item: string) => item.trim()))
          }
          if (venteData.additionalFeatures) {
            setAdditionalFeaturesList(venteData.additionalFeatures.split("\n").filter((item: string) => item.trim()))
          }
          if (venteData.gallery_images) {
            try {
              const parsedGallery = JSON.parse(venteData.gallery_images)
              if (Array.isArray(parsedGallery)) {
                setGalleryImagesList(parsedGallery)
              }
            } catch (e) {
              console.error("Error parsing gallery images:", e)
            }
          }
        } else {
          setMessage({ type: "error", text: "Vente non trouvée" })
          setTimeout(() => router.push("/admin/ventes"), 2000)
        }
      } catch (error) {
        console.error("Error fetching vente:", error)
        setMessage({ type: "error", text: "Erreur lors du chargement des données" })
        setTimeout(() => router.push("/admin/ventes"), 2000)
      } finally {
        setIsLoadingData(false)
      }
    }

    fetchVenteData()
  }, [slug, router])

  // Functions for managing dimensions
  const addDimension = () => {
    if (newDimension.trim() && !dimensionsList.includes(newDimension.trim())) {
      setDimensionsList((prev) => [...prev, newDimension.trim()])
      setNewDimension("")
    }
  }

  const removeDimension = (index: number) => {
    setDimensionsList((prev) => prev.filter((_, i) => i !== index))
  }

  // Functions for managing software features
  const addSoftwareFeature = () => {
    if (newSoftwareFeature.trim() && !softwareFeaturesList.includes(newSoftwareFeature.trim())) {
      setSoftwareFeaturesList((prev) => [...prev, newSoftwareFeature.trim()])
      setNewSoftwareFeature("")
    }
  }

  const removeSoftwareFeature = (index: number) => {
    setSoftwareFeaturesList((prev) => prev.filter((_, i) => i !== index))
  }

  // Functions for managing additional features
  const addAdditionalFeature = () => {
    if (newAdditionalFeature.trim() && !additionalFeaturesList.includes(newAdditionalFeature.trim())) {
      setAdditionalFeaturesList((prev) => [...prev, newAdditionalFeature.trim()])
      setNewAdditionalFeature("")
    }
  }

  const removeAdditionalFeature = (index: number) => {
    setAdditionalFeaturesList((prev) => prev.filter((_, i) => i !== index))
  }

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
      // Validate required fields on frontend
      const requiredFields = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        slug: formData.slug.trim(),
        meta_description: formData.meta_description.trim(),
        product_price: formData.product_price.trim(),
      }

      const missingFields = Object.entries(requiredFields)
        .filter(([_, value]) => !value)
        .map(([key, _]) => key)

      if (missingFields.length > 0) {
        setMessage({
          type: "error",
          text: `Veuillez remplir tous les champs requis: ${missingFields.join(", ")}`,
        })
        setIsLoading(false)
        return
      }

      // Validate slug format
      const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
      if (!slugPattern.test(formData.slug)) {
        setMessage({
          type: "error",
          text: "Le slug doit contenir uniquement des lettres minuscules, chiffres et tirets",
        })
        setIsLoading(false)
        return
      }

      const submitData = {
        id: formData.id,
        name: formData.name.trim(),
        description: formData.description.trim(),
        image_url: formData.image_url.trim(),
        product_price: formData.product_price.trim(),
        dimensions: dimensionsList.join("\n"),
        softwareFeatures: softwareFeaturesList.join("\n"),
        additionalFeatures: additionalFeaturesList.join("\n"),
        gallery_images: JSON.stringify(galleryImagesList),
        slug: formData.slug.trim(),
        meta_description: formData.meta_description.trim(),
      }

      console.log("Updating data:", submitData)

      const response = await axios.put("http://localhost/devproject/nexjsphpmysql/api4/", submitData, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 10000, // 10 second timeout
      })

      console.log("Response:", response.data)

      if (response.data.status === 1) {
        setMessage({ type: "success", text: "Vente mise à jour avec succès!" })

        // If slug changed, redirect to new URL
        if (formData.slug !== originalSlug) {
          setTimeout(() => {
            router.push(`/admin/ventes/edit/${formData.slug}`)
          }, 2000)
        }
      } else {
        setMessage({
          type: "error",
          text: response.data.message || "Échec de la mise à jour de la vente",
        })
      }
    } catch (error) {
      console.error("Error updating vente:", error)

      let errorMessage = "Une erreur s'est produite lors de la mise à jour"

      if (axios.isAxiosError(error)) {
        if (error.response) {
          // Server responded with error status
          errorMessage = `Erreur serveur (${error.response.status}): ${error.response.data?.message || error.response.statusText}`
        } else if (error.request) {
          // Request was made but no response received
          errorMessage = "Impossible de contacter le serveur. Vérifiez votre connexion."
        } else {
          // Something else happened
          errorMessage = `Erreur de requête: ${error.message}`
        }
      }

      setMessage({ type: "error", text: errorMessage })
    } finally {
      setIsLoading(false)
    }
  }

  const sections = [
    { id: "basic", label: "Informations de base", icon: FileText },
    { id: "content", label: "Contenu détaillé", icon: Star },
    { id: "media", label: "Médias & Images", icon: ImageIcon },
  ]

  const completionPercentage = () => {
    let completed = 0
    const total = 8

    if (formData.name.trim()) completed++
    if (formData.description.trim()) completed++
    if (formData.meta_description.trim()) completed++
    if (formData.product_price.trim()) completed++
    if (dimensionsList.length > 0) completed++
    if (softwareFeaturesList.length > 0) completed++
    if (additionalFeaturesList.length > 0) completed++
    if (formData.slug.trim()) completed++

    return Math.round((completed / total) * 100)
  }

  // Show loading state while fetching data
  if (isLoadingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-pink-400 mx-auto mb-4" />
          <p className="text-white">Chargement des données...</p>
        </div>
      </div>
    )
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
                  href="/admin/ventes"
                  className="p-2 bg-pink-950/50 hover:bg-pink-900 text-pink-300 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <ArrowLeft size={20} />
                </Link>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent">
                    Modifier le produit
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
                    href={`/vente-bornes/${formData.slug}`}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-700/50 hover:bg-blue-600/50 text-blue-300 rounded-lg transition-colors"
                  >
                    <Eye size={16} />
                    Aperçu
                  </Link>
                )}
                <button
                  type="submit"
                  form="edit-form"
                  disabled={
                    isLoading ||
                    !formData.name.trim() ||
                    !formData.description.trim() ||
                    !formData.slug.trim() ||
                    !formData.meta_description.trim() ||
                    !formData.product_price.trim()
                  }
                  className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Mise à jour...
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
                          <span className="text-gray-400">selfieBox.com/vente-bornes/<span className="text-blue-400 font-medium">{formData.slug}</span></span>
                        </div>
                        {formData.slug !== originalSlug && (
                          <p className="text-xs text-yellow-400 mt-1">⚠️ L'URL changera après sauvegarde</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Quick Tips */}
                  <div className="mt-6 pt-4 border-t border-gray-700">
                    <h4 className="text-sm font-medium text-gray-400 mb-3">Conseils</h4>
                    <div className="space-y-2 text-xs text-gray-500">
                      <p>• Vérifiez tous les champs avant de sauvegarder</p>
                      <p>• Changez le slug avec précaution</p>
                      <p>• Testez l'aperçu avant publication</p>
                      <p>• Optimisez les images pour le web</p>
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
                  <div className="bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-pink-500/20 rounded-lg">
                        <FileText className="w-5 h-5 text-pink-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">Informations de base</h2>
                    </div>

                    <div className="space-y-6">
                      {/* Title */}
                      <div>
                        <label htmlFor="name" className="block text-pink-300 font-medium mb-2">
                          Nom du produit *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                          placeholder="Ex: LE MIROIR MAGIQUE"
                        />
                        <p className="text-xs text-gray-400 mt-1">{formData.name.length}/100 caractères recommandés</p>
                      </div>

                      {/* Slug */}
                      <div>
                        <label htmlFor="slug" className="block text-pink-300 font-medium mb-2">
                          Slug de l'URL *
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Utilisé pour l'URL: /vente-bornes/votre-slug)
                          </span>
                        </label>
                        <input
                          type="text"
                          id="slug"
                          name="slug"
                          value={formData.slug}
                          onChange={handleInputChange}
                          required
                          pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                          placeholder="miroir-magique"
                        />
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-gray-400">
                            Utilisez uniquement des lettres minuscules, chiffres et tirets
                          </p>
                          {formData.slug && (
                            <span className="text-xs text-blue-400">/vente-bornes/{formData.slug}</span>
                          )}
                        </div>
                        {formData.slug !== originalSlug && (
                          <p className="text-xs text-yellow-400 mt-1">
                            ⚠️ Attention: Changer le slug modifiera l'URL de la page
                          </p>
                        )}
                      </div>

                      {/* Meta Description */}
                      <div>
                        <label htmlFor="meta_description" className="block text-pink-300 font-medium mb-2">
                          Meta Description *
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Utilisée pour le SEO et les réseaux sociaux)
                          </span>
                        </label>
                        <textarea
                          id="meta_description"
                          name="meta_description"
                          value={formData.meta_description}
                          onChange={handleInputChange}
                          required
                          rows={3}
                          maxLength={160}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 resize-vertical transition-all"
                          placeholder="Description courte et accrocheuse pour les moteurs de recherche (max 160 caractères)"
                        />
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-gray-400">
                            Optimale: 120-160 caractères pour un bon référencement
                          </p>
                          <span
                            className={`text-xs ${formData.meta_description.length > 160 ? "text-red-400" : formData.meta_description.length > 120 ? "text-yellow-400" : "text-gray-400"}`}
                          >
                            {formData.meta_description.length}/160
                          </span>
                        </div>
                      </div>

                      {/* Product Price */}
                      <div>
                        <label htmlFor="product_price" className="block text-pink-300 font-medium mb-2">
                          Prix du produit *
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Prix affiché sur la page produit)
                          </span>
                        </label>
                        <input
                          type="text"
                          id="product_price"
                          name="product_price"
                          value={formData.product_price}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                          placeholder="Ex: À partir de 5000 MAD"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                          Format recommandé: "À partir de X MAD" ou "X MAD - Y MAD"
                        </p>
                      </div>

                      {/* Overview */}
                      <div>
                        <label htmlFor="description" className="block text-pink-300 font-medium mb-2">
                          Description générale (Overview) *
                        </label>
                        <textarea
                          id="description"
                          name="description"
                          value={formData.description}
                          onChange={handleInputChange}
                          required
                          rows={6}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 resize-vertical transition-all"
                          placeholder="Description générale du produit qui apparaîtra en haut de la page..."
                        />
                        <p className="text-xs text-gray-400 mt-1">
                          {formData.description.split(" ").filter((word) => word.length > 0).length} mots
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Content Section - Matches your product page structure */}
                {activeSection === "content" && (
                  <div className="bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-green-500/20 rounded-lg">
                        <Star className="w-5 h-5 text-green-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">Contenu détaillé</h2>
                      <p className="text-sm text-gray-400">(Sections qui apparaîtront sur la page produit)</p>
                    </div>

                    <div className="space-y-8">
                      {/* Dimensions/Characteristics */}
                      <div>
                        <label className="block text-pink-300 font-medium mb-4">
                          Caractéristiques *
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Ajoutez chaque caractéristique individuellement)
                          </span>
                        </label>

                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newDimension}
                              onChange={(e) => setNewDimension(e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault()
                                  addDimension()
                                }
                              }}
                              className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                              placeholder="Ex: Dimensions optimales: Épaisseur 30cm x Largeur 70cm x Longueur 170cm"
                            />
                            <button
                              type="button"
                              onClick={addDimension}
                              className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg transition-colors flex items-center gap-2 font-medium"
                            >
                              Ajouter
                            </button>
                          </div>

                          {dimensionsList.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">Caractéristiques ({dimensionsList.length}):</p>
                              <div className="space-y-2">
                                {dimensionsList.map((dimension, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg border border-gray-600/30"
                                  >
                                    <span className="text-white text-sm">{dimension}</span>
                                    <button
                                      type="button"
                                      onClick={() => removeDimension(index)}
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

                      {/* Software Features */}
                      <div>
                        <label className="block text-pink-300 font-medium mb-4">
                          Logiciel & Fonctionnalités *
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Ajoutez chaque fonctionnalité individuellement)
                          </span>
                        </label>

                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newSoftwareFeature}
                              onChange={(e) => setNewSoftwareFeature(e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault()
                                  addSoftwareFeature()
                                }
                              }}
                              className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                              placeholder="Ex: Impression photo instantanée en multiples formats: 10/15cm, 5/15cm, 15/21cm"
                            />
                            <button
                              type="button"
                              onClick={addSoftwareFeature}
                              className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg transition-colors flex items-center gap-2 font-medium"
                            >
                              Ajouter
                            </button>
                          </div>

                          {softwareFeaturesList.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">
                                Logiciel & Fonctionnalités ({softwareFeaturesList.length}):
                              </p>
                              <div className="space-y-2">
                                {softwareFeaturesList.map((feature, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg border border-gray-600/30"
                                  >
                                    <span className="text-white text-sm">{feature}</span>
                                    <button
                                      type="button"
                                      onClick={() => removeSoftwareFeature(index)}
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

                      {/* Additional Features */}
                      <div>
                        <label className="block text-pink-300 font-medium mb-4">
                          Autres Caractéristiques *
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Ajoutez chaque caractéristique individuellement)
                          </span>
                        </label>

                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newAdditionalFeature}
                              onChange={(e) => setNewAdditionalFeature(e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault()
                                  addAdditionalFeature()
                                }
                              }}
                              className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                              placeholder="Ex: Éclairage LED RGB entièrement programmable sur les bords du pied et du miroir"
                            />
                            <button
                              type="button"
                              onClick={addAdditionalFeature}
                              className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg transition-colors flex items-center gap-2 font-medium"
                            >
                              Ajouter
                            </button>
                          </div>

                          {additionalFeaturesList.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">
                                Autres Caractéristiques ({additionalFeaturesList.length}):
                              </p>
                              <div className="space-y-2">
                                {additionalFeaturesList.map((feature, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg border border-gray-600/30"
                                  >
                                    <span className="text-white text-sm">{feature}</span>
                                    <button
                                      type="button"
                                      onClick={() => removeAdditionalFeature(index)}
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
                    </div>
                  </div>
                )}

                {/* Media Section */}
                {activeSection === "media" && (
                  <div className="bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-purple-500/20 rounded-lg">
                        <ImageIcon className="w-5 h-5 text-purple-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">Médias & Images</h2>
                    </div>

                    <div className="space-y-8">
                      {/* Main Image */}
                      <div>
                        <label className="block text-pink-300 font-medium mb-4">
                          Image principale *
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Image qui apparaîtra en haut de la page produit)
                          </span>
                        </label>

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
                          <input
                            type="url"
                            id="image_url"
                            name="image_url"
                            value={formData.image_url}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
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
                                  Cliquez pour changer l'image principale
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
                        <label className="block text-pink-300 font-medium mb-4">
                          Galerie d'images
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Images qui apparaîtront dans la galerie photobooth)
                          </span>
                        </label>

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
                              <input
                                type="url"
                                value={newGalleryImage}
                                onChange={(e) => setNewGalleryImage(e.target.value)}
                                className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                                placeholder="URL de l'image à ajouter"
                              />
                              <button
                                type="button"
                                onClick={addGalleryImage}
                                className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg transition-colors flex items-center gap-2 font-medium"
                              >
                                <Upload size={18} />
                                Ajouter
                              </button>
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
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
