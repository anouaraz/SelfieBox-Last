"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Ventes() {
  // Function to scroll to the ProductShowcase section
  const scrollToProducts = () => {
    // Find the element with id "product-showcase"
    const productShowcaseElement = document.getElementById("product-showcase")

    // If the element exists, scroll to it with smooth behavior
    if (productShowcaseElement) {
      productShowcaseElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  return (
    <div className="dark relative min-h-screen overflow-hidden bg-black">
      {/* Animated background shapes */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="absolute right-10 top-20 h-72 w-72 rounded-full bg-pink-500 blur-3xl"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 2, delay: 0.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="absolute -left-20 top-40 h-72 w-72 rounded-full bg-rose-500 blur-3xl"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 2, delay: 1, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="absolute right-40 bottom-20 h-72 w-72 rounded-full bg-pink-400 blur-3xl"
      />

      <div className="relative mx-auto mt-[10vh] grid h-full grid-cols-1 items-center gap-12 px-4 py-16 lg:grid-cols-2 w-[80%]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="space-y-4 text-4xl font-bold tracking-tighter text-white md:text-5xl">
            <span className="block">VOUS CHERCHEZ</span>
            <span className="block">À ACHETER</span>
            <span className="bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">
              LE PHOTOBOOTH
            </span>
            <span className="flex items-center gap-4">
              IDÉAL
              <span className="text-rose-400">?</span>
            </span>
          </h1>
          <p className="max-w-xl text-lg text-gray-300">
            {"Vous venez de le "}
            <span className="text-pink-500">trouver</span>
            {
              " ! Explorez notre gamme exclusive de photobooths à vendre. Spécialistes au Maroc, nous offrons innovation, style et qualité pour des moments mémorables."
            }
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              className="rounded-full bg-gradient-to-r from-rose-400 to-pink-500 px-8 py-6 text-lg font-semibold text-white hover:from-pink-600 hover:to-rose-600"
              size="lg"
              onClick={scrollToProducts}
            >
              Voir nos modèles
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-square">
            <Image
              src="/images/vente-photobooth-miroir-magique.jpg"
              alt="Photobooth app interface mockup showing multiple screens"
              className="object-cover w-full h-full rounded-lg"
              width={300}
              height={400}
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
