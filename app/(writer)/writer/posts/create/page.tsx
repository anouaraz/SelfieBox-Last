"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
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

export default function WriterCreatePostPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [currentUser, setCurrentUser] = useState<{ name: string } | null>(null)
  const [formData, setFormData] = useState<FormData>({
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
        if (data.user && data.user.role === "writer") {
          setCurrentUser(data.user)
          setFormData((prev) => ({ ...prev, author: data.user.name }))
        }
      }
    } catch (error) {
      console.error("Failed to fetch current user:", error)
    }
  }, [])

  useEffect(() => {
    fetchCurrentUser()
  }, [fetchCurrentUser])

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

    // Auto-generate slug from title
    if (name === "title" && !formData.slug) {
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
      setMessage({ type: "error", text: "Please select a valid image file" })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: "error", text: "File size should not exceed 5MB" })
      return
    }

    setUploadingMainImage(true)
    try {
      const imageUrl = await uploadToCloudinary(file)
      setFormData((prev) => ({ ...prev, main_image: imageUrl }))
      setMessage({ type: "success", text: "Main image uploaded successfully!" })
    } catch (error) {
      setMessage({ type: "error", text: "Error uploading main image" })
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
      setMessage({ type: "error", text: "Please select a valid image file" })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: "error", text: "File size should not exceed 5MB" })
      return
    }

    setUploadingAttachment(true)
    try {
      const imageUrl = await uploadToCloudinary(file)
      setAttachmentUrls((prev) => [...prev, imageUrl])
      setMessage({ type: "success", text: "Image added to gallery successfully!" })
      // Reset file input
      if (attachmentFileRef.current) {
        attachmentFileRef.current.value = ""
      }
    } catch (error) {
      setMessage({ type: "error", text: "Error uploading image" })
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
        author: currentUser?.name || "Writer",
      }

      const response = await axios.post("http://localhost/devproject/nexjsphpmysql/api2/", submitData, {
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (response.data.status === 1) {
        setMessage({ type: "success", text: "Post created successfully!" })
        setTimeout(() => {
          router.push("/writer/posts")
        }, 2000)
      } else {
        setMessage({ type: "error", text: response.data.message || "Failed to create post" })
      }
    } catch (error) {
      console.error("Error creating post:", error)
      setMessage({ type: "error", text: "An error occurred while creating the post" })
    } finally {
      setIsLoading(false)
    }
  }

  const sections = [
    { id: "basic", label: "Basic Information", icon: FileText },
    { id: "seo", label: "SEO & Meta", icon: Globe },
    { id: "media", label: "Media", icon: ImageIcon },
    { id: "tags", label: "Tags & Categories", icon: Hash },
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-black"></div>

      {/* Creative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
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
            <Sparkles className="w-4 h-4 text-blue-400/30 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="sticky top-0 z-20 backdrop-blur-xl bg-slate-900/80 border-b border-blue-500/20">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link
                  href="/writer/posts"
                  className="p-2 bg-blue-950/50 hover:bg-blue-900 text-blue-300 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <ArrowLeft size={20} />
                </Link>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                    Write New Post
                  </h1>
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-slate-400 text-sm">Progress: {completionPercentage()}%</p>
                    <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                        style={{ width: `${completionPercentage()}%` }}
                      ></div>
                    </div>
                    {currentUser && <p className="text-blue-300 text-sm">Author: {currentUser.name}</p>}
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
                    Preview
                  </Link>
                )}
                <button
                  type="submit"
                  form="create-form"
                  disabled={isLoading || !formData.title.trim() || !formData.content.trim() || !formData.slug.trim()}
                  className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Publishing...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      Publish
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
                <div className="bg-gradient-to-br from-slate-900/80 to-blue-950/40 backdrop-blur-sm rounded-xl border border-blue-500/20 p-4">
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
                              ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                              : "text-slate-400 hover:text-white hover:bg-slate-800/50"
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
                    <div className="mt-6 pt-4 border-t border-slate-700">
                      <h4 className="text-sm font-medium text-slate-400 mb-2">Post URL</h4>
                      <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-600/30">
                        <div className="flex items-center gap-2 text-xs">
                          <LinkIcon className="w-3 h-3 text-blue-400" />
                          <span className="text-slate-400">selfieBox.com/blog/</span>
                          <span className="text-blue-400 font-medium">{formData.slug}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quick Tips */}
                  <div className="mt-6 pt-4 border-t border-slate-700">
                    <h4 className="text-sm font-medium text-slate-400 mb-3">Writing Tips</h4>
                    <div className="space-y-2 text-xs text-slate-500">
                      <p>• Write engaging headlines</p>
                      <p>• Create unique, descriptive slugs</p>
                      <p>• Add meta descriptions for SEO</p>
                      <p>• Use relevant tags</p>
                      <p>• Optimize your images</p>
                    </div>
                  </div>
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
                  <div className="bg-gradient-to-br from-slate-900/80 to-blue-950/40 backdrop-blur-sm rounded-xl border border-blue-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <FileText className="w-5 h-5 text-blue-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">Basic Information</h2>
                    </div>

                    <div className="space-y-6">
                      {/* Title */}
                      <div>
                        <label htmlFor="title" className="block text-blue-300 font-medium mb-2">
                          Post Title *
                        </label>
                        <input
                          type="text"
                          id="title"
                          name="title"
                          value={formData.title}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
                          placeholder="Enter an engaging title for your post"
                        />
                        <p className="text-xs text-slate-400 mt-1">
                          {formData.title.length}/100 characters recommended
                        </p>
                      </div>

                      {/* Slug */}
                      <div>
                        <label htmlFor="slug" className="block text-blue-300 font-medium mb-2">
                          URL Slug *
                          <span className="text-sm text-blue-400 font-normal ml-2">
                            (Used for URL: /blog/your-slug)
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
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
                          placeholder="my-awesome-article"
                        />
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-slate-400">Use only lowercase letters, numbers and hyphens</p>
                          {formData.slug && <span className="text-xs text-blue-400">/blog/{formData.slug}</span>}
                        </div>
                      </div>

                      {/* Content */}
                      <div>
                        <label htmlFor="content" className="block text-blue-300 font-medium mb-2">
                          Post Content *
                        </label>
                        <textarea
                          id="content"
                          name="content"
                          value={formData.content}
                          onChange={handleInputChange}
                          required
                          rows={12}
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 resize-vertical transition-all"
                          placeholder="Write your post content here..."
                        />
                        <p className="text-xs text-slate-400 mt-1">
                          {formData.content.split(" ").filter((word) => word.length > 0).length} words
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* SEO Section */}
                {activeSection === "seo" && (
                  <div className="bg-gradient-to-br from-slate-900/80 to-blue-950/40 backdrop-blur-sm rounded-xl border border-blue-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-green-500/20 rounded-lg">
                        <Globe className="w-5 h-5 text-green-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">SEO & Metadata</h2>
                    </div>

                    <div className="space-y-6">
                      {/* Meta Description */}
                      <div>
                        <label htmlFor="meta_description" className="block text-blue-300 font-medium mb-2">
                          Meta Description
                          <span className="text-sm text-blue-400 font-normal ml-2">
                            (Recommended: 150-160 characters)
                          </span>
                        </label>
                        <textarea
                          id="meta_description"
                          name="meta_description"
                          value={formData.meta_description}
                          onChange={handleInputChange}
                          rows={3}
                          maxLength={160}
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 resize-vertical transition-all"
                          placeholder="Description that will appear in search results and social media"
                        />
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-slate-400">Optimized for search engines and social media</p>
                          <span
                            className={`text-xs ${formData.meta_description.length > 160 ? "text-red-400" : "text-green-400"}`}
                          >
                            {formData.meta_description.length}/160
                          </span>
                        </div>
                      </div>

                      {/* SEO Preview */}
                      <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-600/30">
                        <h4 className="text-sm font-medium text-slate-300 mb-3">Search Results Preview</h4>
                        <div className="space-y-1">
                          <div className="text-blue-400 text-sm hover:underline cursor-pointer">
                            {formData.title || "Your post title"}
                          </div>
                          <div className="text-green-600 text-xs">
                            https://selfieBox.com/blog/{formData.slug || "your-slug"}
                          </div>
                          <div className="text-slate-400 text-sm">
                            {formData.meta_description ||
                              "Meta description of your post that will appear in search results..."}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Media Section */}
                {activeSection === "media" && (
                  <div className="bg-gradient-to-br from-slate-900/80 to-blue-950/40 backdrop-blur-sm rounded-xl border border-blue-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-purple-500/20 rounded-lg">
                        <ImageIcon className="w-5 h-5 text-purple-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">Media & Images</h2>
                    </div>

                    <div className="space-y-8">
                      {/* Main Image */}
                      <div>
                        <label className="block text-blue-300 font-medium mb-4">Featured Image</label>

                        {/* Mode Toggle for Main Image */}
                        <div className="flex gap-2 mb-4">
                          <button
                            type="button"
                            onClick={() => setMainImageMode("url")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              mainImageMode === "url"
                                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                : "bg-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-600/50"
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
                                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                : "bg-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-600/50"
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
                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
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
                              className="w-full flex items-center justify-center gap-3 px-4 py-6 bg-slate-800/50 border-2 border-dashed border-slate-600/50 rounded-lg text-slate-400 hover:text-white hover:border-blue-400/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {uploadingMainImage ? (
                                <>
                                  <Loader2 className="w-5 h-5 animate-spin" />
                                  Uploading...
                                </>
                              ) : (
                                <>
                                  <Upload className="w-5 h-5" />
                                  Click to select a featured image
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
                              alt="Featured image preview"
                              className="w-full max-w-md h-48 object-cover rounded-lg border border-blue-500/20"
                              onError={(e) => {
                                e.currentTarget.style.display = "none"
                              }}
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                              <span className="text-white text-sm">Featured Image</span>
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
                        <label className="block text-blue-300 font-medium mb-4">Image Gallery</label>

                        {/* Mode Toggle for Attachments */}
                        <div className="flex gap-2 mb-4">
                          <button
                            type="button"
                            onClick={() => setAttachmentMode("url")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                              attachmentMode === "url"
                                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                : "bg-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-600/50"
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
                                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                : "bg-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-600/50"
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
                                className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
                                placeholder="Image URL to add"
                              />
                              <button
                                type="button"
                                onClick={addAttachmentUrl}
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2 font-medium"
                              >
                                <Upload size={18} />
                                Add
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
                                className="w-full flex items-center justify-center gap-3 px-4 py-6 bg-slate-800/50 border-2 border-dashed border-slate-600/50 rounded-lg text-slate-400 hover:text-white hover:border-blue-400/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {uploadingAttachment ? (
                                  <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Uploading...
                                  </>
                                ) : (
                                  <>
                                    <Upload className="w-5 h-5" />
                                    Click to add image to gallery
                                    <span className="text-xs">(Max 5MB)</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}

                          {/* Attachments Gallery */}
                          {attachmentUrls.length > 0 && (
                            <div>
                              <p className="text-sm text-blue-300 mb-3">Gallery images ({attachmentUrls.length}):</p>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {attachmentUrls.map((url, index) => (
                                  <div key={index} className="relative group">
                                    <img
                                      src={url || "/placeholder.svg"}
                                      alt={`Image ${index + 1}`}
                                      className="w-full h-32 object-cover rounded-lg border border-blue-500/20"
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
                  <div className="bg-gradient-to-br from-slate-900/80 to-blue-950/40 backdrop-blur-sm rounded-xl border border-blue-500/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-yellow-500/20 rounded-lg">
                        <Hash className="w-5 h-5 text-yellow-400" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">Tags & Categories</h2>
                    </div>

                    <div className="space-y-6">
                      {/* Tags Input */}
                      <div>
                        <label className="block text-blue-300 font-medium mb-2">Post Tags</label>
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
                              className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
                              placeholder="Add a tag (e.g., selfie, fashion, lifestyle)"
                            />
                            <button
                              type="button"
                              onClick={addTag}
                              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2 font-medium"
                            >
                              <Tag size={18} />
                              Add
                            </button>
                          </div>

                          {tagsList.length > 0 && (
                            <div>
                              <p className="text-sm text-blue-300 mb-3">Active tags ({tagsList.length}):</p>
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
                            <p className="text-sm text-slate-400 mb-2">Popular tags:</p>
                            <div className="flex flex-wrap gap-2">
                              {["selfie", "fashion", "lifestyle", "beauty", "photo", "trending"].map((suggestedTag) => (
                                <button
                                  key={suggestedTag}
                                  type="button"
                                  onClick={() => {
                                    if (!tagsList.includes(suggestedTag)) {
                                      setTagsList((prev) => [...prev, suggestedTag])
                                    }
                                  }}
                                  className="px-3 py-1 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 hover:text-white rounded-full text-xs transition-all border border-slate-600/30 hover:border-slate-500/50"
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
