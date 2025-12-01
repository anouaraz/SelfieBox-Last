"use client"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import axios from "axios"
import {
  Camera,
  Sparkles,
  Star,
  ImageIcon,
  Palette,
  Layers,
  Zap,
  Search,
  ChevronRight,
  Heart,
  FileText,
  ArrowRight,
  CreditCard,
  Eye,
  Loader2,
} from "lucide-react"
import DevisOverlay from "@/components/Devis/devis-overlay"

// Define the PhotoBooth interface based on your API response
interface PhotoBooth {
  id: string
  name: string
  description: string
  image_url: string
  video_url?: string
  type: string
  package_price: string
  includes_list?: string
  features_list?: string
  gallery_images?: string
  slug: string
  created_at: string
  updated_at?: string
}

const categories = [
  { name: "All", icon: <Sparkles className="w-4 h-4" /> },
  { name: "Cabines Classiques", icon: <Camera className="w-4 h-4" /> },
  { name: "Cabines Interactives", icon: <Zap className="w-4 h-4" /> },
  { name: "Cabines Open-Air", icon: <ImageIcon className="w-4 h-4" /> },
  { name: "Cabines Thématiques", icon: <Palette className="w-4 h-4" /> },
  { name: "Cabines Modernes", icon: <Layers className="w-4 h-4" /> },
  { name: "Cabines Innovantes", icon: <Star className="w-4 h-4" /> },
]

