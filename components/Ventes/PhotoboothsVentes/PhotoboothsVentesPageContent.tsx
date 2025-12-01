"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react"

interface Product {
  id: string
  title: string
  image: string
  content: {
    price: string
    overview: string
    dimensions: string
    softwareFeatures: string
    additionalFeatures: string
  }
  galleryImages?: string[]
}

interface VideoPageContentProps {
  product: Product
}

interface GalleryProps {
  images?: string[]
}

function Gallery({ images = [] }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleImageClick = (image: string, index: number) => {
    setSelectedImage(image)
    setCurrentIndex(index)
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (images.length > 0) {
      const newIndex = (currentIndex - 1 + images.length) % images.length
      setSelectedImage(images[newIndex])
      setCurrentIndex(newIndex)
    }
  }

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (images.length > 0) {
      const newIndex = (currentIndex + 1) % images.length
      setSelectedImage(images[newIndex])
      setCurrentIndex(newIndex)
    }
  }

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return

      if (e.key === "ArrowLeft") {
        const newIndex = (currentIndex - 1 + images.length) % images.length
        setSelectedImage(images[newIndex])
        setCurrentIndex(newIndex)
      } else if (e.key === "ArrowRight") {
        const newIndex = (currentIndex + 1) % images.length
        setSelectedImage(images[newIndex])
        setCurrentIndex(newIndex)
      } else if (e.key === "Escape") {
        setSelectedImage(null)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImage, currentIndex, images])

  // Don't render gallery if no images
  if (!images || images.length === 0) {
    return null
  }

  return (
    <div className="mt-8">
      {/* Photobooth-style header */}
      <div className="mb-6 flex items-center justify-center">
        <div className="bg-gradient-to-r from-rose-500 to-pink-600 p-1 rounded-lg inline-block">
          <div className="bg-black px-6 py-3 rounded-md flex items-center gap-3">
            <Camera className="h-5 w-5 text-pink-500" />
            <span className="text-lg font-bold text-white">Photobooth Gallery</span>
            <Camera className="h-5 w-5 text-pink-500" />
          </div>
        </div>
      </div>

      {/* Photobooth-style gallery grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {images.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{
              y: -10,
              transition: { duration: 0.2 },
            }}
            className="cursor-pointer"
            onClick={() => handleImageClick(image, index)}
          >
            {/* Polaroid-style frame */}
            <div className="bg-white p-2 pb-8 rounded-md shadow-lg transform rotate-0 hover:rotate-2 transition-all duration-300">
              <div className="relative aspect-square overflow-hidden mb-2">
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg"
                  }}
                />
                {/* Pink overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/30 to-rose-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Photobooth strip dots */}
              <div className="flex justify-center gap-1 mt-1">
                <div className="w-1 h-1 rounded-full bg-pink-500"></div>
                <div className="w-1 h-1 rounded-full bg-pink-500"></div>
                <div className="w-1 h-1 rounded-full bg-pink-500"></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Photobooth-style lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-r from-rose-500 to-pink-600 opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-r from-rose-500 to-pink-600 opacity-30"></div>

            {/* Main image container */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-[85vw] max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Polaroid-style frame for lightbox */}
              <div className="bg-white p-3 pb-16 rounded-md shadow-xl">
                <div className="relative">
                  <Image
                    src={selectedImage || "/placeholder.svg"}
                    alt={`Gallery image ${currentIndex + 1}`}
                    width={1200}
                    height={800}
                    className="object-contain max-h-[65vh] max-w-[80vw]"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg"
                    }}
                  />
                </div>

                {/* Photobooth strip dots */}
                <div className="flex justify-center gap-2 mt-4">
                  <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                  <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                  <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                </div>

                {/* Image counter */}
                <div className="absolute bottom-4 left-0 right-0 text-center text-gray-700 font-medium">
                  Photo {currentIndex + 1} of {images.length}
                </div>
              </div>
            </motion.div>

            {/* Navigation buttons */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full text-pink-600 hover:bg-pink-500 hover:text-white transition-colors shadow-lg"
              onClick={handlePrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="h-6 w-6" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full text-pink-600 hover:bg-pink-500 hover:text-white transition-colors shadow-lg"
              onClick={handleNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="h-6 w-6" />
            </motion.button>

            {/* Close button */}
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute top-4 right-4 bg-white p-3 rounded-full text-pink-600 hover:bg-pink-500 hover:text-white transition-colors shadow-lg"
              onClick={() => setSelectedImage(null)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="h-6 w-6" />
            </motion.button>

            {/* Photobooth camera flash effect */}
            <motion.div
              initial={{ opacity: 1, scale: 1.5 }}
              animate={{ opacity: 0, scale: 2 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-white pointer-events-none"
            ></motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Helper function to render feature lists
function FeatureList({ title, content }: { title: string; content: string }) {
  if (!content || content.trim() === "") {
    return null
  }

  const items = content.split("\n").filter((item) => item.trim() !== "")

  if (items.length === 0) {
    return null
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <h2 className="text-lg sm:text-xl font-semibold text-white">{title}:</h2>
      <ul className="list-disc pl-6 space-y-1 sm:space-y-2 text-gray-400 text-sm sm:text-base">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default function PhotoboothsVentesPageContent({ product }: VideoPageContentProps) {
  const [contactMessage, setContactMessage] = useState("")
  const [isMobile, setIsMobile] = useState(false)

  // Check if we're on mobile/tablet
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }

    // Initial check
    checkMobile()

    // Add event listener for window resize
    window.addEventListener("resize", checkMobile)

    // Cleanup
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleContact = () => {
    setContactMessage(`Vous avez sélectionné: ${product.title}. Contactez-nous pour plus d'infos!`)
    setTimeout(() => setContactMessage(""), 3000)
  }

  return (
    <div className="dark min-h-screen bg-black py-12 sm:py-16 md:py-20">
      {/* Back Button - Fixed at top left on mobile/tablet */}
      <div className="lg:hidden absolute pt-[3vh] left-4 z-10">
        <Link href="/vente-bornes">
          <Button
            variant="outline"
            size="sm"
            className="text-white bg-black/50 backdrop-blur-sm border border-gray-400 hover:bg-gradient-to-r hover:from-rose-400 hover:to-pink-600"
          >
            ← Retour
          </Button>
        </Link>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 mt-[10vh] sm:mt-[8vh] md:mt-[10vh]">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start mb-8 sm:mb-12 lg:mb-16">
          {/* Product Image (Sticky only on desktop) */}
          <div className={`w-full lg:w-1/2 ${!isMobile ? "sticky top-20" : ""} max-w-full lg:max-w-lg mx-auto`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full bg-gray-800 rounded-lg shadow-lg overflow-hidden"
            >
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.title}
                width={600}
                height={400}
                className="w-full h-auto rounded-lg transition-transform transform hover:scale-105 cursor-pointer"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.svg"
                }}
              />
            </motion.div>
          </div>

          {/* Product Details */}
          <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6 text-white">
            <div className="flex items-center justify-between">
              {/* Back Button - Only visible on desktop */}
              <div className="hidden lg:block">
                <Link href="/vente-bornes">
                  <Button
                    variant="outline"
                    className="text-white bg-transparent border border-gray-400 hover:bg-gradient-to-r hover:from-rose-400 hover:to-pink-600"
                  >
                    ← Retour
                  </Button>
                </Link>
              </div>

              {/* Product Price */}
              {product.content.price && (
                <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">
                  {product.content.price}
                </p>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{product.title}</h1>

            {/* Product Description */}
            {product.content.overview && (
              <div className="text-base sm:text-lg text-gray-300">
                <p>{product.content.overview}</p>
              </div>
            )}

            {/* Features Sections - Only render if content exists */}
            <FeatureList title="Caractéristiques" content={product.content.dimensions} />
            <FeatureList title="Logiciel & Fonctionnalités" content={product.content.softwareFeatures} />
            <FeatureList title="Autres Caractéristiques" content={product.content.additionalFeatures} />

            {/* Contact Button */}
            <Link href="/Contact">
              <Button
                onClick={handleContact}
                className="bg-gradient-to-r from-rose-400 to-pink-600 text-white text-base sm:text-lg py-2 sm:py-3 rounded-lg shadow-lg hover:scale-105 transition-all w-full mt-4"
              >
                Contacter Nous
              </Button>
            </Link>

            {/* Contact Message */}
            {contactMessage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4 sm:mt-6 p-3 sm:p-4 text-center text-base sm:text-lg text-green-400 bg-gray-900 rounded-lg"
              >
                {contactMessage}
              </motion.div>
            )}
          </div>
        </div>

        {/* Gallery Section - Only render if images exist */}
        {product.galleryImages && product.galleryImages.length > 0 && (
          <div className="mt-10 sm:mt-16">
            <Gallery images={product.galleryImages} />
          </div>
        )}
      </div>
    </div>
  )
}
