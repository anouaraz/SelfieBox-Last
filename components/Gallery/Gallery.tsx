"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Heart, Maximize2, X, ChevronLeft, ChevronRight, Download, Share2, Grid, Layers, Sparkles } from "lucide-react"

// Define the PhotoBooth type
type PhotoBooth = {
  id: string
  name: string
  type: string
  galleryImages: string[]
}

interface GalleryPageProps {
  photoBooths: PhotoBooth[]
}

export default function GalleryPage({ photoBooths }: GalleryPageProps) {
  const [selectedProduct, setSelectedProduct] = useState<PhotoBooth | null>(null)
  const [expandedImage, setExpandedImage] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("grid")
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [flashEffect, setFlashEffect] = useState(false)

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (expandedImage) {
      // Save the current overflow style
      const originalStyle = window.getComputedStyle(document.body).overflow
      // Prevent scrolling on the body
      document.body.style.overflow = "hidden"
      // Re-enable scrolling when component unmounts or modal closes
      return () => {
        document.body.style.overflow = originalStyle
      }
    }
  }, [expandedImage])

  useEffect(() => {
    // Set the first product as active when the component mounts
    if (photoBooths.length > 0) {
      setSelectedProduct(photoBooths[0])
    }
  }, [photoBooths])

  const handleExpandImage = (e: React.MouseEvent, image: string, index: number) => {
    e.stopPropagation() // Prevent event bubbling
    // Flash effect when opening image
    setFlashEffect(true)
    setTimeout(() => setFlashEffect(false), 300)
    setExpandedImage(image)
    setCurrentIndex(index)
  }

  const handleCloseExpanded = () => {
    setExpandedImage(null)
  }

  const navigateImage = (direction: "next" | "prev") => {
    if (!selectedProduct) return

    const totalImages = selectedProduct.galleryImages.length
    const newIndex =
      direction === "next" ? (currentIndex + 1) % totalImages : (currentIndex - 1 + totalImages) % totalImages

    // Flash effect when changing image
    setFlashEffect(true)
    setTimeout(() => setFlashEffect(false), 300)

    setCurrentIndex(newIndex)
    if (expandedImage) {
      setExpandedImage(selectedProduct.galleryImages[newIndex] || "")
    }
  }

  const toggleLike = (e: React.MouseEvent, imageId: string) => {
    e.stopPropagation() // Prevent event bubbling
    setLiked((prev) => ({
      ...prev,
      [imageId]: !prev[imageId],
    }))
  }

  // Show message if no products available
  if (photoBooths.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black to-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Galerie Immersive</h1>
          <p className="text-gray-400 mb-8">Aucun produit disponible pour le moment.</p>
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50" />

      {/* Gradient orbs - reduced size on mobile */}
      <div className="fixed top-0 right-0 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] rounded-full bg-pink-500/15 blur-[100px]" />
      <div className="fixed bottom-0 left-0 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] rounded-full bg-rose-500/10 blur-[100px]" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] rounded-full bg-pink-500/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 md:py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12 text-center"
        >
          <h1 className="mt-[5vh] sm:mt-[8vh] md:mt-[10vh] mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-600">
              Galerie Immersive
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-slate-400 mb-6 sm:mb-8 text-sm sm:text-base">
            Explorez notre collection exclusive de photobooths pour tous vos événements
          </p>

          {/* View mode selector - scrollable on mobile */}
          <div className="flex justify-center gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 px-2 -mx-2">
            <motion.button
              onClick={() => setViewMode("grid")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium flex items-center transition-all duration-300 whitespace-nowrap ${
                viewMode === "grid"
                  ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg shadow-pink-500/20"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              <Grid className="mr-1.5 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
              Vue Grille
            </motion.button>
            <motion.button
              onClick={() => setViewMode("masonry")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium flex items-center transition-all duration-300 whitespace-nowrap ${
                viewMode === "masonry"
                  ? "bg-gradient-to-r from-pink-600 to-rose-700 text-white shadow-lg shadow-pink-500/20"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              <Layers className="mr-1.5 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
              Mosaïque
            </motion.button>
          </div>
        </motion.div>

        {/* Product selector - scrollable on mobile */}
        <div className="flex overflow-x-auto pb-3 mb-8 sm:mb-12 relative z-20 px-2 -mx-2 sm:flex-wrap sm:justify-center overflow-visible">
          {photoBooths.map((product) => (
            <motion.button
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 pr-8 font-medium text-sm sm:text-base transition duration-300 relative rounded-full mx-1 flex-shrink-0 flex items-center overflow-visible ${
                selectedProduct?.id === product.id
                  ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg shadow-pink-500/20"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {product.name}
              {selectedProduct?.id === product.id && (
                <motion.div
                  layoutId="sparkle"
                  className="absolute -top-1 -right-1 z-10 pointer-events-none"
                  style={{ transform: "translate(2px, -2px)" }}
                >
                  <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-rose-300 drop-shadow-sm" />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Show message if selected product has no gallery images */}
        {selectedProduct && selectedProduct.galleryImages.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">Aucune image de galerie disponible pour {selectedProduct.name}</p>
          </div>
        )}

        {/* Grid View */}
        {selectedProduct && selectedProduct.galleryImages.length > 0 && viewMode === "grid" && (
          <div className=" md:w-[90%] mx-auto grid gap-3 sm:gap-4 md:gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 relative z-10">
            {selectedProduct.galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={(e) => handleExpandImage(e, image, index)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-800 shadow-xl shadow-black/20 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-pink-500/10">
                  {/* Glass effect top bar - simplified for mobile */}
                  <div className="absolute top-0 left-0 right-0 h-8 sm:h-12 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm z-10 flex items-center justify-between px-2 sm:px-4">
                    <span className="text-[10px] sm:text-xs font-medium text-white/80">
                      {index + 1}/{selectedProduct.galleryImages.length}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => toggleLike(e, `${selectedProduct.id}-${index}`)}
                      className="text-white/80 p-1.5"
                    >
                      <Heart
                        size={12}
                        fill={liked[`${selectedProduct.id}-${index}`] ? "#ec4899" : "none"}
                        className={liked[`${selectedProduct.id}-${index}`] ? "text-pink-500" : "text-white/80"}
                      />
                    </motion.button>
                  </div>

                  <Image
                    src={image || "/placeholder.svg?height=400&width=400"}
                    alt={`${selectedProduct.name} - Image ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                  />

                  {/* Bottom gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Info overlay - simplified for mobile */}
                  <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="text-sm sm:text-lg font-semibold text-white line-clamp-1">{selectedProduct.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 line-clamp-1">{selectedProduct.type}</p>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-2 sm:mt-3 px-2 sm:px-3 py-1 sm:py-1.5 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-lg text-white text-[10px] sm:text-xs font-medium flex items-center w-fit transition-colors"
                    >
                      <Maximize2 size={10} className="mr-1 sm:mr-1.5" />
                      <span className="hidden xs:inline">Voir en Plein Écran</span>
                      <span className="xs:hidden">Agrandir</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Masonry View */}
        {selectedProduct && selectedProduct.galleryImages.length > 0 && viewMode === "masonry" && (
          <div className="columns-1 xs:columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4 relative z-10">
            {selectedProduct.galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="mb-3 sm:mb-4 break-inside-avoid"
              >
                <div
                  onClick={(e) => handleExpandImage(e, image, index)}
                  className={`relative overflow-hidden rounded-xl bg-slate-800 shadow-xl shadow-black/20 cursor-pointer group
                    ${index % 3 === 0 ? "aspect-[3/4]" : index % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`}
                >
                  <Image
                    src={image || "/placeholder.svg?height=400&width=400"}
                    alt={`${selectedProduct.name} - Image ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  />

                  {/* Overlay with gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Info overlay - improved for touch */}
                  <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] sm:text-xs font-medium text-white/90 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                        {index + 1}/{selectedProduct.galleryImages.length}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleLike(e, `${selectedProduct.id}-${index}`)
                        }}
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                          liked[`${selectedProduct.id}-${index}`]
                            ? "bg-pink-500 text-white"
                            : "bg-black/30 backdrop-blur-sm text-white/80 hover:bg-black/50"
                        }`}
                      >
                        <Heart size={12} fill={liked[`${selectedProduct.id}-${index}`] ? "white" : "none"} />
                      </motion.button>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-lg text-white text-[10px] sm:text-xs font-medium flex items-center w-fit transition-colors"
                    >
                      <Maximize2 size={10} className="mr-1 sm:mr-1.5" />
                      Agrandir
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Expanded image modal - improved for mobile */}
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[9999] flex items-center justify-center p-2 sm:p-4 isolate"
            onClick={handleCloseExpanded}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-h-[100vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image container with max-height constraint */}
              <div className="relative max-w-6xl w-full max-h-[80vh] sm:max-h-[90vh] flex items-center justify-center">
                <Image
                  src={expandedImage || "/placeholder.svg?height=800&width=1200"}
                  alt="Vue agrandie"
                  width={1200}
                  height={800}
                  className="object-contain max-h-[80vh] sm:max-h-[90vh] w-auto h-auto rounded-lg"
                  sizes="100vw"
                />

                {/* Film grain overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMjAwdjIwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')] opacity-20 mix-blend-overlay pointer-events-none rounded-lg" />
              </div>

              {/* Action buttons - improved for mobile */}
              <div className="absolute top-2 sm:top-4 right-2 sm:right-4 flex gap-1.5 sm:gap-2 z-10">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    // Download functionality would go here
                  }}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-pink-600 transition-colors"
                >
                  <Download size={14} className="sm:w-5 sm:h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    // Share functionality would go here
                  }}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-pink-600 transition-colors"
                >
                  <Share2 size={14} className="sm:w-5 sm:h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleLike(e, `${selectedProduct?.id}-${currentIndex}`)
                  }}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${liked[`${selectedProduct?.id}-${currentIndex}`] ? "bg-pink-500" : "bg-black/80"} backdrop-blur-sm flex items-center justify-center text-white hover:bg-pink-600 transition-colors`}
                >
                  <Heart
                    size={14}
                    className="sm:w-5 sm:h-5"
                    fill={liked[`${selectedProduct?.id}-${currentIndex}`] ? "white" : "none"}
                  />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCloseExpanded()
                  }}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                >
                  <X size={14} className="sm:w-5 sm:h-5" />
                </motion.button>
              </div>

              {/* Navigation buttons - improved for mobile */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation()
                  navigateImage("prev")
                }}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-pink-600 transition-colors"
              >
                <ChevronLeft size={16} className="sm:w-6 sm:h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation()
                  navigateImage("next")
                }}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-pink-600 transition-colors"
              >
                <ChevronRight size={16} className="sm:w-6 sm:h-6" />
              </motion.button>

              {/* Image counter/pagination - improved for mobile */}
              <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1 sm:gap-1.5">
                {selectedProduct?.galleryImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation()
                      setCurrentIndex(index)
                      setExpandedImage(selectedProduct.galleryImages[index] || "")
                    }}
                    className={`transition-all ${
                      index === currentIndex
                        ? "w-4 sm:w-6 h-1.5 sm:h-2 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full"
                        : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/30 hover:bg-white/50 rounded-full"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flash effect */}
      <AnimatePresence>
        {flashEffect && (
          <motion.div
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-white z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </div>
  )
}
