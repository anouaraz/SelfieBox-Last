"use client"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  X,
  Play,
  Camera,
  ImageIcon,
  Share2,
  Download,
  Smile,
  Users,
  PartyPopper,
  Gift,
  Film,
  Sparkles,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import YouTube from "react-youtube"
import type { YouTubePlayer, YouTubeEvent } from "react-youtube"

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

interface HeroSectionProps {
  product: PhotoBooth
}

// Add this function before the HeroSection component
function getYouTubeVideoId(url = ""): string {
  // Default video ID in case URL is not provided
  if (!url) return "dQw4w9WgXcQ"

  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)

  return match && match[2].length === 11 ? match[2] : "dQw4w9WgXcQ" // Default video ID
}

export default function HeroSection2({ product }: HeroSectionProps) {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const videoUrl = product.videoUrl || "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [isPlayerReady, setIsPlayerReady] = useState(false)
  const playerRef = useRef<YouTubePlayer | null>(null)

  // Close popup when ESC key is pressed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (isPopupOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isPopupOpen])

  // Reset video state when popup is closed
  useEffect(() => {
    if (!isPopupOpen) {
      setIsVideoPlaying(false)
      setIsPlayerReady(false)
      if (playerRef.current) {
        playerRef.current.stopVideo()
      }
    }
  }, [isPopupOpen])

  // Array of photobooth-related icons
  const photoboothIcons = [Camera, ImageIcon, Share2, Download, Smile, Users, PartyPopper, Gift, Film, Sparkles, Star]

  // Function to handle play button click
  const handlePlayClick = () => {
    if (playerRef.current) {
      playerRef.current.playVideo()
      setIsVideoPlaying(true)
    }
  }

  // Scroll to booking section
  const scrollToBooking = () => {
    const bookingSection = document.getElementById("booking-section")
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      {/* Pink glow effects */}
      <div className="absolute top-1/4 right-1/3 w-[40vw] h-[40vw] sm:w-[30vw] sm:h-[30vw] rounded-full bg-pink-500/20 blur-[100px]" />
      <div className="absolute bottom-1/3 left-1/4 w-[35vw] h-[35vw] sm:w-[25vw] sm:h-[25vw] rounded-full bg-rose-600/20 blur-[100px]" />

      {/* Navigation */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-20 z-10">
        <Link href="/nos-bornes">
          <Button variant="ghost" className="group text-white hover:text-pink-400 hover:bg-white/5">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-medium">Nos Bornes</span>
          </Button>
        </Link>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-20">
          {/* Main heading with pink neon effect */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-center mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white">{product.name.split(" ").slice(0, -1).join(" ")}</span>
            <span className="relative ml-2 sm:ml-4">
              <span className="text-pink-500 inline-block relative">
                {product.name.split(" ").slice(-1)[0] || "MAGIQUE"}
                <span className="absolute inset-0 text-pink-500 blur-[8px] opacity-70"></span>
              </span>
            </span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl text-center mb-6 sm:mb-8 md:mb-10 px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {product.description}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-10 sm:mb-12 md:mb-16 w-full max-w-xs sm:max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Button
              size="lg"
              onClick={scrollToBooking}
              className="bg-pink-600 hover:bg-pink-700 text-white px-6 sm:px-8 rounded-full group relative overflow-hidden w-full"
            >
              <span className="absolute inset-0 w-full h-full bg-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></span>
              <span className="relative flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Réserver maintenant
              </span>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className={cn(
                "border-white/20 text-white hover:bg-white/5 rounded-full w-full",
                isFavorite && "border-pink-500 text-pink-500",
              )}
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart className={cn("w-5 h-5 mr-2", isFavorite ? "fill-pink-500 text-pink-500" : "")} />
              <span className="hidden xs:inline">{isFavorite ? "Ajouté aux favoris" : "Ajouter aux favoris"}</span>
              <span className="xs:hidden">Favoris</span>
            </Button>
          </motion.div>
        </div>

        {/* Main product image/animation */}
        <motion.div
          className="relative max-w-6xl mx-auto mb-12 sm:mb-16 md:mb-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left decorative element - hidden on mobile, visible on tablet and up */}
            <div className="hidden md:flex flex-col justify-center items-center">
              <motion.div
                className="w-24 lg:w-32 h-24 lg:h-32 rounded-full border-2 border-pink-500 relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-pink-500 rounded-full"></div>
              </motion.div>

              <div className="h-32 lg:h-40 w-px bg-gradient-to-b from-pink-500 to-transparent my-4 lg:my-6"></div>

              <div className="text-center">
                <p className="text-pink-500 font-bold text-base lg:text-lg mb-1">CAPTURE</p>
                <p className="text-gray-400 text-xs lg:text-sm">Vos meilleurs moments</p>
              </div>
            </div>

            {/* Main image */}
            <div className="md:col-span-1 mx-auto w-full max-w-xs sm:max-w-sm md:max-w-none">
              <div className="relative">
                {/* Animated glow effect */}
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-r from-pink-500 to-rose-600 rounded-xl opacity-50 blur-lg"
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [0.95, 1.05, 0.95],
                  }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                ></motion.div>

                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-2 border-pink-500 group">
                  {/* Base image always visible */}
                  <Image
                    src={product.imageUrl || "/placeholder.svg?height=900&width=600"}
                    alt={product.name}
                    width={600}
                    height={900}
                    className="w-full h-full object-cover"
                    priority
                  />

                  {/* Always visible overlay with play button */}
                  <div
                    className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center cursor-pointer"
                    onClick={() => setIsPopupOpen(true)}
                  >
                    <motion.div
                      className="relative"
                      initial={{ scale: 0.9 }}
                      animate={{
                        scale: [0.9, 1.1, 0.9],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "mirror",
                      }}
                    >
                      <motion.div
                        className="absolute -inset-3 sm:-inset-4 bg-pink-500/30 rounded-full blur-md"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0.8, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                          repeatType: "mirror",
                        }}
                      />
                      <div className="relative bg-black/50 p-3 sm:p-4 rounded-full border border-pink-500">
                        <Play className="h-8 w-8 sm:h-10 sm:w-10 text-pink-500 fill-pink-500" />
                      </div>
                    </motion.div>
                    <motion.p
                      className="text-white font-medium mt-3 sm:mt-4 text-sm sm:text-base"
                      animate={{
                        y: [0, -5, 0],
                        opacity: [0.8, 1, 0.8],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "mirror",
                        delay: 0.5,
                      }}
                    >
                      Voir la vidéo
                    </motion.p>
                  </div>

                  {/* Decorative corner elements */}
                  <div className="absolute top-0 left-0 w-8 h-8 sm:w-10 sm:h-10 border-t-2 border-l-2 border-pink-500"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 sm:w-10 sm:h-10 border-t-2 border-r-2 border-pink-500"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 sm:w-10 sm:h-10 border-b-2 border-l-2 border-pink-500"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 sm:w-10 sm:h-10 border-b-2 border-r-2 border-pink-500"></div>
                </div>
              </div>
            </div>

            {/* Right side - price and features */}
            <div className="hidden md:flex flex-col justify-between mt-[10vh]">
              {/* Price tag */}
              <div className="bg-black border-2 border-pink-500 rounded-xl p-4 lg:p-6 text-center transform rotate-3 shadow-[0_0_30px_rgba(236,72,153,0.3)]">
                <p className="text-3xl lg:text-4xl font-bold text-white mb-1">{product.packagePrice}</p>
                <p className="text-pink-400 text-xs lg:text-sm">par événement</p>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-500 to-transparent my-6"></div>
            </div>
          </div>
        </motion.div>

        {/* Mobile price tag - visible only on mobile and small tablets */}
        <div className="md:hidden flex justify-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="bg-black border-2 border-pink-500 rounded-xl p-4 text-center transform rotate-3 shadow-[0_0_30px_rgba(236,72,153,0.3)] max-w-[200px]"
          >
            <p className="text-3xl font-bold text-white mb-1">{product.packagePrice}</p>
            <p className="text-pink-400 text-xs">par événement</p>
          </motion.div>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-4xl mx-auto mb-12 sm:mb-16 md:mb-20">
          {["Haute qualité", "Personnalisable", "Partage facile", "Illimité"].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-black border border-pink-500/30 rounded-lg p-3 sm:p-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            >
              <div className="w-2 h-2 bg-pink-500 rounded-full mx-auto mb-2 sm:mb-3"></div>
              <p className="text-white font-medium text-sm sm:text-base">{feature}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-page Video Popup */}
      <AnimatePresence>
        {isPopupOpen && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black backdrop-blur-sm overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
          >
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
              {/* Animated gradient background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-black via-rose-950 to-black opacity-80"
                animate={{
                  background: [
                    "linear-gradient(to bottom right, #000000, #4c0519, #000000)",
                    "linear-gradient(to bottom right, #000000, #701a75, #000000)",
                    "linear-gradient(to bottom right, #000000, #4c0519, #000000)",
                  ],
                }}
                transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
              />

              {/* Animated circles - reduced number for mobile */}
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={`circle-${i}`}
                  className="absolute rounded-full bg-pink-500/10"
                  style={{
                    width: `${Math.random() * 30 + 10}vw`,
                    height: `${Math.random() * 30 + 10}vw`,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [0, 1, 1.5, 0],
                    opacity: [0, 0.2, 0.1, 0],
                    x: [0, Math.random() * 100 - 50],
                    y: [0, Math.random() * 100 - 50],
                  }}
                  transition={{
                    duration: Math.random() * 10 + 15,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 3,
                  }}
                />
              ))}

              {/* Animated icons - reduced for mobile */}
              {Array.from({ length: 8 }).map((_, i) => {
                const IconComponent = photoboothIcons[i % photoboothIcons.length]
                const size = Math.random() * 30 + 20
                const startX = Math.random() * 100
                const startY = Math.random() * 100

                return (
                  <motion.div
                    key={`icon-${i}`}
                    className="absolute text-pink-500/20"
                    style={{
                      width: size,
                      height: size,
                      left: `${startX}%`,
                      top: `${startY}%`,
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 0.3, 0],
                      scale: [0, 1, 0],
                      rotate: [0, 360],
                      x: [0, (Math.random() - 0.5) * 200],
                      y: [0, (Math.random() - 0.5) * 200],
                    }}
                    transition={{
                      duration: Math.random() * 20 + 10,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 2,
                    }}
                  >
                    <IconComponent className="w-full h-full" />
                  </motion.div>
                )
              })}

              {/* Grid pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(236,72,153,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(236,72,153,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            </div>

            {/* Video container */}
            <motion.div
              className="relative w-full h-full flex items-center justify-center z-10 px-2 sm:px-4 md:px-6"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95, transition: { duration: 0.2 } }}
            >
              {/* YouTube video container with responsive sizing */}
              <div className="relative w-full max-w-[90vw] sm:max-w-[85vw] md:max-w-4xl lg:max-w-5xl mx-auto">
                {/* Maintain 16:9 aspect ratio with responsive sizing */}
                <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-xl">
                  {/* Decorative frame */}
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-rose-600 rounded-xl opacity-70 blur-md"
                    animate={{
                      opacity: [0.4, 0.7, 0.4],
                      scale: [0.99, 1.01, 0.99],
                      transition: {
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "mirror",
                      },
                    }}
                  />

                  <div className="absolute inset-0 bg-black rounded-xl overflow-hidden border-2 border-pink-500">
                    <YouTube
                      videoId={getYouTubeVideoId(videoUrl)}
                      opts={{
                        width: "100%",
                        height: "100%",
                        playerVars: {
                          autoplay: 0, // No autoplay
                          modestbranding: 1,
                          rel: 0,
                          loop: 1,
                          controls: 1, // Show all controls
                          showinfo: 1,
                          playlist: getYouTubeVideoId(videoUrl), // Required for looping
                        },
                      }}
                      className="absolute inset-0 w-full h-full"
                      onReady={(event: YouTubeEvent) => {
                        playerRef.current = event.target
                        setIsPlayerReady(true)
                      }}
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      onEnd={(event: YouTubeEvent) => {
                        // This ensures the video loops even if the loop parameter doesn't work
                        event.target.playVideo()
                      }}
                    />

                    {/* Play button overlay - only shown before video starts playing */}
                    {isPlayerReady && !isVideoPlaying && (
                      <div
                        className="absolute inset-0 flex items-center justify-center bg-black/50 z-10 cursor-pointer"
                        onClick={handlePlayClick}
                      >
                        <motion.div
                          className="relative"
                          animate={{
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Number.POSITIVE_INFINITY,
                            repeatType: "mirror",
                          }}
                        >
                          <div className="absolute -inset-3 sm:-inset-4 bg-pink-500/30 rounded-full blur-md"></div>
                          <div className="relative bg-black/50 p-3 sm:p-4 rounded-full border border-pink-500">
                            <Play className="h-8 w-8 sm:h-10 sm:w-10 text-pink-500 fill-pink-500" />
                          </div>
                        </motion.div>
                      </div>
                    )}

                    {/* Decorative corner elements with animations - smaller on mobile */}
                    <motion.div
                      className="absolute top-0 left-0 w-6 h-6 sm:w-10 md:w-16 sm:h-10 md:h-16 border-t-2 border-l-2 border-pink-500"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                    />
                    <motion.div
                      className="absolute top-0 right-0 w-6 h-6 sm:w-10 md:w-16 sm:h-10 md:h-16 border-t-2 border-r-2 border-pink-500"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                    />
                    <motion.div
                      className="absolute bottom-0 left-0 w-6 h-6 sm:w-10 md:w-16 sm:h-10 md:h-16 border-b-2 border-l-2 border-pink-500"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                    />
                    <motion.div
                      className="absolute bottom-0 right-0 w-6 h-6 sm:w-10 md:w-16 sm:h-10 md:h-16 border-b-2 border-r-2 border-pink-500"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1.5 }}
                    />
                  </div>
                </div>
              </div>

              {/* Close button with animation */}
              <motion.button
                className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-black/70 p-2 sm:p-3 rounded-full border-2 border-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.5)] hover:bg-pink-500/30 transition-colors z-20"
                onClick={() => setIsPopupOpen(false)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  transition: {
                    delay: 0.5,
                    type: "spring",
                    stiffness: 300,
                    damping: 15,
                  },
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
