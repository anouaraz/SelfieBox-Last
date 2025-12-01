"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import HeroSection2 from "../photo-booth2/hero-section"
import ProductFeatures2 from "../photo-booth2/product-features"
import ProcessSteps2 from "../photo-booth2/process-steps"
import GalleryShowcase2 from "../photo-booth2/gallery-showcase"
import BookingForm2 from "../photo-booth2/booking-form"

interface PhotoBooth {
  name: string
  description: string
  packagePrice: string
  includes: string[]
  features: string[]
  imageUrl: string
  videoUrl?: string
  galleryImages: string[]
}

interface ProductPageContent3Props {
  product: PhotoBooth
}

export default function ProductPageContent3({ product }: ProductPageContent3Props) {
  const [scrollY, setScrollY] = useState(0)

  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add("dark")
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-black pt-[10vh]">
      {/* Floating navigation */}
      <motion.div
        className={cn(
          "fixed top-4 left-4 z-50 transition-all duration-300",
          scrollY > 100 ? "opacity-100" : "opacity-0",
        )}
        initial={{ x: -100 }}
        animate={{ x: scrollY > 100 ? 0 : -100 }}
        transition={{ duration: 0.3 }}
      >
        {/* Navigation can be added here if needed */}
      </motion.div>

      {/* Hero Section */}
      <HeroSection2 product={product} />

      {/* Product Features */}
      <ProductFeatures2 product={product} />

      {/* Process Steps - NOT MODIFIED as requested */}
      <ProcessSteps2 />

      {/* Gallery */}
      <GalleryShowcase2 images={product.galleryImages} productName={product.name} />

      {/* Booking Form */}
      <BookingForm2 productName={product.name} />
    </div>
  )
}
