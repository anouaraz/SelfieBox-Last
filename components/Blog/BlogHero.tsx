"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import { Camera, Search, X } from "lucide-react"

interface BlogHeroProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
}

export default function BlogHero({ searchTerm, setSearchTerm }: BlogHeroProps) {
  return (
    <section className="relative w-full pt-[10vh] h-[60vh] md:h-[70vh] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-[#0a0010] z-10" />

      {/* Background with parallax effect */}
      <div className="absolute inset-0 scale-110">
        <Image src="/placeholder.svg?height=1200&width=2000" alt="Blog Hero" fill priority className="object-cover" />
      </div>

      {/* Floating elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 z-[5] pointer-events-none"
      >
        <motion.div
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 6,
            ease: "easeInOut",
          }}
          className="absolute top-[20%] left-[15%]"
        >
          <div className="w-16 h-16 md:w-24 md:h-24 rounded-tl-[30px] rounded-br-[30px] bg-rose-600/30 backdrop-blur-sm" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            x: [0, -15, 0],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 7,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-[30%] right-[20%]"
        >
          <div className="w-20 h-20 md:w-32 md:h-32 rounded-tl-[40px] rounded-br-[40px] border-2 border-pink-500/40 rotate-12" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 5,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute bottom-[25%] left-[25%]"
        >
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-rose-600/40 to-pink-500/40 backdrop-blur-sm" />
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-6 bg-rose-600/20 backdrop-blur-md px-4 py-2 rounded-full border border-rose-500/30"
        >
          <Camera className="w-4 h-4 text-rose-400" />
          <span className="text-sm text-rose-300">SelfieBox Blog</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 max-w-4xl"
        >
          Nouveautés et{" "}
          <span className="relative inline-block">
            articles récents
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-rose-600 to-pink-500"></span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mb-8"
        >
          Découvrez nos derniers articles sur les photobooths et l'organisation d'événements au Maroc
        </motion.p>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative w-full max-w-xl"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher un article..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-5 py-3 pl-12 pr-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-rose-500/50 transition-all"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  )
}
