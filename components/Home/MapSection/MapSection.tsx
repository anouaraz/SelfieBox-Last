"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import GoogleMap from "../MapSection/GoogleMap"

export default function MapSection() {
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
    <main ref={ref} className="w-[90%] mx-auto py-8 text-white relative z-50">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center mb-8"
      >
        Bienvenue sur{" "}
        <span className="bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">SELFIEBOX</span> á
        Rabat
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <GoogleMap />
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-12 bg-transparent text-white py-8 px-4 text-center"
      >
        <p className="text-lg mb-4">
          Nous proposons la location de bornes photo partout au Maroc, couvrant{" "}
          <span className="space-x-1">
            <a href="#" className="text-pink-500 hover:underline">
              Casablanca
            </a>
            ,{" "}
            <a href="#" className="text-pink-500 hover:underline">
              Rabat
            </a>
            ,{" "}
            <a href="#" className="text-pink-500 hover:underline">
              Fès
            </a>
            ,{" "}
            <a href="#" className="text-pink-500 hover:underline">
              Tanger
            </a>
            ,{" "}
            <a href="#" className="text-pink-500 hover:underline">
              Agadir
            </a>
            ,{" "}
            <a href="#" className="text-pink-500 hover:underline">
              Meknès
            </a>
            ,{" "}
            <a href="#" className="text-pink-500 hover:underline">
              Oujda
            </a>
            ,{" "}
            <a href="#" className="text-pink-500 hover:underline">
              Tétouan
            </a>
            ,{" "}
            <a href="#" className="text-pink-500 hover:underline">
              Marrakech
            </a>{" "}
            et{" "}
            <a href="#" className="text-pink-500 hover:underline">
              bien d&apos;autres villes
            </a>
          </span>
          , offrant un service professionnel et fiable où que vous soyez
        </p>
        <a href="#" className="inline-block mt-4 text-lg">
          Découvrez toutes <span className="text-pink-500">les villes</span> que nous couvrons !
        </a>
      </motion.section>
    </main>
  )
}
