"use client"
import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Camera, Paintbrush, ImageDown, Share2, Printer, Download } from "lucide-react"

export default function ProcessSteps2() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const steps = [
    {
      number: "01",
      title: "Fais ta meilleure pose",
      description: "Devant le Miroir Magique",
      icon: Camera,
    },
    {
      number: "02",
      title: "Capture ton meilleur moment",
      description: "Avec le Miroir",
      icon: Paintbrush,
    },
    {
      number: "03",
      title: "Appliques des filtres",
      description: "Instagram, Ajoute des emojis",
      icon: ImageDown,
    },
    {
      number: "04",
      title: "Choisis ton cadre photo",
      description: "Personnalise ton souvenir",
      icon: Share2,
    },
    {
      number: "05",
      title: "Imprime autant de copies",
      description: "Que tu veux",
      icon: Printer,
    },
    {
      number: "06",
      title: "Télécharges ta photo",
      description: "Par email, SMS, ou QR Code",
      icon: Download,
    },
  ]

  return (
    <section ref={ref} className="py-16 sm:py-20 md:py-24 bg-black relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-500 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-500 to-transparent"></div>

      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
            COMMENT ÇA <span className="text-pink-500">MARCHE</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Signe, dessine et écris sur tes photos pour les personnaliser, ensuite imprime tes images en haute qualité
            et partage ton œuvre d'art sur les réseaux sociaux.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="group">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-rose-600 rounded-lg opacity-25 blur-sm group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative bg-black border border-pink-500/30 rounded-lg p-4 sm:p-6 h-full">
                  <div className="flex items-start mb-3 sm:mb-4">
                    <div className="text-3xl sm:text-4xl font-bold text-pink-500 mr-3 sm:mr-4 opacity-50">
                      {step.number}
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center">
                      <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500" />
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2">{step.title}</h3>
                  <p className="text-sm sm:text-base text-gray-400">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
