"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import DevisOverlay from "@/components/Devis/devis-overlay"
import { ArrowRight, Monitor, TouchpadIcon as TouchScreen, Cpu, Zap, ChevronRight } from 'lucide-react'

const Hero = () => {
  const [showDevisOverlay, setShowDevisOverlay] = useState(false)
  const [hoverButton, setHoverButton] = useState<number | null>(null)

  useEffect(() => {
    if (showDevisOverlay) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
  }, [showDevisOverlay])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowDevisOverlay(false)
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <div className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Animated background overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-black z-10"
      />

      {/* Animated particles */}
      <div className="absolute inset-0 z-20 opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-pink-400"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.5 + 0.3,
            }}
            animate={{
              x: [Math.random() * 100 + "%", Math.random() * 100 + "%", Math.random() * 100 + "%"],
              y: [Math.random() * 100 + "%", Math.random() * 100 + "%", Math.random() * 100 + "%"],
            }}
            transition={{
              duration: 15 + Math.random() * 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <Image
        src="/images/background-new-2.webp"
        alt="Totem Interactif Background"
        fill
        priority
        className="object-cover"
        quality={85}
      />

      <div className="relative z-[100] text-center text-white w-[92%] sm:pt-[10vh] lg:pt-[15vh] max-w-6xl mx-auto flex flex-col items-center justify-center gap-6 md:gap-10 py-16">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-wide leading-tight"
        >
          <span className="block mb-1 sm:mb-2">DÉCOUVREZ NOS</span>
          <span className="block mb-1 sm:mb-2">SOLUTIONS INNOVANTES</span>
          <span className="block mb-1 sm:mb-2">AVEC NOS BORNES</span>
          <motion.span
            className="bg-gradient-to-r from-pink-400 via-rose-500 to-pink-300 bg-clip-text text-transparent inline-block"
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            TACTILES INTERACTIVES !
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
          className="grid grid-cols-1 gap-4 xs:gap-2 text-sm xs:text-base text-gray-300 uppercase font-normal w-full mx-auto place-items-center sm:grid-cols-5 md:gap-2 md:w-[90%]"
        >
          {[
            { icon: <Monitor className="w-4 h-4 mr-2" />, text: "TOTEMS TACTILES" },
            { icon: <TouchScreen className="w-4 h-4 mr-2" />, text: "BORNES INTERACTIVES" },
            { icon: <Zap className="w-4 h-4 mr-2" />, text: "ÉCRANS MULTITOUCH" },
            { icon: <Cpu className="w-4 h-4 mr-2" />, text: "SOLUTIONS WINDOWS I5" },
            { icon: <ArrowRight className="w-4 h-4 mr-2" />, text: "PLUS" },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="flex items-center justify-center hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer text-center whitespace-nowrap px-1"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center">
                {item.icon}
                <span>{item.text}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 1.2, ease: "easeOut" }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-4 sm:mt-6"
        >
          {/* First Button - Discover */}
          <motion.div
            onMouseEnter={() => setHoverButton(1)}
            onMouseLeave={() => setHoverButton(null)}
            whileHover="hover"
            className="group relative w-full sm:w-auto"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-600 rounded-xl blur-md group-hover:blur-xl opacity-50 group-hover:opacity-70 transition-all duration-300"
              variants={{
                hover: { scale: 1.05 },
              }}
            />
            <Link
              href="/nos-bornes"
              className="relative flex items-center justify-between bg-gradient-to-r from-pink-500 to-rose-600 rounded-xl px-5 sm:px-6 py-3 sm:py-4 overflow-hidden shadow-lg w-full sm:w-auto sm:min-w-[220px] md:min-w-[300px]"
            >
              <div className="absolute inset-0 w-full h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-600" />
                <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-5" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-transparent"
                  initial={{ x: "-100%" }}
                  variants={{
                    hover: { x: "100%" },
                  }}
                  transition={{ duration: 0.8 }}
                />
              </div>

              <span className="relative font-semibold tracking-wide z-10 mr-3 sm:mr-4 text-sm xs:text-base whitespace-nowrap">
                DÉCOUVREZ NOS TOTEMS
              </span>

              <div className="relative flex-shrink-0 flex items-center justify-center w-6 h-6 xs:w-7 xs:h-7 rounded-full bg-white/20 z-10 group-hover:bg-white/30 transition-all duration-300">
                <motion.div
                  variants={{
                    hover: { x: 3 },
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <ChevronRight className="w-3 h-3 xs:w-4 xs:h-4 text-white" />
                </motion.div>
              </div>
            </Link>
          </motion.div>

          {/* Second Button - Request Quote */}
          <motion.div
            onMouseEnter={() => setHoverButton(2)}
            onMouseLeave={() => setHoverButton(null)}
            whileHover="hover"
            className="group relative w-full sm:w-auto"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-rose-500/30 to-pink-400/30 rounded-xl blur-md group-hover:blur-xl opacity-30 group-hover:opacity-50 transition-all duration-300"
              variants={{
                hover: { scale: 1.05 },
              }}
            />
            <button
              onClick={() => setShowDevisOverlay(true)}
              className="relative flex items-center justify-between bg-black/20 backdrop-blur-sm border border-pink-500/30 rounded-xl px-5 sm:px-6 py-3 sm:py-4 overflow-hidden shadow-lg hover:border-pink-500/50 transition-all duration-300 w-full sm:w-auto sm:min-w-[220px] md:min-w-[300px]"
            >
              <div className="absolute inset-0 w-full h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20" />
                <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-5" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-transparent"
                  initial={{ x: "-100%" }}
                  variants={{
                    hover: { x: "100%" },
                  }}
                  transition={{ duration: 0.8 }}
                />
              </div>

              <span className="relative font-semibold tracking-wide z-10 mr-3 sm:mr-4 text-sm xs:text-base whitespace-nowrap">
                DEMANDEZ UN DEVIS
              </span>

              <div className="relative flex-shrink-0 flex items-center justify-center w-6 h-6 xs:w-7 xs:h-7 rounded-full bg-pink-500/20 z-10 group-hover:bg-pink-500/30 transition-all duration-300">
                <motion.div
                  variants={{
                    hover: { x: 3 },
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <ChevronRight className="w-3 h-3 xs:w-4 xs:h-4 text-white" />
                </motion.div>
              </div>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {showDevisOverlay && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[2000]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowDevisOverlay(false)
          }}
        >
          <div
            className="bg-white rounded-lg overflow-auto max-h-[95vh] sm:max-h-[90vh] w-full max-w-4xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 sm:top-4 sm:right-4 text-gray-700 hover:text-gray-900 text-xl z-10"
              onClick={() => setShowDevisOverlay(false)}
              aria-label="Fermer"
            >
              ×
            </button>
            <DevisOverlay onClose={() => setShowDevisOverlay(false)} />
          </div>
        </div>
      )}
    </div>
  )
}

export default Hero
