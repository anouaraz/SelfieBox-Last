"use client"

import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import { partners } from "@/constant/partners"

const duplicatedPartners = partners
  .map((partner, index) => ({ ...partner, uniqueId: `${partner.id}-${index}` }))
  .concat(partners.map((partner, index) => ({ ...partner, uniqueId: `${partner.id}-${index + partners.length}` })))

export default function PartnersSlider() {
  const [isPaused, setIsPaused] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
    margin: "0px 0px -100px 0px",
  })

  // Animation speed state for responsive behavior
  const [animationDuration, setAnimationDuration] = useState(15)
  const [partnerSize, setPartnerSize] = useState({ width: 160, height: 96 })

  // Handle responsive adjustments
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width < 640) {
        // Mobile
        setAnimationDuration(20) // Slower on mobile
        setPartnerSize({ width: 100, height: 60 })
      } else if (width < 1024) {
        // Tablet
        setAnimationDuration(18)
        setPartnerSize({ width: 130, height: 78 })
      } else {
        // Desktop
        setAnimationDuration(15)
        setPartnerSize({ width: 160, height: 96 })
      }
    }

    handleResize() // Set initial values
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section
      ref={ref}
      className="pt-12 sm:pt-16 md:pt-24 pb-8 sm:pb-12 md:pb-16 bg-transparent text-white w-full sm:w-[95%] md:w-[90%] mx-auto overflow-hidden h-auto flex flex-col items-center justify-center gap-4 sm:gap-6 relative z-50"
    >
      <motion.div
        className="relative mb-4 sm:mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent text-center">
          <span className="text-white">Nos</span> Partenaires
        </h1>
      </motion.div>

      <div className="w-full overflow-hidden flex items-center">
        <motion.div
          className="flex items-center space-x-4 sm:space-x-6 md:space-x-8"
          animate={isInView && !isPaused ? { x: [0, -1000] } : {}}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: animationDuration, ease: "linear" }}
        >
          {duplicatedPartners.map((partner) => (
            <div
              key={partner.uniqueId}
              className="w-24 sm:w-32 md:w-40 h-auto flex-shrink-0 flex items-center justify-center overflow-visible"
              onMouseDown={() => setIsPaused(true)}
              onMouseUp={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
            >
              <Image
                src={partner.img || `/placeholder.svg?height=${partnerSize.height}&width=${partnerSize.width}`}
                alt={`Partner ${partner.id}`}
                width={partnerSize.width}
                height={partnerSize.height}
                className="object-contain h-auto w-full"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
