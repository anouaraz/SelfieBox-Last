"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import axios from "axios"
import {
  ArrowLeft,
  Upload,
  X,
  Tag,
  Save,
  Eye,
  ImageIcon,
  FileText,
  Hash,
  Globe,
  CheckCircle,
  AlertCircle,
  Sparkles,
  LinkIcon,
  Camera,
  Link2Icon as LinkIcon2,
  Loader2,
} from "lucide-react"

interface FormData {
  id: number
  main_image: string
  title: string
  content: string
  meta_description: string
  images_attachment: string
  tags: string
  slug: string
  author: string
}

interface CloudinaryResponse {
  secure_url: string
  public_id: string
  [key: string]: any
}

export default function EditPostPage() {
  const router = useRouter()
  const params = useParams()
  const postId = params.id as string

  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingPost, setIsLoadingPost] = useState(true)
  const [currentUser, setCurrentUser] = useState<{ name: string } | null>(null)
  const [formData, setFormData] = useState<FormData>({
    id: 0,
    main_image: "",
    title: "",
    content: "",
    meta_description: "",
    images_attachment: "",
    tags: "",
    slug: "",
    author: "",
  })
  const [attachmentUrls, setAttachmentUrls] = useState<string[]>([])
  const [newAttachmentUrl, setNewAttachmentUrl] = useState("")
  const [tagsList, setTagsList] = useState<string[]>([])
  const [newTag, setNewTag] = useState("")
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [activeSection, setActiveSection] = useState("basic")

  // New states for image upload functionality
  const [mainImageMode, setMainImageMode] = useState<"url" | "upload">("url")
  const [attachmentMode, setAttachmentMode] = useState<"url" | "upload">("url")
  const [uploadingMainImage, setUploadingMainImage] = useState(false)
  const [uploadingAttachment, setUploadingAttachment] = useState(false)

  const mainImageFileRef = useRef<HTMLInputElement>(null)
  const attachmentFileRef = useRef<HTMLInputElement>(null)

  // Fetch current user information
  const fetchCurrentUser = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/session")
      if (response.ok) {
        const data = await response.json()
        if (data.user) {
          setCurrentUser(data.user)
        }
      }
    } catch (error) {
      console.error("Failed to fetch current user:", error)
    }
  }, [])

  // Fetch post data
  const fetchPost = useCallback(async () => {
    try {
      setIsLoadingPost(true)
      const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api2/?id=${postId}`)

      if (response.data && response.data.id) {
        const post = response.data
        setFormData({
          id: post.id,
          main_image: post.main_image || "",
          title: post.title || "",
          content: post.content || "",
          meta_description: post.meta_description || "",
          images_attachment: post.images_attachment || "",
          tags: post.tags || "",
          slug: post.slug || "",
          author: post.author || "PixLab",
        })

        // Set attachment URLs
        if (post.images_attachment) {
          setAttachmentUrls(post.images_attachment.split(",").filter((url: string) => url.trim()))
        }

        // Set tags
        if (post.tags) {
          setTagsList(post.tags.split(",").filter((tag: string) => tag.trim()))
        }
      } else {
        setMessage({ type: "error", text: "Post not found" })
        router.push("/admin/posts")
      }
    } catch (error) {
      console.error("Error fetching post:", error)
      setMessage({ type: "error", text: "Failed to load post" })
      router.push("/admin/posts")
    } finally {
      setIsLoadingPost(false)
    }
  }, [postId, router])

  useEffect(() => {
    fetchCurrentUser()
    fetchPost()
  }, [fetchCurrentUser, fetchPost])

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
      setFormData((prev) => ({ ...prev, main_image: imageUrl }))
      setMessage({ type: "success", text: "Image principale uploadée avec succès!" })
    } catch (error) {
      setMessage({ type: "error", text: "Erreur lors de l'upload de l'image principale" })
    } finally {
      setUploadingMainImage(false)
    }
  }

  // Handle attachment file upload
  const handleAttachmentUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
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

    setUploadingAttachment(true)
    try {
      const imageUrl = await uploadToCloudinary(file)
      setAttachmentUrls((prev) => [...prev, imageUrl])
      setMessage({ type: "success", text: "Image ajoutée à la galerie avec succès!" })
      // Reset file input
      if (attachmentFileRef.current) {
        attachmentFileRef.current.value = ""
      }
    } catch (error) {
      setMessage({ type: "error", text: "Erreur lors de l'upload de l'image" })
    } finally {
      setUploadingAttachment(false)
    }
  }

  const addAttachmentUrl = () => {
    if (newAttachmentUrl.trim()) {
      setAttachmentUrls((prev) => [...prev, newAttachmentUrl.trim()])
      setNewAttachmentUrl("")
    }
  }

  const removeAttachmentUrl = (index: number) => {
    setAttachmentUrls((prev) => prev.filter((_, i) => i !== index))
  }

  const addTag = () => {
    if (newTag.trim() && !tagsList.includes(newTag.trim().toLowerCase())) {
      setTagsList((prev) => [...prev, newTag.trim().toLowerCase()])
      setNewTag("")
    }
  }

  const removeTag = (index: number) => {
    setTagsList((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const submitData = {
        ...formData,
        images_attachment: attachmentUrls.join(","),
        tags: tagsList.join(","),
        author: currentUser?.name || formData.author, // Keep original author or use current user
      }

      console.log("Updating post with data:", submitData) // Debug log

      const response = await axios.put("http://localhost/devproject/nexjsphpmysql/api2/", submitData, {
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (response.data.status === 1) {
        setMessage({ type: "success", text: "Publication mise à jour avec succès!" })
        setTimeout(() => {
          router.push("/admin/posts")
        }, 2000)
      } else {
        setMessage({ type: "error", text: response.data.message || "Échec de la mise à jour de la publication" })
      }
    } catch (error) {
      console.error("Error updating post:", error)
      setMessage({ type: "error", text: "Une erreur s'est produite lors de la mise à jour" })
    } finally {
      setIsLoading(false)
    }
  }

  const sections = [
    { id: "basic", label: "Informations de base", icon: FileText },
    { id: "seo", label: "SEO & Meta", icon: Globe },
    { id: "media", label: "Médias", icon: ImageIcon },
    { id: "tags", label: "Tags & Catégories", icon: Hash },
  ]

  const completionPercentage = () => {
    let completed = 0
    const total = 5

    if (formData.title.trim()) completed++
    if (formData.content.trim()) completed++
    if (formData.slug.trim()) completed++
    if (formData.meta_description.trim()) completed++
    if (tagsList.length > 0) completed++

    return Math.round((completed / total) * 100)
  }

  if (isLoadingPost) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-pink-400 mx-auto mb-4" />
          <p className="text-white">Chargement de la publication...</p>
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
                  href="/admin/posts"
                  className="p-2 bg-pink-950/50 hover:bg-pink-900 text-pink-300 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <ArrowLeft size={20} />
                </Link>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent">
                    Modifier la publication
                  </h1>
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-gray-400 text-sm">Progression: {completionPercentage()}%</p>
                    <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300"
                        style={{ width: `${completionPercentage()}%` }}
                      ></div>
                    </div>
                    {currentUser && <p className="text-pink-300 text-sm">Éditeur: {currentUser.name}</p>}
                    <p className="text-blue-300 text-sm">Auteur original: {formData.author}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {formData.slug && (
                  <Link
                    href={`/blog/${formData.slug}`}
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
                  disabled={isLoading || !formData.title.trim() || !formData.content.trim() || !formData.slug.trim()}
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
                      Mettre à jour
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
                      <h4 className="text-sm font-medium text-gray-400 mb-2">URL de la publication</h4>
                      <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-600/30">
                        <div className="flex items-center gap-2 text-xs">
                          <LinkIcon className="w-3 h-3 text-blue-400" />
                          <span className="text-gray-400">selfieBox.com/blog/</span>
                          <span className="text-blue-400 font-medium">{formData.slug}</span>
                        </div>
                      </div>
                    </div>
                  )}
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
                        <label htmlFor="title" className="block text-pink-300 font-medium mb-2">
                          Titre de la publication *
                        </label>
                        <input
                          type="text"
                          id="title"
                          name="title"
                          value={formData.title}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                          placeholder="Entrez un titre accrocheur pour votre publication"
                        />
                        <p className="text-xs text-gray-400 mt-1">{formData.title.length}/100 caractères recommandés</p>
                      </div>

                      {/* Slug */}
                      <div>
                        <label htmlFor="slug" className="block text-pink-300 font-medium mb-2">
                          Slug de l'URL *
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Utilisé pour l'URL: /blog/votre-slug)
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
                          placeholder="mon-super-article"
                        />
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-gray-400">
                            Utilisez uniquement des lettres minuscules, chiffres et tirets
                          </p>
                          {formData.slug && <span className="text-xs text-blue-400">/blog/{formData.slug}</span>}
                        </div>
                      </div>

                      {/* Content */}
                      <div>
                        <label htmlFor="content" className="block text-pink-300 font-medium mb-2">
                          Contenu de la publication *
                        </label>
                        <textarea
                          id="content"
                          name="content"
                          value={formData.content}
                          onChange={handleInputChange}
                          required
                          rows={12}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 resize-vertical transition-all"
                          placeholder="Rédigez le contenu de votre publication ici..."
                        />
                        <p className="text-xs text-gray-400 mt-1">
                          {formData.content.split(" ").filter((word) => word.length > 0).length} mots
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* SEO Section */}
                {activeSection === "seo" && (
                  <div className="bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Globe className="w-5 h-5 text-blue-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">SEO & Métadonnées</h2>
                    </div>

                    <div className="space-y-6">
                      {/* Meta Description */}
                      <div>
                        <label htmlFor="meta_description" className="block text-pink-300 font-medium mb-2">
                          Description Meta
                          <span className="text-sm text-pink-400 font-normal ml-2">
                            (Recommandé: 150-160 caractères)
                          </span>
                        </label>
                        <textarea
                          id="meta_description"
                          name="meta_description"
                          value={formData.meta_description}
                          onChange={handleInputChange}
                          rows={3}
                          maxLength={160}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 resize-vertical transition-all"
                          placeholder="Description qui apparaîtra dans les résultats de recherche et sur les réseaux sociaux"
                        />
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-gray-400">
                            Optimisé pour les moteurs de recherche et réseaux sociaux
                          </p>
                          <span
                            className={`text-xs ${formData.meta_description.length > 160 ? "text-red-400" : "text-green-400"}`}
                          >
                            {formData.meta_description.length}/160
                          </span>
                        </div>
                      </div>

                      {/* SEO Preview */}
                      <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-600/30">
                        <h4 className="text-sm font-medium text-gray-300 mb-3">
                          Aperçu dans les résultats de recherche
                        </h4>
                        <div className="space-y-1">
                          <div className="text-blue-400 text-sm hover:underline cursor-pointer">
                            {formData.title || "Titre de votre publication"}
                          </div>
                          <div className="text-green-600 text-xs">
                            https://selfieBox.com/blog/{formData.slug || "votre-slug"}
                          </div>
                          <div className="text-gray-400 text-sm">
                            {formData.meta_description ||
                              "Description meta de votre publication qui apparaîtra dans les résultats de recherche..."}
                          </div>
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
                          <input
                            type="url"
                            id="main_image"
                            name="main_image"
                            value={formData.main_image}
                            onChange={handleInputChange}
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
                                  Cliquez pour sélectionner une image principale
                                  <span className="text-xs">(Max 5MB)</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        {/* Main Image Preview */}
                        {formData.main_image && (
                          <div className="mt-4 relative group">
                            <img
                              src={formData.main_image || "/placeholder.svg"}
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
                              onClick={() => setFormData((prev) => ({ ...prev, main_image: "" }))}
                              className="absolute top-2 right-2 p-1 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Image Attachments */}
                      <div>
                        <label className="block text-pink-300 font-medium mb-4">Galerie d'images</label>

                        {/* Mode Toggle for Attachments */}
                        <div className="flex gap-2 mb-4">
                          <button
                            type="button"
                            onClick={() => setAttachmentMode("url")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              attachmentMode === "url"
                                ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                                : "bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-600/50"
                            }`}
                          >
                            <LinkIcon2 size={16} />
                            URL
                          </button>
                          <button
                            type="button"
                            onClick={() => setAttachmentMode("upload")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              attachmentMode === "upload"
                                ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                                : "bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-600/50"
                            }`}
                          >
                            <Camera size={16} />
                            Upload
                          </button>
                        </div>

                        {/* Attachment Input */}
                        <div className="space-y-4">
                          {attachmentMode === "url" ? (
                            <div className="flex gap-2">
                              <input
                                type="url"
                                value={newAttachmentUrl}
                                onChange={(e) => setNewAttachmentUrl(e.target.value)}
                                className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                                placeholder="URL de l'image à ajouter"
                              />
                              <button
                                type="button"
                                onClick={addAttachmentUrl}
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
                                ref={attachmentFileRef}
                                onChange={handleAttachmentUpload}
                                accept="image/*"
                                className="hidden"
                              />
                              <button
                                type="button"
                                onClick={() => attachmentFileRef.current?.click()}
                                disabled={uploadingAttachment}
                                className="w-full flex items-center justify-center gap-3 px-4 py-6 bg-gray-800/50 border-2 border-dashed border-gray-600/50 rounded-lg text-gray-400 hover:text-white hover:border-pink-400/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {uploadingAttachment ? (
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

                          {/* Attachments Gallery */}
                          {attachmentUrls.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">
                                Images de la galerie ({attachmentUrls.length}):
                              </p>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {attachmentUrls.map((url, index) => (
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
                                      onClick={() => removeAttachmentUrl(index)}
                                      className="absolute top-2 right-2 p-1 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all"
                                    >
                                      <X size={14} />
                                    </button>
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                      <span className="text-white text-xs text-center px-2">
                                        {url.length > 30 ? `${url.substring(0, 30)}...` : url}
                                      </span>
                                    </div>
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

                {/* Tags Section */}
                {activeSection === "tags" && (
                  <div className="bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-yellow-500/20 rounded-lg">
                        <Hash className="w-5 h-5 text-yellow-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">Tags & Catégories</h2>
                    </div>

                    <div className="space-y-6">
                      {/* Tags Input */}
                      <div>
                        <label className="block text-pink-300 font-medium mb-2">Tags de la publication</label>
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newTag}
                              onChange={(e) => setNewTag(e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault()
                                  addTag()
                                }
                              }}
                              className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                              placeholder="Ajouter un tag (ex: selfie, mode, lifestyle)"
                            />
                            <button
                              type="button"
                              onClick={addTag}
                              className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg transition-colors flex items-center gap-2 font-medium"
                            >
                              <Tag size={18} />
                              Ajouter
                            </button>
                          </div>

                          {tagsList.length > 0 && (
                            <div>
                              <p className="text-sm text-pink-300 mb-3">Tags actifs ({tagsList.length}):</p>
                              <div className="flex flex-wrap gap-2">
                                {tagsList.map((tag, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-950/50 to-purple-950/50 rounded-full border border-blue-500/20 group hover:border-blue-400/40 transition-all"
                                  >
                                    <Hash size={12} className="text-blue-400" />
                                    <span className="text-sm text-blue-300">{tag}</span>
                                    <button
                                      type="button"
                                      onClick={() => removeTag(index)}
                                      className="p-1 text-red-400 hover:text-red-300 transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                      <X size={12} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Popular Tags Suggestions */}
                          <div>
                            <p className="text-sm text-gray-400 mb-2">Tags populaires:</p>
                            <div className="flex flex-wrap gap-2">
                              {["selfie", "mode", "lifestyle", "beauté", "photo", "tendance"].map((suggestedTag) => (
                                <button
                                  key={suggestedTag}
                                  type="button"
                                  onClick={() => {
                                    if (!tagsList.includes(suggestedTag)) {
                                      setTagsList((prev) => [...prev, suggestedTag])
                                    }
                                  }}
                                  className="px-3 py-1 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 hover:text-white rounded-full text-xs transition-all border border-gray-600/30 hover:border-gray-500/50"
                                  disabled={tagsList.includes(suggestedTag)}
                                >
                                  #{suggestedTag}
                                </button>
                              ))}
                            </div>
                          </div>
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
