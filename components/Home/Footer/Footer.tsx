"use client"

import { Facebook, Instagram, Youtube, PhoneIcon as WhatsApp } from "lucide-react"
import Link from "next/link"
import { products } from "@/constant/constant"
import { motion } from "framer-motion"

export default function Footer() {
  const firstHalf = products.slice(0, 9)
  const secondHalf = products.slice(9, 18)

  return (
    <footer className="bg-gradient-to-b from-black to-black text-white pt-16 pb-8 relative overflow-hidden">
      {/* Background elements matching gallery page */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L2Z2Zz4=')] opacity-50" />

      {/* Gradient orbs - matching gallery page */}
      <div className="absolute top-0 right-0 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] rounded-full bg-pink-500/15 blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] rounded-full bg-pink-500/10 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] rounded-full bg-pink-500/5 blur-[120px]" />

      {/* Top border elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10 z-10"></div>
      <div className="absolute top-0 left-0 right-0 mx-auto w-[30%] h-[2px] bg-pink-400 z-10"></div>

      <div className="w-[90%] mx-auto px-4 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-center">
          {/* Column 1 - Logo and Contact (This column is untouched and will dictate height) */}
          <div className="space-y-6 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <motion.h1
                className="text-sm lg:text-base xl:text-xl text-white font-bold relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                SELFIEBOX
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 via-rose-400 to-pink-600"></span>
              </motion.h1>
              <p className="text-xs text-pink-400 mt-1">L'IMMERSION DIGITALE</p>
            </div>
            <div className="space-y-4 text-gray-400">
              <p>Des questions ? Contactez-nous</p>
              <p>Lundi – Vendredi 9h à 22h</p>
              <p>Samedi 10h à 21h</p>
              <p>Dimanche 11h à 19h</p>

              <div className="space-y-2 text-lg py-8 border-y border-gray-600 text-white">
                <p className="font-semibold text-pink-400 mb-4">Appelez-Nous :</p>
                <a href="tel:07518139993" className="block hover:text-pink-400 transition-colors">
                  07518 139993
                </a>
                <a href="tel:08004101613" className="block hover:text-pink-400 transition-colors">
                  0800 410 1613
                </a>
              </div>

              <Link href="/Contact">
                <motion.p
                  className="px-6 py-4 rounded-full mt-12 text-center w-full relative overflow-hidden group"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-rose-700 via-pink-600 to-rose-600"></span>
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-rose-700 via-pink-600 to-rose-600"
                    style={{
                      backgroundSize: "200% 100%",
                      backgroundPosition: "0% 0%",
                    }}
                    animate={{
                      backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="absolute inset-0 bg-gradient-to-r from-rose-700 to-rose-600 opacity-70"></span>
                  </span>
                  <span className="relative z-10 text-white font-semibold">Contactez Nous</span>
                </motion.p>
              </Link>
            </div>
          </div>

          {/* Column 2 & 3 - Redesigned Products List (Reduced height) */}
          <div className="lg:col-span-2 flex flex-col p-3 bg-white/5 rounded-lg border border-white/10 shadow-lg">
            {" "}
            {/* Reduced p-4 to p-3 */}
            <h3 className="text-lg text-white uppercase font-bold mb-2 text-left relative inline-block">
              {" "}
              {/* Reduced mb-4 to mb-2 */}
              Nos Produits & Services
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-pink-400"></span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-left flex-grow">
              {" "}
              {/* Reduced gap-4 to gap-2 */}
              {products.map((product) => (
                <Link key={product.id} href={product.url} className="group block">
                  <motion.div
                    className="py-2 px-0 rounded-lg border border-transparent hover:border-pink-400 transition-all duration-300 flex items-center justify-start"
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    {" "}
                    {/* Reduced p-3 to py-1 px-3 */}
                    <span className="text-white group-hover:text-pink-400 cursor-pointer transition-colors text-base whitespace-nowrap">
                      {product.label}
                    </span>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4 - Creative CTA (Reduced height) */}
          <div className="lg:col-span-2 flex flex-col items-center text-center py-8 px-4 bg-white/5 rounded-lg border border-white/10 shadow-lg">
            {" "}
            {/* Removed justify-between */}
            <div className="flex flex-col items-center justify-center">
              {" "}
              {/* Removed flex-grow */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {" "}
                {/* Reduced mb-3 to mb-2 */}
                Prêt à Élever Votre Événement ?
              </h3>
              <p className="text-gray-300 mb-3 max-w-md">
                {" "}
                {/* Reduced mb-6 to mb-4 */}
                Découvrez comment nos bornes photo peuvent transformer votre célébration en une expérience inoubliable.
              </p>
            </div>
            <Link href="/Contact">
              <motion.button
                className="px-8 py-3 rounded-full text-lg font-semibold relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {" "}
                {/* Reduced py-4 to py-3 */}
                <span className="absolute inset-0 bg-gradient-to-r from-rose-700 via-pink-600 to-rose-600"></span>
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-rose-700 via-pink-600 to-rose-600"
                  style={{
                    backgroundSize: "200% 100%",
                    backgroundPosition: "0% 0%",
                  }}
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="absolute inset-0 bg-gradient-to-r from-rose-700 to-rose-600 opacity-70"></span>
                </span>
                <span className="relative z-10 flex items-center justify-center text-white">
                  Demandez Votre Devis
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-0 ml-0 transition-all duration-300 group-hover:w-6 group-hover:ml-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    initial={{ x: -5, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </motion.svg>
                </span>
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center">
            <div className="text-sm text-gray-400">
              © 2023 SELFIEBOX MAROC. TOUS DROITS RÉSERVÉS.
              <br />
              SELFIEBOX MAROC
              <br />
              SIÈGE SOCIAL : APPT 6, 221 RÉSIDENCE OUM KALTHOUM, RABAT 10000
            </div>
            <div className="text-sm text-gray-400 flex flex-wrap items-center justify-center md:justify-between gap-2">
              <a href="/conditions-generales" className="hover:text-pink-400 transition-colors">
                CONDITIONS GÉNÉRALES
              </a>
              <span>|</span>
              <a href="/conditions-utilisations" className="hover:text-pink-400 transition-colors">
                CONDITIONS D'UTILISATION DU SITE WEB
              </a>
              <span>|</span>
              <a href="/confidentialite" className="hover:text-pink-400 transition-colors">
                CONFIDENTIALITÉ
              </a>
            </div>
          </div>
          <div className="flex justify-center md:justify-end gap-4 mt-4">
            <Link href="#" target="_blank" rel="noopener noreferrer">
              <Facebook className="w-6 h-6 hover:text-pink-400 cursor-pointer transition-colors" />
            </Link>
            <Link href="https://www.instagram.com/selfieboxmorocco/" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-6 h-6 hover:text-pink-400 cursor-pointer transition-colors" />
            </Link>
            <Link href="https://www.youtube.com/@SelfieBoxMorocco" target="_blank" rel="noopener noreferrer">
              <Youtube className="w-6 h-6 hover:text-pink-400 cursor-pointer transition-colors" />
            </Link>
            <Link href="#" target="_blank" rel="noopener noreferrer">
              <WhatsApp className="w-6 h-6 hover:text-pink-400 cursor-pointer transition-colors" />
            </Link>
          </div>
        </div>

        {/* Location Links */}
        <div className="mt-8 text-sm text-gray-400 space-y-4">
          <div className="flex flex-wrap gap-2 items-center justify-center py-8">
            <Link href="/Nos-Bornes">
              <p className="hover:text-pink-400 transition-colors">Location de borne photo Rabat</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-pink-400 transition-colors">Location de borne photo au Maroc</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-pink-400 transition-colors">Borne photo SELFIEBOX pour événements au Maroc</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-pink-400 transition-colors">Location de borne au Maroc</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-pink-400 transition-colors">Location de cabine photo au Maroc</p>
            </Link>
            <Link href="/Nos-Bornes">
              <p className="hover:text-pink-400 transition-colors">Location de selfie box au Maroc</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-pink-400 transition-colors">Location de miroir magique au Maroc</p>
            </Link>
            <Link href="/Nos-Bornes">
              <p className="hover:text-pink-400 transition-colors">
                Location de cabine photo pour anniversaire au Maroc
              </p>
            </Link>
          </div>
          <div className="flex items-center justify-center flex-wrap gap-4">
            <p>
              Nous proposons la location de bornes photo à travers tout le Maroc, offrant un service professionnel et
              fiable, où que vous soyez.
            </p>
            <Link href="/Nos-Bornes">
              <p className="text-pink-400 hover:underline">Explorer tous nos locations!</p>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
