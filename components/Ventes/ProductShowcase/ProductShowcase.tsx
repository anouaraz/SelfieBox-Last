"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Clock, ArrowRight, Loader2 } from "lucide-react"
import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { useInView } from "framer-motion"
import axios from "axios"

interface Vente {
  id: number
  name: string
  description: string
  image_url: string
  product_price: string
  slug: string
  meta_description: string
  created_at: string
  updated_at?: string
}

export default function ProductShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.05,
    margin: "0px 0px -50px 0px",
  })
  const [isMobile, setIsMobile] = useState(false)
  const [ventes, setVentes] = useState<Vente[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => {
        setIsMobile(window.innerWidth < 768)
      }

      handleResize()
      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Fetch ventes data from database
  useEffect(() => {
    const fetchVentes = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api4/")

        if (response.data.status === 1) {
          setVentes(response.data.data || [])
        } else {
          setError("Erreur lors du chargement des produits")
        }
      } catch (error) {
        console.error("Error fetching ventes:", error)
        setError("Impossible de charger les produits")
      } finally {
        setIsLoading(false)
      }
    }

    fetchVentes()
  }, [])

  const gridClassName =
    ventes.length === 1
      ? "flex justify-center"
      : ventes.length <= 3
        ? "grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-center"
        : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"

  // Truncate description for display
  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + "..."
  }

  return (
    <section
      id="product-showcase"
      ref={ref}
      className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 py-20"
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          className="absolute -left-4 top-10 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, delay: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-pink-500/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, delay: 4, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-pink-400/10 blur-3xl"
        />
      </div>

      <div className="relative mx-auto w-11/12 max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
            Découvrez nos{" "}
            <span className="bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">
              Photobooths Uniques
            </span>
          </h2>
          <p className="mx-auto max-w-4xl text-lg text-gray-300">
            Explorez{" "}
            <span className="text-pink-500">
              nos {isLoading ? "..." : ventes.length} modèle{ventes.length !== 1 ? "s" : ""} de photobooths
            </span>{" "}
            exceptionnels disponibles à la vente au Maroc. Idéals pour les agences événementielles, photographes, salles
            des fêtes, restaurants et hôtels cherchant à offrir une expérience unique à leurs clients.
          </p>
        </motion.div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="w-12 h-12 animate-spin text-rose-400 mx-auto mb-4" />
              <p className="text-gray-300 text-lg">Chargement de nos photobooths...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-red-400 text-2xl">⚠️</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Erreur de chargement</h3>
            <p className="text-gray-400 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && ventes.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-gray-400 text-2xl">📷</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Aucun photobooth disponible</h3>
            <p className="text-gray-400">Nos photobooths seront bientôt disponibles.</p>
          </div>
        )}

        {/* Products Grid */}
        {!isLoading && !error && ventes.length > 0 && (
          <div className={gridClassName}>
            {ventes.map((vente, index) => (
              <Link href={`/vente-bornes/${vente.slug}`} key={vente.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(index * 0.1, 0.5),
                  }}
                  className="group relative aspect-square overflow-hidden cursor-pointer rounded-tl-[80px] rounded-br-[80px]"
                  style={{ maxWidth: "400px", width: "100%" }}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={vente.image_url || "/placeholder.svg"}
                      alt={vente.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110 rounded-tl-[80px] rounded-br-[80px] group-hover:rounded-tl-lg group-hover:rounded-br-lg"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={index < 4} // Only prioritize first 4 images
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg"
                      }}
                    />
                  </div>

                  {/* Default overlay that fades out on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-0 transition-opacity duration-300" />

                  {/* Default title that fades out on hover */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 group-hover:opacity-0 transition-opacity duration-300">
                    <h3 className="text-xl font-semibold text-white">{vente.name}</h3>
                    {vente.product_price && <p className="text-rose-400 font-medium mt-1">{vente.product_price}</p>}
                  </div>

                  {/* Hover content that fades in */}
                  <div className="absolute inset-0 bg-black/80 flex flex-col justify-center items-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-xl font-semibold bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent mb-2 text-center">
                      {vente.name}
                    </h3>

                    {vente.product_price && (
                      <div className="mb-3 text-rose-400 font-semibold text-lg">{vente.product_price}</div>
                    )}

                    <div className="mb-4 flex items-center justify-center text-sm text-gray-300">
                      <Clock className="mr-2 h-4 w-4" />
                      <span>Livré en 3 jours</span>
                    </div>

                    <p className="text-gray-300 text-sm mb-4 text-center">
                      {vente.meta_description
                        ? truncateText(vente.meta_description, 80)
                        : "Découvrez ce modèle unique et comment il peut transformer vos événements."}
                    </p>

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white text-sm font-medium transition-transform duration-300 hover:scale-105">
                      EN SAVOIR PLUS <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Border effect that appears on hover */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-pink-500 rounded-xl transition-all duration-300 z-[998]" />
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
