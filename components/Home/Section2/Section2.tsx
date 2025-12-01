"use client"

import type React from "react"

import { useRef, useState, useEffect, useCallback } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { createPortal } from "react-dom"
import {
  Monitor,
  Paintbrush,
  PackageCheck,
  Wrench,
  ShieldCheck,
  Truck,
  ChevronRight,
  ChevronLeft,
  Info,
  X,
} from "lucide-react"

const steps: {
  number: number
  title: string
  description: string
  icon: React.ElementType
  longDescription: string
}[] = [
  {
    number: 1,
    title: "CHOISISSEZ",
    description: "votre matériel et application",
    icon: Monitor,
    longDescription:
      "Nous vous aidons à sélectionner le matériel interactif idéal pour votre projet. Que vous ayez besoin d'un totem tactile, d'une borne interactive ou d'un écran multitouch, nous vous guidons vers la solution qui correspond parfaitement à vos besoins et à votre budget.",
  },
  {
    number: 2,
    title: "PERSONNALISEZ",
    description: "graphiquement votre matériel",
    icon: Paintbrush,
    longDescription:
      "Notre équipe de designers travaille avec vous pour personnaliser l'apparence de votre matériel. Nous adaptons les couleurs, les graphismes et l'interface utilisateur pour refléter parfaitement votre identité de marque et créer une expérience utilisateur cohérente et engageante.",
  },
  {
    number: 3,
    title: "RÉCEPTIONNEZ",
    description: "le(s) produit(s) sur site",
    icon: PackageCheck,
    longDescription:
      "Nous livrons votre matériel directement sur votre site, en prenant soin de coordonner la livraison selon votre planning. Chaque produit est soigneusement emballé et testé avant expédition pour garantir son arrivée en parfait état de fonctionnement.",
  },
  {
    number: 4,
    title: "PROFITEZ",
    description: "de leur installation et mise en service",
    icon: Wrench,
    longDescription:
      "Nos techniciens spécialisés se chargent de l'installation complète et de la mise en service de votre équipement. Nous veillons à ce que tout fonctionne parfaitement et nous formons votre équipe à l'utilisation du matériel pour une prise en main rapide et efficace.",
  },
  {
    number: 5,
    title: "BÉNÉFICIEZ",
    description: "de la maintenance sur site (option)",
    icon: ShieldCheck,
    longDescription:
      "Optez pour notre service de maintenance pour une tranquillité d'esprit totale. Nous assurons des visites régulières de maintenance préventive et intervenons rapidement en cas de problème pour minimiser toute interruption de service.",
  },
  {
    number: 6,
    title: "PROFITEZ",
    description: "de l'enlèvement et retour",
    icon: Truck,
    longDescription:
      "À la fin de votre événement ou de votre contrat, nous nous occupons de l'enlèvement et du retour du matériel. Notre équipe démonte et récupère l'équipement avec le même soin professionnel que lors de l'installation.",
  },
]

// Add this after the steps array
const overlayTransition = "transition-all duration-300 ease-in-out"

const ProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const [viewportWidth, setViewportWidth] = useState(0)
  const [showDetailCard, setShowDetailCard] = useState(false)
  const [selectedStep, setSelectedStep] = useState<{
    number: number
    title: string
    description: string
    icon: React.ElementType
    longDescription: string
  } | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  // Track current slide direction for animation
  const [slideDirection, setSlideDirection] = useState<"left" | "right" | null>(null)

  useEffect(() => {
    setIsMounted(true)
    return () => setIsMounted(false)
  }, [])

  const handleResize = useCallback(() => {
    setViewportWidth(window.innerWidth)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      setViewportWidth(window.innerWidth)
      window.addEventListener("resize", handleResize)
      return () => {
        window.removeEventListener("resize", handleResize)
      }
    }
  }, [handleResize])

  const handleStepNavigation = (direction: "prev" | "next") => {
    if (activeStep === null) return

    const newIndex = direction === "prev" ? activeStep - 1 : activeStep + 1

    if (newIndex >= 0 && newIndex < steps.length) {
      setActiveStep(newIndex)
      const nextElement = document.querySelector(`[data-step="${newIndex}"]`)
      if (nextElement) {
        const navbarHeight = window.innerHeight * 0.1 // 10vh
        const elementRect = nextElement.getBoundingClientRect()
        const absoluteElementTop = elementRect.top + window.pageYOffset
        const middle = absoluteElementTop - window.innerHeight / 2 + elementRect.height / 2
        const scrollPosition = middle - navbarHeight

        window.scrollTo({
          top: scrollPosition,
          behavior: "smooth",
        })
      }
    }
  }

  const handleDetailsClick = (
    e: React.MouseEvent,
    step: {
      number: number
      title: string
      description: string
      icon: React.ElementType
      longDescription: string
    },
  ) => {
    setSelectedStep(step)
    setShowDetailCard(true)

    // Prevent body scrolling when detail card is open
    document.body.style.overflow = "hidden"
  }

  const closeDetailCard = () => {
    setShowDetailCard(false)
    document.body.style.overflow = "auto"
  }

  // Close detail card when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (showDetailCard && !target.closest(".detail-card-content")) {
        closeDetailCard()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showDetailCard])

  // Close detail card on escape key
  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showDetailCard) {
        closeDetailCard()
      }
    }

    document.addEventListener("keydown", handleEscKey)
    return () => {
      document.removeEventListener("keydown", handleEscKey)
    }
  }, [showDetailCard])

  // Detail overlay portal component
  const DetailOverlay = () => {
    if (!isMounted || !showDetailCard || !selectedStep) return null

    return createPortal(
      <>
        {/* Simple black overlay */}
        <div className="fixed inset-0 w-full h-full bg-black/90 z-[99999]" />

        {/* Main container */}
        <div className="fixed inset-0 w-full h-full flex items-center justify-center z-[99999] p-4">
          <div className="relative flex items-center justify-center w-full max-w-4xl">
            {/* Content box */}
            <motion.div
              className="w-full max-w-[90vw] max-h-[90vh] bg-black border border-pink-500 rounded-lg overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-pink-500/30">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center mr-3">
                    <span className="text-lg font-bold text-white">{selectedStep.number}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{selectedStep.title}</h3>
                    <p className="text-sm text-pink-400">{selectedStep.description}</p>
                  </div>
                </div>
                <button onClick={closeDetailCard} className="text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content with slide animation */}
              <div className="p-6 overflow-hidden max-h-[calc(90vh-130px)]">
                <motion.div
                  className="detail-card-content"
                  initial={{ x: 0 }}
                  animate={{
                    x: slideDirection === "left" ? "-100%" : slideDirection === "right" ? "100%" : 0,
                    opacity: slideDirection ? 0 : 1,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Icon - smaller size */}
                    <div className="flex-shrink-0 flex items-start justify-center md:w-1/5">
                      <div className="w-16 h-16 bg-black/50 rounded-full border border-pink-500/50 flex items-center justify-center">
                        <selectedStep.icon className="w-8 h-8 text-pink-500" />
                      </div>
                    </div>

                    {/* Description - more space */}
                    <div className="md:w-4/5">
                      <p className="text-gray-300 leading-relaxed text-base">{selectedStep.longDescription}</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Footer - just dots */}
              <div className="p-4 border-t border-pink-500/30 flex justify-center">
                <div className="flex space-x-2">
                  {steps.map((step, index) => (
                    <button
                      key={index}
                      className={`w-2 h-2 rounded-full ${
                        step.number === selectedStep.number ? "bg-pink-500" : "bg-gray-700"
                      } hover:bg-pink-400 transition-colors`}
                      onClick={() => {
                        const direction = step.number > selectedStep.number ? "next" : "prev"
                        setSlideDirection(direction === "prev" ? "right" : "left")
                        setTimeout(() => {
                          setSelectedStep(steps[index])
                          setTimeout(() => setSlideDirection(null), 50)
                        }, 300)
                      }}
                      aria-label={`Go to step ${step.number}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </>,
      document.body,
    )
  }

  return (
    <div className="w-[90%] md:w-[80%] mx-auto bg-transparent text-white py-12 md:py-20 relative z-50">
      {/* Header Section */}
      <motion.div
        className="text-center mb-12 md:mb-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Comment ça{" "}
          <span className="bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">fonctionne</span>
        </h2>
        <p className="text-base md:text-lg text-gray-300 max-w-3xl mx-auto">
          Du concept à la réalisation, nous assurons un processus fluide pour apporter des expériences interactives à
          votre espace
        </p>
      </motion.div>

      {/* Steps Timeline */}
      <div className="relative" ref={containerRef}>
        {/* Central Line - Visible on all screen sizes */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 sm:w-1 bg-gradient-to-b from-pink-500/80 to-rose-400/80 transform -translate-x-1/2"></div>

        {/* Steps */}
        <div className="relative">
          {steps.map((step, index) => (
            <StepItem
              key={index}
              step={step}
              index={index}
              viewportWidth={viewportWidth}
              isActive={activeStep === index}
              onActivate={() => setActiveStep(index)}
              onDeactivate={() => setActiveStep(null)}
              onDetailsClick={handleDetailsClick}
              onNavigate={handleStepNavigation}
              totalSteps={steps.length}
            />
          ))}
        </div>
      </div>

      {/* Render the detail overlay using portal */}
      <DetailOverlay />
    </div>
  )
}

interface StepItemProps {
  step: {
    number: number
    title: string
    description: string
    icon: React.ElementType
    longDescription: string
  }
  index: number
  viewportWidth: number
  isActive: boolean
  onActivate: () => void
  onDeactivate: () => void
  onDetailsClick: (
    e: React.MouseEvent,
    step: {
      number: number
      title: string
      description: string
      icon: React.ElementType
      longDescription: string
    },
  ) => void
  onNavigate: (direction: "prev" | "next") => void
  totalSteps: number
}

const StepItem = ({
  step,
  index,
  viewportWidth,
  isActive,
  onActivate,
  onDeactivate,
  onDetailsClick,
  onNavigate,
  totalSteps,
}: StepItemProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const isEven = index % 2 === 0
  const Icon = step.icon
  const isMobile = viewportWidth < 768
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024

  return (
    <div ref={ref} className={`mb-16 md:mb-24 last:mb-0 relative ${isMobile ? "min-h-[120px]" : ""}`} data-step={index}>
      {/* Step Number Circle - Centered on timeline for all devices */}
      <div className="absolute left-1/2 top-0 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2 z-20">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div
            className={`w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center 
                      bg-gradient-to-r from-pink-400 to-rose-500 shadow-[0_0_15px_rgba(236,72,153,0.3)]
                      cursor-pointer transition-transform duration-300 hover:scale-110`}
            onClick={isActive ? onDeactivate : onActivate}
          >
            <span className="text-base sm:text-lg md:text-2xl font-bold text-white">{step.number}</span>
          </div>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="absolute -bottom-1 -right-1 sm:-bottom-1.5 sm:-right-1.5 md:-bottom-2 md:-right-2 
                      w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-black rounded-full border-2 border-pink-500 
                      flex items-center justify-center shadow-[0_0_10px_rgba(236,72,153,0.5)]"
          >
            <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-pink-500" />
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile & Tablet View - Compact alternating layout */}
      {(isMobile || isTablet) && (
        <div className="grid grid-cols-2 gap-2 relative">
          {/* Left Side - Title for even steps, Icon for odd steps */}
          <motion.div
            className={`${isEven ? "pr-4 text-right" : "pl-4 flex justify-center items-center"}`}
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
            transition={{ duration: 0.5 }}
          >
            {isEven ? (
              <div className="pt-12 sm:pt-14">
                <h3 className="text-base sm:text-lg font-bold text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-pink-400">{step.description}</p>
                <button
                  onClick={(e) => onDetailsClick(e, step)}
                  className="mt-1 text-xs text-gray-400 hover:text-pink-400 transition-colors flex items-center justify-end gap-1 ml-auto group"
                >
                  <span>Détails</span>
                  <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                    <Info size={12} className="group-hover:text-pink-400" />
                  </motion.div>
                </button>
              </div>
            ) : (
              <div className="pt-12 sm:pt-14 flex justify-center">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-rose-500/10 rounded-full blur-xl"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "reverse",
                    }}
                  />
                  <div
                    className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-3 sm:p-4 
                                border border-pink-500/20 h-full flex items-center justify-center overflow-hidden"
                  >
                    <Icon className="w-8 h-8 text-pink-500 opacity-90" />
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Side - Icon for even steps, Title for odd steps */}
          <motion.div
            className={`${!isEven ? "pl-4 text-left" : "pr-4 flex justify-center items-center"}`}
            initial={{ opacity: 0, x: 10 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
            transition={{ duration: 0.5 }}
          >
            {!isEven ? (
              <div className="pt-12 sm:pt-14">
                <h3 className="text-base sm:text-lg font-bold text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-pink-400">{step.description}</p>
                <button
                  onClick={(e) => onDetailsClick(e, step)}
                  className="mt-1 text-xs text-gray-400 hover:text-pink-400 transition-colors flex items-center gap-1 group"
                >
                  <span>Détails</span>
                  <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                    <Info size={12} className="group-hover:text-pink-400" />
                  </motion.div>
                </button>
              </div>
            ) : (
              <div className="pt-12 sm:pt-14 flex justify-center">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-rose-500/10 rounded-full blur-xl"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "reverse",
                    }}
                  />
                  <div
                    className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-3 sm:p-4 
                                border border-pink-500/20 h-full flex items-center justify-center overflow-hidden"
                  >
                    <Icon className="w-8 h-8 text-pink-500 opacity-90" />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* Desktop View - Full alternating layout */}
      {!isMobile && !isTablet && (
        <div className="grid grid-cols-2 gap-8 relative">
          {/* Left Content */}
          <motion.div
            className={`${!isEven && "order-2"}`}
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className={`${isEven ? "pr-16 text-right" : "pl-16 text-left"}`}>
              <div className="mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xl text-pink-400">{step.description}</p>
              </div>
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-[0_10px_30px_rgba(0,0,0,0.2)] relative overflow-hidden group">
                {/* Gradient accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 to-rose-500"></div>

                {/* Content */}
                <p className="text-gray-300 leading-relaxed relative z-10">{step.longDescription}</p>

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-rose-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Icon Display */}
          <motion.div
            className={`${!isEven && "order-1"} flex justify-center items-center`}
            initial={{ opacity: 0, x: isEven ? 50 : -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 50 : -50 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <div className="relative w-full max-w-xs aspect-square">
              {/* Background glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-rose-500/10 rounded-full blur-3xl"
                animate={
                  isInView
                    ? {
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                      }
                    : { scale: 1, opacity: 0.2 }
                }
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                }}
              />

              {/* Icon container */}
              <motion.div
                className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 backdrop-blur-sm border border-pink-500/20 h-full flex items-center justify-center overflow-hidden"
                whileHover={{
                  boxShadow: "0 0 30px rgba(236,72,153,0.2)",
                  borderColor: "rgba(236,72,153,0.4)",
                }}
              >
                {/* Animated particles */}
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-pink-500"
                    style={{
                      top: "50%",
                      left: "50%",
                      x: "-50%",
                      y: "-50%",
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={
                      isInView
                        ? {
                            opacity: [0, 0.8, 0],
                            scale: [0, 1, 0.5],
                            x: ["-50%", `calc(-50% + ${(i % 2 === 0 ? 20 : -20) * Math.random()}px)`],
                            y: ["-50%", `calc(-50% + ${-30 * Math.random()}px)`],
                            transition: {
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                              repeatType: "loop",
                              delay: i * 0.2,
                              ease: "easeOut",
                            },
                          }
                        : {}
                    }
                  />
                ))}

                {/* Icon */}
                <motion.div
                  className="relative z-10"
                  initial={{ scale: 0, rotate: -30, opacity: 0 }}
                  animate={isInView ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0, rotate: -30, opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, 5, -5, 0],
                    transition: { duration: 0.5 },
                  }}
                >
                  <Icon className="w-24 h-24 text-pink-500 opacity-90" />
                </motion.div>

                {/* Animated rings */}
                <motion.div
                  className="absolute inset-0 border-2 border-pink-500/20 rounded-full"
                  animate={
                    isInView
                      ? {
                          scale: [0.5, 1.2, 0.5],
                          opacity: [0, 0.5, 0],
                        }
                      : { scale: 0.5, opacity: 0 }
                  }
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                />

                {/* 3D effect elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent"></div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Expanded Detail Panel - Shows when a step is active on mobile/tablet */}
      <AnimatePresence>
        {isActive && (isMobile || isTablet) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 overflow-hidden relative z-[9999]"
          >
            <div
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-5 rounded-xl border border-gray-700 
                          shadow-lg relative mx-4 sm:mx-8"
            >
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 to-rose-500"></div>

              {/* Close button */}
              <button
                onClick={onDeactivate}
                className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Fermer"
              >
                ×
              </button>

              {/* Content */}
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed pr-4">{step.longDescription}</p>

              {/* Navigation buttons */}
              <div className="flex justify-between mt-4">
                {index > 0 && (
                  <button
                    onClick={() => onNavigate("prev")}
                    className="flex items-center text-xs sm:text-sm text-gray-400 hover:text-pink-400 transition-colors"
                  >
                    <ChevronLeft size={14} className="mr-1" />
                    <span>Étape précédente</span>
                  </button>
                )}

                {index < totalSteps - 1 && (
                  <button
                    onClick={() => onNavigate("next")}
                    className="flex items-center text-xs sm:text-sm text-gray-400 hover:text-pink-400 transition-colors ml-auto"
                  >
                    <span>Étape suivante</span>
                    <ChevronRight size={14} className="ml-1" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ProcessSection
