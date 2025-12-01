"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Camera,
  Sparkles,
  Star,
  Heart,
  Award,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Smile,
  PartyPopper,
} from "lucide-react"

const imagePaths = [
  "/images/stand-photobooth-maroc-miroir-magique-13.webp",
  "/images/stand-photobooth-classique-maroc-02.webp",
  "/images/stand-photobooth-maroc-miroir-magique-10.webp",
  "/images/stand-photobooth-mosaic-maroc-11.webp",
  "/images/stand-photobooth-classique-maroc-09.webp",
  "/images/stand-photobooth-maroc-pylobooth-03.webp",
  "/images/stand-photobooth-mosaic-maroc-04.webp",
  "/images/stand-photobooth-classique-maroc-06.webp",
]

export default function AboutSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    setIsLoaded(true)

    // Auto-rotate carousel
    const interval = setInterval(() => {
      handleNext()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -500 : 500,
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.3,
      },
    }),
  }

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imagePaths.length)
  }

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prevIndex) => (prevIndex - 1 + imagePaths.length) % imagePaths.length)
  }

  // Floating elements animation
  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      repeatType: "reverse" as const,
      ease: "easeInOut",
    },
  }

  return (
    <div className="min-h-screen bg-[#050508] text-white p-4 md:p-8 overflow-hidden w-[90%] mx-auto relative">
      {/* Background animated elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-40 h-40 rounded-full bg-pink-500/5 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse" as const,
          }}
        />
        <motion.div
          className="absolute bottom-40 right-10 w-60 h-60 rounded-full bg-rose-500/5 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse" as const,
          }}
        />
      </div>

      <motion.div
        className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? "show" : "hidden"}
      >
        <motion.div className="space-y-6" variants={itemVariants}>
          <div className="relative">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                scale: { duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" as const },
              }}
              className="absolute -left-4 -top-4 text-pink-500"
            >
              <Sparkles className="w-8 h-8" />
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-400 via-pink-500 to-rose-300 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              À PROPOS
            </motion.h1>
          </div>

          <div className="space-y-4 text-gray-400">
            <motion.div
              className="flex items-start gap-3"
              variants={itemVariants}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div className="mt-1 text-pink-500" animate={floatingAnimation}>
                <Camera className="w-5 h-5" />
              </motion.div>
              <p className="leading-relaxed">
                Explorez l&apos;univers unique de SelfieBox, votre référence en totems interactifs et bornes au Maroc
                depuis 2017. Découvrez ci-dessous nos bornes interactives, telles que les totems tactiles, les bornes
                d&apos;information, les kiosques interactifs, et les bornes de paiement, offrant une expérience
                inégalée.
              </p>
            </motion.div>

            <motion.div
              className="flex items-start gap-3"
              variants={itemVariants}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div className="mt-1 text-pink-500" animate={floatingAnimation}>
                <MapPin className="w-5 h-5" />
              </motion.div>
              <p className="leading-relaxed">
                Que ce soit à Marrakech, Casablanca, Rabat, Tanger, ou au-delà, choisissez SelfieBox pour louer ou
                acheter des totems interactifs et bornes de qualité exceptionnelle.
              </p>
            </motion.div>

            <motion.div
              className="flex items-start gap-3"
              variants={itemVariants}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div className="mt-1 text-pink-500" animate={floatingAnimation}>
                <Award className="w-5 h-5" />
              </motion.div>
              <p className="leading-relaxed">
                Notre équipe de professionnels passionnés s&apos;engage à créer des solutions interactives innovantes
                pour vos espaces commerciaux, salons professionnels, musées, ou événements d&apos;entreprise.
              </p>
            </motion.div>

            <motion.div
              className="flex items-start gap-3"
              variants={itemVariants}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div className="mt-1 text-pink-500" animate={floatingAnimation}>
                <Heart className="w-5 h-5" />
              </motion.div>
              <p className="leading-relaxed">
                Nous mettons notre expertise technique et notre créativité à votre service pour transformer
                l&apos;expérience utilisateur et optimiser l&apos;engagement de votre public grâce à nos solutions
                interactives personnalisées.
              </p>
            </motion.div>
          </div>

          {/* Stats section */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <motion.div
              className="text-center p-3 rounded-xl bg-gradient-to-br from-rose-500/10 to-pink-500/10 border border-pink-500/20"
              whileHover={{ y: -5, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="flex justify-center mb-2"
                animate={{
                  rotate: [0, 10, 0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              >
                <Calendar className="w-6 h-6 text-pink-400" />
              </motion.div>
              <p className="text-2xl font-bold text-white">6+</p>
              <p className="text-xs text-gray-400">Années d&apos;expérience</p>
            </motion.div>

            <motion.div
              className="text-center p-3 rounded-xl bg-gradient-to-br from-rose-500/10 to-pink-500/10 border border-pink-500/20"
              whileHover={{ y: -5, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="flex justify-center mb-2"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              >
                <PartyPopper className="w-6 h-6 text-pink-400" />
              </motion.div>
              <p className="text-2xl font-bold text-white">500+</p>
              <p className="text-xs text-gray-400">Événements réalisés</p>
            </motion.div>

            <motion.div
              className="text-center p-3 rounded-xl bg-gradient-to-br from-rose-500/10 to-pink-500/10 border border-pink-500/20"
              whileHover={{ y: -5, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="flex justify-center mb-2"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              >
                <Smile className="w-6 h-6 text-pink-400" />
              </motion.div>
              <p className="text-2xl font-bold text-white">10k+</p>
              <p className="text-xs text-gray-400">Clients satisfaits</p>
            </motion.div>

            <motion.div
              className="text-center p-3 rounded-xl bg-gradient-to-br from-rose-500/10 to-pink-500/10 border border-pink-500/20"
              whileHover={{ y: -5, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="flex justify-center mb-2"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 10,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              >
                <Star className="w-6 h-6 text-pink-400" />
              </motion.div>
              <p className="text-2xl font-bold text-white">4.9</p>
              <p className="text-xs text-gray-400">Note moyenne</p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative aspect-square"
          variants={itemVariants}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="relative h-full rounded-3xl overflow-hidden bg-gradient-to-br from-[#0a0a15]/90 to-[#15152e]/90 backdrop-blur-xl border border-white/5 p-6">
            {/* Decorative elements */}
            <motion.div
              className="absolute -top-10 -right-10 w-20 h-20 text-pink-500/20"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 30,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              <Star className="w-full h-full" />
            </motion.div>

            <motion.div
              className="absolute -bottom-10 -left-10 w-20 h-20 text-rose-500/20"
              animate={{
                rotate: [360, 0],
              }}
              transition={{
                duration: 30,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              <Star className="w-full h-full" />
            </motion.div>

            <div className="absolute top-4 left-0 right-0 flex justify-center">
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="px-8 py-2 bg-white text-black rounded-full text-lg font-bold shadow-lg z-[1000] whitespace-nowrap"
              >
                SELFIE<span className="text-pink-500">BOX</span>
              </motion.div>
            </div>

            <div className="relative max-w-7xl mx-auto">
              <div className="relative aspect-square bg-[#050508] p-6 rounded-3xl overflow-hidden">
                <div className="flex justify-center items-center h-full">
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                      key={currentIndex}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0 w-full h-full"
                    >
                      <div className="w-full h-full flex justify-center items-center bg-gradient-to-br from-rose-500/10 to-pink-500/10">
                        <img
                          src={imagePaths[currentIndex] || "/placeholder.svg"}
                          alt={`Image ${currentIndex + 1}`}
                          className="object-cover w-full h-full rounded-3xl"
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Carousel navigation buttons with animations */}
                <motion.button
                  onClick={handlePrev}
                  className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/90 w-10 h-10 flex items-center justify-center rounded-full text-black hover:bg-white transition-colors text-xl"
                  whileHover={{ scale: 1.1, x: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={handleNext}
                  className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/90 w-10 h-10 flex items-center justify-center rounded-full text-black hover:bg-white transition-colors text-xl"
                  whileHover={{ scale: 1.1, x: 2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>

                {/* Carousel indicators */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {imagePaths.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => {
                        setDirection(index > currentIndex ? 1 : -1)
                        setCurrentIndex(index)
                      }}
                      className={`w-2 h-2 rounded-full ${currentIndex === index ? "bg-pink-500" : "bg-white/30"}`}
                      whileHover={{ scale: 1.5 }}
                      whileTap={{ scale: 0.9 }}
                      animate={currentIndex === index ? { scale: [1, 1.2, 1] } : {}}
                      transition={
                        currentIndex === index
                          ? {
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                              repeatType: "reverse" as const,
                            }
                          : {}
                      }
                    />
                  ))}
                </div>

                {/* Floating decorative elements */}
                <motion.div
                  className="absolute top-6 right-6 text-pink-500/70"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    rotate: { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                    scale: { duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" as const },
                  }}
                >
                  <Sparkles className="w-6 h-6" />
                </motion.div>

                <motion.div
                  className="absolute bottom-6 left-6 text-rose-500/70"
                  animate={{
                    rotate: [360, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    rotate: { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                    scale: { duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" as const },
                  }}
                >
                  <Sparkles className="w-6 h-6" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
