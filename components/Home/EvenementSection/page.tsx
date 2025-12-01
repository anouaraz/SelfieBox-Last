"use client"

import { events } from "@/constant/constant"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useRef, useState, useEffect } from "react"

const EvenementSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
    margin: "0px 0px -100px 0px",
  })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < 768)

      const handleResize = () => {
        setIsMobile(window.innerWidth < 768)
      }

      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <section ref={ref} className="pb-12 pt-4 bg-black text-white w-[90%] mx-auto">
      <div className="mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Idéal pour chaque </span>
            <span className="bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">événement!</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Nos solutions de photobooth s'adaptent parfaitement à tous vos événements professionnels et personnels
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12 relative z-[999]">
          {events.map((event, index) => (
            <Link key={event.id} href={event.url} className="block">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                  duration: 0.6,
                  delay: isMobile ? index * 0.05 : index * 0.1,
                }}
                className="relative aspect-square overflow-hidden group cursor-pointer rounded-tl-[80px] rounded-br-[80px]"
              >
                <Image
                  src={event.img || "/placeholder.svg?height=400&width=400"}
                  alt={event.label}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110 rounded-tl-[80px] rounded-br-[80px] group-hover:rounded-tl-lg group-hover:rounded-br-lg"
                  quality={75}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-0 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 z-10 group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="text-xl font-semibold text-white">{event.label}</h3>
                </div>
                <div className="absolute inset-0 bg-black/80 flex flex-col justify-center items-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-xl font-semibold bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent mb-2 text-center">
                    {event.label}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 text-center">
                    Découvrez comment nos solutions peuvent transformer votre {event.label.toLowerCase()}.
                  </p>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white text-sm font-medium transition-transform duration-300 hover:scale-105">
                    En savoir plus <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-pink-500 rounded-xl transition-all duration-300 z-[998]" />
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EvenementSection