export default function PhotoBoothRange() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isLoaded, setIsLoaded] = useState(false)
  const [hoveredBooth, setHoveredBooth] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [showDevisOverlay, setShowDevisOverlay] = useState(false)
  const [photoBooths, setPhotoBooths] = useState<PhotoBooth[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true })
  const featuredBoothRef = useRef<HTMLDivElement>(null)

  // Fetch data from API
  useEffect(() => {
    const fetchPhotoBooths = async () => {
      try {
        setLoading(true)
        setError(null)

        // Replace with your actual API endpoint
        const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api3/")

        if (Array.isArray(response.data)) {
          setPhotoBooths(response.data)
        } else {
          setError("Invalid data format received from server")
        }
      } catch (err) {
        console.error("Error fetching photo booths:", err)
        setError("Failed to load photo booths. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchPhotoBooths()
  }, [])

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (showDevisOverlay) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
  }, [showDevisOverlay])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowDevisOverlay(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  const filteredBooths =
    selectedCategory === "All" ? photoBooths : photoBooths.filter((booth) => booth.type === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2,
        duration: 0.8,
      },
    },
  }

  // Loading state
  if (loading) {
    return (
      <section className="py-12 pt-[20vh] bg-gradient-to-b from-black via-black to-[#0a0010] text-white w-full mx-auto relative overflow-hidden min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="mb-4"
          >
            <Loader2 className="w-12 h-12 text-pink-500 mx-auto" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mb-2">Chargement des bornes...</h2>
          <p className="text-gray-400">Veuillez patienter</p>
        </div>
      </section>
    )
  }

  // Error state
  if (error) {
    return (
      <section className="py-12 pt-[20vh] bg-gradient-to-b from-black via-black to-[#0a0010] text-white w-full mx-auto relative overflow-hidden min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="mb-6">
            <Search className="w-16 h-16 text-red-500 mx-auto mb-4" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Erreur de chargement</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <motion.button
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 px-6 rounded-full hover:from-rose-500 hover:to-pink-600 transition duration-300 flex items-center gap-2 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
          >
            <span>Réessayer</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 pt-[20vh] bg-gradient-to-b from-black via-black to-[#0a0010] text-white w-full mx-auto relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-64 h-64 rounded-full bg-pink-500/10 blur-[100px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-rose-500/10 blur-[100px]"
          animate={{
            x: [0, -40, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-pink-500/5 blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-pink-400 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={headerRef}
          className="relative mb-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="absolute -top-12 left-1/2 transform -translate-x-1/2"
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
              scale: { duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" },
            }}
          >
            <Sparkles className="w-16 h-16 text-pink-500 opacity-50" />
          </motion.div>

          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <motion.span
              className="absolute -inset-1 rounded-lg blur-xl bg-gradient-to-r from-rose-600/20 to-pink-600/20"
              animate={{
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
            <h1 className="relative text-4xl md:text-7xl font-bold bg-gradient-to-r from-rose-400 via-pink-500 to-rose-300 bg-clip-text text-transparent mx-auto pb-2">
              <span className="text-white">Nos </span>Bornes
            </h1>
          </motion.div>

          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-light tracking-wide mb-4 bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
              PLONGEZ DANS L&apos;EXPÉRIENCE UNIQUE DE NOS BORNES
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <p className="text-base font-medium mb-8 text-gray-400 max-w-2xl mx-auto">
              Laisse-nous t&apos;aider à amuser tes invités et capturer ton événement d&apos;une manière spéciale avec
              nos cabines photo innovantes et personnalisables.
            </p>
          </motion.div>

          <motion.button
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-3 text-white shadow-lg transition-all duration-300 hover:shadow-pink-500/25"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (featuredBoothRef.current) {
                const yOffset = window.innerHeight / 2 - featuredBoothRef.current.getBoundingClientRect().height / 2
                const y = featuredBoothRef.current.getBoundingClientRect().top + window.pageYOffset - yOffset

                window.scrollTo({
                  top: y,
                  behavior: "smooth",
                })
              }
            }}
          >
            <span className="relative z-10 flex items-center gap-2 font-medium">
              Découvrir nos offres
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-rose-400/20 to-transparent"
              initial={{ x: "100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4 }}
            />
          </motion.button>
        </motion.div>

        {/* Category selector with progress indicator */}
        <div className="mb-16">
          <motion.div
            className="flex flex-wrap justify-center gap-1 md:gap-2 mb-6 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            {categories.map((category, index) => (
              <motion.button
                key={category.name}
                onClick={() => {
                  setSelectedCategory(category.name)
                  setActiveIndex(index)
                }}
                className={`
                  px-4 py-3 font-medium text-base flex items-center gap-2 relative rounded-full
                  transition duration-300 transform
                  ${
                    selectedCategory === category.name
                      ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg shadow-pink-500/20"
                      : "bg-gray-900/50 text-white/50 hover:bg-gray-800/80 hover:text-white/80 backdrop-blur-sm"
                  }
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <span className={selectedCategory === category.name ? "text-white" : "text-gray-400"}>
                  {category.icon}
                </span>
                {category.name}

                {/* Animated dot indicator for active category */}
                {selectedCategory === category.name && (
                  <motion.span
                    className="absolute -right-1 -top-1 w-3 h-3 bg-white rounded-full"
                    layoutId="categoryDot"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* Progress bar */}
          <div className="w-full max-w-md mx-auto bg-gray-800/50 h-1 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-rose-500 to-pink-600"
              initial={{ width: "0%" }}
              animate={{ width: `${((activeIndex + 1) / categories.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            className="relative"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {/* Featured booth - larger display for the first item */}
            {filteredBooths.length > 0 && (
              <motion.div className="mb-16" variants={itemVariants}>
                <div className="text-center mb-8">
                  <motion.h2
                    className="text-2xl font-bold inline-block relative"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="bg-gradient-to-r from-rose-400 via-pink-500 to-rose-300 bg-clip-text text-transparent">
                      {selectedCategory === "All" ? "Notre Sélection" : selectedCategory}
                    </span>
                    <motion.span
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-300"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    />
                  </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto" ref={featuredBoothRef}>
                  <motion.div
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    onHoverStart={() => setHoveredBooth(filteredBooths[0].id)}
                    onHoverEnd={() => setHoveredBooth(null)}
                  >
                    <Link href={`/nos-bornes/${filteredBooths[0].slug || filteredBooths[0].id}`} className="block">
                      <Image
                        src={filteredBooths[0].image_url || "/placeholder.svg"}
                        alt={filteredBooths[0].name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Spotlight effect on hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-radial from-transparent to-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      />

                      {/* Featured badge */}
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                        <Star className="w-3 h-3 fill-white" />
                        FEATURED
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/70 to-transparent">
                        <h3 className="text-2xl font-bold text-white mb-2">{filteredBooths[0].name}</h3>
                        <p className="text-gray-300 mb-4 line-clamp-2">{filteredBooths[0].description}</p>

                        <div className="flex items-center justify-between">
                          <span className="text-xl font-bold text-pink-400">{filteredBooths[0].package_price}</span>
                          <motion.span
                            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white py-2 px-4 rounded-full hover:bg-white/20 transition duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <span>Voir plus</span>
                            <ChevronRight className="w-4 h-4" />
                          </motion.span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>

                  <div className="flex flex-col justify-center">
                    <motion.h3
                      className="text-3xl font-bold mb-4 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-300 bg-clip-text text-transparent"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {filteredBooths[0].name}
                    </motion.h3>

                    <motion.p
                      className="text-gray-300 mb-6 text-lg"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      {filteredBooths[0].description}
                    </motion.p>

                    <motion.div
                      className="grid grid-cols-2 gap-4 mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center">
                          <Camera className="w-5 h-5 text-pink-400" />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-300">Type</h4>
                          <p className="text-white font-semibold">{filteredBooths[0].type}</p>
                        </div>
                      </div>

                      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center">
                          <Zap className="w-5 h-5 text-pink-400" />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-300">Prix</h4>
                          <p className="text-white font-semibold">{filteredBooths[0].package_price}</p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex gap-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <motion.button
                        className="group relative overflow-hidden rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:shadow-pink-500/25"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowDevisOverlay(true)}
                      >
                        <span className="relative z-10 flex items-center gap-2 font-medium">
                          Devis
                          <FileText className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                        </span>
                        <motion.span
                          className="absolute inset-0 bg-gradient-to-r from-rose-400/20 to-transparent"
                          initial={{ x: "100%" }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.4 }}
                        />
                      </motion.button>

                      <Link href={`/nos-bornes/${filteredBooths[0].slug || filteredBooths[0].id}`}>
                        <motion.button
                          className="rounded-full bg-white/10 backdrop-blur-sm px-6 py-3 text-white flex items-center gap-2 hover:bg-white/20 transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <CreditCard className="w-4 h-4 text-pink-400" />
                          <span>Découvrir</span>
                        </motion.button>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Grid of remaining booths */}
            {filteredBooths.length > 1 && (
              <>
                <div className="text-center mb-8">
                  <motion.h2
                    className="text-2xl font-bold inline-block relative"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="bg-gradient-to-r from-rose-400 via-pink-500 to-rose-300 bg-clip-text text-transparent">
                      Autres modèles
                    </span>
                    <motion.span
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-300"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    />
                  </motion.h2>
                </div>

                <motion.div
                  className={`
                    grid 
                    ${filteredBooths.length === 2 ? "grid-cols-1 md:grid-cols-2 max-w-2xl" : ""}
                    ${filteredBooths.length === 3 ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-4xl" : ""}
                    ${filteredBooths.length >= 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : ""}
                    gap-6 mx-auto
                  `}
                  variants={containerVariants}
                >
                  {filteredBooths.slice(1).map((booth, index) => (
                    <motion.div
                      key={booth.id}
                      variants={itemVariants}
                      whileHover={{ y: -10, transition: { duration: 0.3 } }}
                      custom={index}
                      className="group"
                      onHoverStart={() => setHoveredBooth(booth.id)}
                      onHoverEnd={() => setHoveredBooth(null)}
                    >
                      <Link href={`/nos-bornes/${booth.slug || booth.id}`} className="block">
                        <motion.div
                          className="relative aspect-[4/3] overflow-hidden rounded-xl group cursor-pointer"
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Image
                            src={booth.image_url || "/placeholder.svg"}
                            alt={booth.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />

                          {/* Animated gradient overlay */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500"
                            animate={hoveredBooth === booth.id ? { opacity: 0 } : { opacity: 1 }}
                          />

                          {/* Hover overlay with animation */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            initial={{ opacity: 0 }}
                            animate={hoveredBooth === booth.id ? { opacity: 1 } : { opacity: 0 }}
                          />

                          {/* Default view - only title - THIS IS THE ELEMENT WE NEED TO HIDE ON HOVER */}
                          {hoveredBooth !== booth.id && (
                            <motion.div
                              className="absolute bottom-4 left-4 right-4 z-10"
                              initial={{ y: 20, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ delay: 0.1 * index, duration: 0.5 }}
                            >
                              <h3 className="text-xl font-semibold text-white text-start">{booth.name}</h3>
                            </motion.div>
                          )}

                          {/* Hover view */}
                          <AnimatePresence>
                            {hoveredBooth === booth.id && (
                              <motion.div
                                className="absolute inset-0 flex flex-col justify-center items-center p-6 z-20"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <motion.div
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.5 }}
                                  className="w-full h-full flex flex-col justify-center items-center"
                                >
                                  <motion.div
                                    className="mb-4 p-3 rounded-full bg-pink-500/20"
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 1 }}
                                  >
                                    <Camera className="w-6 h-6 text-pink-400" />
                                  </motion.div>

                                  <h3 className="text-xl font-semibold text-white mb-2">{booth.name}</h3>
                                  <p className="text-sm text-gray-300 mb-4 text-center line-clamp-3">
                                    {booth.description}
                                  </p>
                                  <p className="text-lg font-semibold text-pink-400 mb-4">{booth.package_price}</p>
                                  <motion.span
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-600 text-white py-2 px-4 rounded-full hover:from-rose-500 hover:to-pink-600 transition duration-300"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                  >
                                    <span>Voir plus</span>
                                    <ChevronRight className="w-4 h-4" />
                                  </motion.span>
                                </motion.div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* Animated corner decoration */}
                          <motion.div
                            className="absolute top-3 right-3 w-6 h-6 text-pink-400 opacity-0 group-hover:opacity-100"
                            animate={{
                              rotate: [0, 360],
                              scale: [0.8, 1, 0.8],
                            }}
                            transition={{
                              rotate: { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                              scale: { duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" },
                            }}
                          >
                            <Sparkles className="w-full h-full" />
                          </motion.div>

                          {/* Quick action buttons */}
                          <div className="absolute top-3 left-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <motion.button
                              className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Heart className="w-4 h-4 text-pink-400" />
                            </motion.button>
                            <motion.button
                              className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Eye className="w-4 h-4 text-white" />
                            </motion.button>
                          </div>
                        </motion.div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Empty state with animation */}
        {filteredBooths.length === 0 && !loading && (
          <motion.div
            className="flex flex-col items-center justify-center py-20 bg-gray-900/30 backdrop-blur-sm rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
              className="mb-6"
            >
              <Search className="w-20 h-20 text-gray-600" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">Aucun photobooth trouvé</h3>
            <p className="text-xl text-gray-400 mb-6">Aucun modèle disponible dans cette catégorie</p>
            <motion.button
              className="bg-gradient-to-r from-rose-500 to-pink-600 text-white py-2 px-6 rounded-full hover:from-rose-500 hover:to-pink-600 transition duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory("All")}
            >
              <span>Voir tous les modèles</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}

        {/* Call to action section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-md p-8 md:p-12 rounded-2xl relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-pink-500/10 blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                }}
              />
            </div>

            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-300 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Prêt à créer des souvenirs inoubliables?
            </motion.h2>

            <motion.p
              className="text-gray-300 mb-8 max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              Nos photobooths transformeront votre événement en une expérience mémorable. Contactez-nous dès aujourd'hui
              pour une consultation personnalisée.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.button
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-3 text-white shadow-lg transition-all duration-300 hover:shadow-pink-500/25"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2 font-medium">
                  Demander un devis
                </span>
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-rose-400/20 to-transparent"
                  initial={{ x: "100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.button>

              <motion.button
                className="rounded-full bg-white/10 backdrop-blur-sm px-8 py-3 text-white hover:bg-white/20 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Nous contacter
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Devis Overlay */}
      {showDevisOverlay && <DevisOverlay onClose={() => setShowDevisOverlay(false)} />}
    </section>
  )
}
