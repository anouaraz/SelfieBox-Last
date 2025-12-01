"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HiBars3BottomRight } from "react-icons/hi2"
import { CgClose } from "react-icons/cg"
import { navLinks } from "@/constant/constant"
import DevisOverlay from "@/components/Devis/devis-overlay"
import { motion, AnimatePresence } from "framer-motion"

const ResponsiveNav = () => {
  const [showNav, setShowNav] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [navBg, setNavBg] = useState(false)
  const [showDevisOverlay, setShowDevisOverlay] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => setNavBg(window.scrollY >= 90)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (showDevisOverlay || showNav) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
  }, [showDevisOverlay, showNav])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowDevisOverlay(false)
        setShowNav(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  if (!mounted) {
    return null
  }

  // Enhanced Logo Component
  const SelfieBoxLogo = ({ size = "normal" }: { size?: "normal" | "large" }) => {
    const isLarge = size === "large"
    
    return (
      <div className="flex items-center space-x-3 group">
        {/* Logo Icon */}
        <div className="relative">
          <motion.div
            className={`${isLarge ? "w-12 h-12" : "w-8 h-8"} bg-gradient-to-br from-rose-700 via-pink-600 to-rose-600 rounded-xl flex items-center justify-center relative overflow-hidden transform rotate-12 shadow-lg`}
            whileHover={{ scale: 1.1, rotate: 15 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            {/* Animated shine effect */}
            <motion.div
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                ease: "linear",
              }}
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.8) 100%)",
                backgroundSize: "200% 200%",
              }}
            />
            
            {/* Camera lens */}
            <div className="relative z-10 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className={`${isLarge ? "w-7 h-7" : "w-5 h-5"} bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center shadow-inner`}
              >
                <div className={`${isLarge ? "w-4 h-4" : "w-3 h-3"} bg-gradient-to-br from-gray-700 to-black rounded-full flex items-center justify-center`}>
                  <div className={`${isLarge ? "w-2 h-2" : "w-1.5 h-1.5"} bg-gradient-to-br from-pink-400 to-rose-500 rounded-full opacity-80`} />
                </div>
              </motion.div>
            </div>
            
            {/* Corner details */}
            <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-white/30 rounded-full" />
            <div className="absolute bottom-1 left-1 w-1 h-1 bg-white/20 rounded-full" />
          </motion.div>
          
          {/* Floating particles */}
          <motion.div
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0.5,
            }}
            className="absolute -top-1 -right-1 w-2 h-2 bg-pink-400/60 rounded-full"
          />
          <motion.div
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: 1,
            }}
            className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-rose-400/40 rounded-full"
          />
        </div>
        
        {/* Logo Text */}
        <div className="flex flex-col">
          <h1 className={`${isLarge ? "text-2xl" : "text-sm lg:text-base xl:text-xl"} text-white font-bold tracking-wide relative group-hover:text-pink-100 transition-colors`}>
            SELFIEBOX
            <motion.span
              className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-pink-400 to-rose-500 w-0"
              animate={{ width: "100%" }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            />
          </h1>
          {isLarge && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-pink-400 text-xs font-medium tracking-widest uppercase"
            >
              Capture the moment
            </motion.p>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Main Navigation */}
      <div
        className={`${
          navBg ? "bg-black shadow-lg" : "bg-transparent"
        } transition-all duration-300 h-[12vh] z-[1000] fixed w-full`}
      >
        <div className="flex items-center h-full justify-between w-[90%] mx-auto">
          {/* LOGO */}
          <SelfieBoxLogo />

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center lg:space-x-2.5 xl:space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.url || (link.url !== "/" && pathname.startsWith(link.url))
              return (
                <Link href={link.url} key={link.id}>
                  <p
                    className={`relative uppercase text-white text-sm xl:text-base font-medium w-fit block after:block after:content-[''] after:absolute after:h-[3px] after:bg-gradient-to-r after:from-pink-400 after:to-rose-500 after:w-full ${
                      isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                    } after:transition after:duration-300 after:origin-left`}
                  >
                    {link.label}
                  </p>
                </Link>
              )
            })}
          </div>

          {/* Buttons */}
          <div className="flex items-center">
            <motion.button
              onClick={() => setShowDevisOverlay(true)}
              className="hidden lg:flex items-center justify-center space-x-1 px-6 py-3 rounded-full transition-all duration-300 group relative overflow-hidden"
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
              <span className="relative z-10 text-white font-medium">Devis instantané</span>
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 relative z-10 text-white ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                initial={{ x: 0 }}
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatDelay: 1,
                }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </motion.svg>
            </motion.button>
            <button
              onClick={() => setShowNav(true)}
              className="lg:hidden ml-4 w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-600/20 to-rose-600/20 hover:from-pink-600/30 hover:to-rose-600/30 transition-all duration-300"
              aria-label="Open menu"
            >
              <HiBars3BottomRight className="w-6 h-6 text-pink-400" />
            </button>
          </div>
        </div>

        {/* Devis Overlay */}
        <AnimatePresence>
          {showDevisOverlay && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-[2000]"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: "spring", damping: 20 }}
                className="bg-black border border-pink-500/20 rounded-2xl overflow-auto max-h-[90vh] w-[95%] sm:w-[90%] max-w-4xl p-4 sm:p-6 relative"
              >
                <button
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-pink-400 flex items-center justify-center transition-all hover:bg-pink-500"
                  onClick={() => setShowDevisOverlay(false)}
                  aria-label="Close"
                >
                  <CgClose className="w-5 h-5 text-white" />
                </button>
                <DevisOverlay onClose={() => setShowDevisOverlay(false)} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {showNav && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setShowNav(false)}
              className="fixed inset-0 z-[1002] backdrop-blur-md bg-black/80 w-screen h-screen"
            ></motion.div>

            {/* Mobile NavLinks */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed flex flex-col h-screen w-[85%] sm:w-[60%] max-w-md bg-gradient-to-b from-black to-gray-900 z-[1050]"
            >
              <div className="h-full flex flex-col">
                {/* Mobile Nav Header */}
                <div className="py-6 px-6 flex justify-between items-center">
                  <SelfieBoxLogo size="large" />
                  <button
                    onClick={() => setShowNav(false)}
                    className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-all duration-300 border border-pink-500/20"
                    aria-label="Close menu"
                  >
                    <CgClose className="w-5 h-5 text-pink-400" />
                  </button>
                </div>

                {/* Mobile Nav Content - Main Area */}
                <div className="flex-1 flex flex-col justify-between overflow-y-auto">
                  {/* Navigation Links */}
                  <div className="px-4 py-6">
                    <div className="space-y-1">
                      {navLinks.map((link, index) => {
                        const isActive = pathname === link.url || (link.url !== "/" && pathname.startsWith(link.url))
                        return (
                          <motion.div
                            key={link.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <Link href={link.url} onClick={() => setShowNav(false)}>
                              <div
                                className={`group flex items-center py-3.5 px-4 rounded-xl transition-all duration-300 ${
                                  isActive
                                    ? "bg-gradient-to-r from-pink-600 to-rose-600 shadow-lg shadow-pink-500/20"
                                    : "hover:bg-gray-800/50"
                                }`}
                              >
                                <span
                                  className={`text-base font-medium uppercase ${isActive ? "text-white" : "text-gray-300 group-hover:text-white"}`}
                                >
                                  {link.label}
                                </span>
                                <div className="ml-auto">
                                  <motion.div
                                    animate={{ x: isActive ? 0 : [0, 5, 0] }}
                                    transition={{
                                      duration: 1,
                                      repeat: isActive ? 0 : Number.POSITIVE_INFINITY,
                                      repeatDelay: 2,
                                    }}
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className={`h-4 w-4 ${isActive ? "text-white" : "text-pink-400"}`}
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                      />
                                    </svg>
                                  </motion.div>
                                </div>
                              </div>
                            </Link>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="px-4 py-6 space-y-4">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <motion.button
                        onClick={() => {
                          setShowDevisOverlay(true)
                          setShowNav(false)
                        }}
                        className="w-full py-3.5 rounded-xl relative overflow-hidden group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-600"></span>
                        <motion.span
                          className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-600"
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
                          <span className="font-medium">Devis instantané</span>
                          <motion.svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 ml-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            initial={{ x: 0 }}
                            animate={{ x: [0, 5, 0] }}
                            transition={{
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                              repeatDelay: 1,
                            }}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </motion.svg>
                        </span>
                      </motion.button>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <button className="w-full border border-pink-500/30 bg-gray-800/50 hover:bg-gray-700/50 text-white py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 group">
                        <span className="font-medium">Contact Us</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-pink-400 group-hover:text-pink-300 transition-colors"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </button>
                    </motion.div>
                  </div>

                  {/* Social Links */}
                  <div className="px-4 py-6 border-t border-pink-500/10">
                    <div className="flex justify-center space-x-5 mb-4">
                      <a
                        href="#"
                        className="w-10 h-10 rounded-full bg-gray-800/70 flex items-center justify-center hover:bg-gray-700/70 transition-all border border-pink-500/20"
                        aria-label="Facebook"
                      >
                        <svg
                          className="w-4 h-4 text-pink-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="w-10 h-10 rounded-full bg-gray-800/70 flex items-center justify-center hover:bg-gray-700/70 transition-all border border-pink-500/20"
                        aria-label="Instagram"
                      >
                        <svg
                          className="w-4 h-4 text-pink-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="w-10 h-10 rounded-full bg-gray-800/70 flex items-center justify-center hover:bg-gray-700/70 transition-all border border-pink-500/20"
                        aria-label="Twitter"
                      >
                        <svg
                          className="w-4 h-4 text-pink-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                        </svg>
                      </a>
                    </div>
                    <p className="text-center text-gray-400 text-xs">© 2023 SELFIEBOX. All rights reserved.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default ResponsiveNav