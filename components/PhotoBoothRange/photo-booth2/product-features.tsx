"use client"
import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Camera, Users, Clock, Gift, Sparkles, Palette, Music, Wifi, Share, Zap } from "lucide-react"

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

interface ProductFeatures2Props {
  product: PhotoBooth
}

export default function ProductFeatures2({ product }: ProductFeatures2Props) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const featureIcons = [Camera, Users, Clock, Gift, Sparkles, Palette, Music, Wifi, Share, Zap]

  return (
    <section ref={ref} className="py-16 sm:py-20 md:py-24 bg-black relative">
      {/* Pink glow effect */}
      <div className="absolute top-1/3 right-1/4 w-[40vw] h-[40vw] sm:w-[30vw] sm:h-[30vw] rounded-full bg-pink-500/20 blur-[100px]" />

      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
            CARACTÉRISTIQUES <span className="text-pink-500">EXCEPTIONNELLES</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Découvrez ce qui rend notre {product.name} si spécial et pourquoi il fera sensation à votre événement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {product.features.map((feature, index) => {
            const Icon = featureIcons[index % featureIcons.length]

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-black border border-pink-500/30 rounded-lg p-4 sm:p-6 hover:border-pink-500 transition-colors duration-300"
              >
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center mr-3 sm:mr-4">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{feature}</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-400">
                  Profitez d'une expérience photo exceptionnelle avec cette fonctionnalité unique qui rendra votre
                  événement inoubliable.
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="mt-12 sm:mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-white">
            CE QUI EST <span className="text-pink-500">INCLUS</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {product.includes.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="bg-black border border-pink-500/30 px-3 sm:px-5 py-2 sm:py-3 rounded-full text-white text-sm sm:text-base hover:border-pink-500 transition-colors duration-300"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
