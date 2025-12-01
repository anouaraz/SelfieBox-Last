"use client"

import { photoBooths } from "@/constant/photoBooths"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { FaArrowRight, FaInfoCircle, FaTag } from "react-icons/fa"
import { Monitor, Cpu } from "lucide-react"
import { useRef, useState, useEffect } from "react"

const TotemsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.05, // Lower threshold for mobile devices
    margin: "0px 0px -200px 0px", // Trigger even earlier
  })
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    // Check if we're on the client side
    if (typeof window !== "undefined") {
      // Set initial state
      setIsMobile(window.innerWidth < 768)

      // Handle resize
      const handleResize = () => {
        setIsMobile(window.innerWidth < 768)
      }

      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  useEffect(() => {
    // Force items to be visible on mobile after a delay, as a fallback
    if (isMobile && isInView) {
      const timer = setTimeout(() => {
        const items = document.querySelectorAll(".grid > div")
        items.forEach((item, i) => {
          setTimeout(() => {
            ;(item as HTMLElement).style.opacity = "1"
            ;(item as HTMLElement).style.transform = "translateY(0)"
          }, i * 100)
        })
      }, 300)

      return () => clearTimeout(timer)
    }
  }, [isMobile, isInView])

  return (
    <section ref={ref} className="pb-0 pt-4 bg-black text-white w-[90%] mx-auto">
      <div className="mx-auto px-4">
        <motion.div
          className="relative mb-4 z-[999]"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent text-center">
            <span className="text-white">Nos </span> Totems Interactifs
          </h2>
          <p className="text-center text-gray-300 mt-4 max-w-2xl mx-auto">
            Découvrez notre gamme de totems tactiles innovants pour transformer l'expérience de vos visiteurs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
          {photoBooths
            .slice(0, showAll ? photoBooths.length : 8) // Show only first 8 items (2 rows on xl screens) when not expanded
            .map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.1, 0.8), // Cap the delay to prevent too long delays on mobile
                }}
                className="relative aspect-square overflow-hidden group cursor-pointer rounded-xl shadow-lg z-[999]"
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <Image
                  src={item.imageUrl || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  quality={75}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-70 group-hover:opacity-0 transition-opacity duration-300" />

                {/* Default display (when not hovered) */}
                <div className="absolute bottom-4 left-4 right-4 z-10 transition-opacity duration-300 group-hover:opacity-0">
                  <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                  <p className="text-sm text-gray-200 mt-1">{item.type}</p>
                </div>

                {/* Hover display with details */}
                <AnimatePresence>
                  {hoveredItem === item.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/85 flex flex-col justify-between p-6 z-[999]"
                    >
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <FaInfoCircle className="text-pink-400 w-4 h-4 flex-shrink-0" />
                          <p className="text-sm text-gray-200 line-clamp-2">{item.description}</p>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <FaTag className="text-pink-400 w-4 h-4 flex-shrink-0" />
                          <p className="text-sm font-semibold text-white">{item.packagePrice}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Cpu className="text-pink-400 w-4 h-4 flex-shrink-0" />
                          <p className="text-sm text-gray-200">{item.type}</p>
                        </div>
                      </div>

                      <Link
                        href={`/nos-bornes/${item.id}`}
                        className="mt-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white py-2 px-4 rounded-md flex items-center justify-center gap-2 hover:from-pink-600 hover:to-rose-700 transition-all duration-300 transform hover:scale-105"
                      >
                        <Monitor className="w-4 h-4" />
                        <span>Voir détails</span>
                        <FaArrowRight className="w-3 h-3 ml-1" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Animated border effect on hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-pink-500 rounded-xl transition-all duration-300" />
              </motion.div>
            ))}
        </div>

        {/* Show More/Less Button */}
        {photoBooths.length > 8 && (
          <motion.div
            className="flex justify-center mt-12 relative z-[999]"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-gradient-to-r from-pink-500 to-rose-600 text-white py-3 px-8 rounded-md flex items-center justify-center gap-2 hover:from-pink-600 hover:to-rose-700 transition-all duration-300 transform hover:scale-105 font-medium"
            >
              {showAll ? (
                <>
                  <span>Voir moins</span>
                  <FaArrowRight className="w-3 h-3 ml-1 transform -rotate-90" />
                </>
              ) : (
                <>
                  <span>Voir plus</span>
                  <FaArrowRight className="w-3 h-3 ml-1 transform rotate-90" />
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default TotemsSection
