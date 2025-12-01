"use client"

import { useState, useEffect, useRef } from "react"
import type React from "react"
import { motion, AnimatePresence, useAnimation, useMotionValue, useTransform } from "framer-motion"

export default function InitialLoadingWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingPhase, setLoadingPhase] = useState(0)
  const [showContent, setShowContent] = useState(false)
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const progressControls = useAnimation()
  const progress = useMotionValue(0)
  const progressPercent = useTransform(progress, [0, 100], [0, 100])
  const loadingTextRef = useRef<HTMLDivElement>(null)

  // For the hexagon grid
  const gridSize = 10
  const hexagons = Array.from({ length: gridSize * gridSize })

  // Initialize window size after component mounts
  useEffect(() => {
    // Set initial window size
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    })

    // Update window size on resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    // Skip animation if window size is not set yet
    if (windowSize.width === 0 || windowSize.height === 0) return

    // Animate the progress
    const animateProgress = async () => {
      // Phase 1: Initial quick progress to 30%
      await progressControls.start({
        width: "30%",
        transition: { duration: 0.8, ease: "easeOut" },
      })
      progress.set(30)
      setLoadingPhase(1)

      // Phase 2: Slower progress to 60%
      await progressControls.start({
        width: "60%",
        transition: { duration: 1.2, ease: "easeInOut" },
      })
      progress.set(60)
      setLoadingPhase(2)

      // Phase 3: Final progress depends on document ready state
      if (document.readyState === "complete") {
        completeLoading()
      } else {
        // Listen for the window load event
        window.addEventListener("load", completeLoading)

        // Crawl to 85% while waiting
        await progressControls.start({
          width: "85%",
          transition: { duration: 2, ease: "linear" },
        })
        progress.set(85)

        // Fallback timeout
        const fallbackTimer = setTimeout(completeLoading, 2000)

        return () => {
          window.removeEventListener("load", completeLoading)
          clearTimeout(fallbackTimer)
        }
      }
    }

    animateProgress()

    // Typing effect for loading messages
    const messages = [
      "Initialisation de l'expérience immersive...",
      "Chargement des composants interactifs...",
      "Préparation de votre environnement digital...",
      "Finalisation de l'interface utilisateur...",
    ]

    let currentMessageIndex = 0
    let currentCharIndex = 0
    let isDeleting = false
    let typingSpeed = 50

    const typeWriter = () => {
      if (!loadingTextRef.current) return

      const currentMessage = messages[currentMessageIndex]

      if (isDeleting) {
        // Deleting text
        currentCharIndex--
        typingSpeed = 30

        if (currentCharIndex === 0) {
          isDeleting = false
          currentMessageIndex = (currentMessageIndex + 1) % messages.length
          typingSpeed = 500 // Pause before typing next message
        }
      } else {
        // Typing text
        currentCharIndex++
        typingSpeed = 50

        if (currentCharIndex === currentMessage.length) {
          isDeleting = true
          typingSpeed = 2000 // Pause before deleting
        }
      }

      loadingTextRef.current.textContent = currentMessage.substring(0, currentCharIndex)
      setTimeout(typeWriter, typingSpeed)
    }

    setTimeout(typeWriter, 500)
  }, [progressControls, progress, windowSize])

  const completeLoading = async () => {
    // Complete the progress animation
    await progressControls.start({
      width: "100%",
      transition: { duration: 0.6, ease: "easeOut" },
    })
    progress.set(100)
    setLoadingPhase(3)

    // Delay before hiding the loader
    setTimeout(() => {
      setIsLoading(false)
      setTimeout(() => {
        setShowContent(true)
      }, 300)
    }, 800)
  }

  // Generate random positions for particles
  const generateParticles = (count: number) => {
    return Array.from({ length: count }).map(() => ({
      x: Math.random() * (windowSize.width || 1000),
      y: Math.random() * (windowSize.height || 800),
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 5,
      moveX: Math.random() * 200 - 100,
      moveY: Math.random() * -300 - 100,
      rotate: Math.random() * 360,
    }))
  }

  // Generate particles only when window size is available
  const particles = windowSize.width > 0 ? generateParticles(30) : []

  // SelfieBox Logo Component
  const SelfieBoxLogo = () => {
    return (
      <div className="relative">
        <motion.div
          className="w-32 h-32 bg-gradient-to-br from-rose-700 via-pink-600 to-rose-600 rounded-xl flex items-center justify-center relative overflow-hidden transform rotate-12 shadow-2xl"
          initial={{ scale: 0.8, rotate: 0 }}
          animate={{ scale: 1, rotate: 12 }}
          transition={{ duration: 1, ease: "easeOut" }}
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
              className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center shadow-inner"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-black rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full opacity-80" />
              </div>
            </motion.div>
          </div>
          
          {/* Corner details */}
          <div className="absolute top-2 right-2 w-3 h-3 bg-white/30 rounded-full" />
          <div className="absolute bottom-2 left-2 w-2 h-2 bg-white/20 rounded-full" />
        </motion.div>
        
        {/* Floating particles around logo */}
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
          className="absolute -top-2 -right-2 w-4 h-4 bg-pink-400/60 rounded-full"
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
          className="absolute -bottom-2 -left-2 w-3 h-3 bg-rose-400/40 rounded-full"
        />
        <motion.div
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: 1.5,
          }}
          className="absolute top-8 -left-3 w-2 h-2 bg-pink-300/50 rounded-full"
        />
      </div>
    )
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 bg-black flex items-center justify-center z-50 overflow-hidden"
          >
            {/* Hexagon grid background */}
            <div className="absolute inset-0 opacity-20 overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-10 gap-1">
                {hexagons.map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: Math.random() * 0.5 + 0.1,
                      scale: 1,
                      rotate: Math.random() * 360,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.002,
                      ease: "easeOut",
                    }}
                    className="w-full aspect-square relative"
                  >
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-pink-500/30 to-rose-600/10 rotate-45 transform-gpu"
                      style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                  scale: { duration: 8, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse", ease: "easeInOut" },
                }}
                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] opacity-10"
                style={{
                  background: "radial-gradient(circle, rgba(236,72,153,0.2) 0%, rgba(0,0,0,0) 50%)",
                  transformOrigin: "center",
                }}
              />

              <motion.div
                animate={{
                  rotate: -360,
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  rotate: { duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                  scale: { duration: 10, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse", ease: "easeInOut" },
                }}
                className="absolute -bottom-1/2 -right-1/2 w-[200%] h-[200%] opacity-10"
                style={{
                  background: "radial-gradient(circle, rgba(190,18,60,0.2) 0%, rgba(0,0,0,0) 50%)",
                  transformOrigin: "center",
                }}
              />

              {/* Animated particles - Only render when window size is available */}
              {windowSize.width > 0 &&
                particles.map((particle, i) => (
                  <motion.div
                    key={i}
                    initial={{
                      x: particle.x,
                      y: particle.y,
                      scale: particle.scale,
                      opacity: 0,
                    }}
                    animate={{
                      y: [null, particle.y + particle.moveY],
                      x: [null, particle.x + particle.moveX],
                      opacity: [0, 0.6, 0],
                      rotate: particle.rotate,
                    }}
                    transition={{
                      duration: particle.duration,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "loop",
                      ease: "linear",
                      delay: particle.delay,
                    }}
                    style={{
                      clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    }}
                    className="absolute w-2 h-2 bg-gradient-to-br from-pink-500 to-rose-400"
                  />
                ))}
            </div>

            {/* Main content */}
            <div className="relative z-10 text-center px-4 max-w-md">
              {/* Logo animation */}
              <div className="relative mb-12">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative z-10"
                >
                  <div className="relative">
                    {/* Outer rings */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                          opacity: 0.4 - i * 0.1,
                          scale: 1 + i * 0.15,
                          rotate: 360 * (i % 2 === 0 ? 1 : -1),
                        }}
                        transition={{
                          opacity: { delay: 0.3 + i * 0.2, duration: 1 },
                          scale: { delay: 0.3 + i * 0.2, duration: 1 },
                          rotate: {
                            duration: 15 + i * 5,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                          },
                        }}
                        className={`absolute inset-0 rounded-full border-2 ${
                          i % 2 === 0 ? "border-pink-500/30" : "border-rose-400/20"
                        } ${i % 2 === 0 ? "border-dashed" : "border-dotted"}`}
                        style={{
                          transformOrigin: "center",
                          top: `-${i * 10}px`,
                          left: `-${i * 10}px`,
                          right: `-${i * 10}px`,
                          bottom: `-${i * 10}px`,
                        }}
                      />
                    ))}

                    {/* Main logo */}
                    <motion.div
                      animate={{
                        boxShadow: [
                          "0 0 0 0 rgba(236, 72, 153, 0)",
                          "0 0 30px 5px rgba(236, 72, 153, 0.4)",
                          "0 0 0 0 rgba(236, 72, 153, 0)",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                      className="flex items-center justify-center"
                    >
                      <SelfieBoxLogo />
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Text content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mb-10"
              >
                <h1 className="text-4xl font-bold text-white mb-3 tracking-wider">SELFIEBOX</h1>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent max-w-[200px] mx-auto mb-3"
                />
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="text-pink-500 text-lg font-medium tracking-widest"
                >
                  CAPTURE THE MOMENT
                </motion.p>
              </motion.div>

              {/* Loading progress */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="w-full max-w-sm mx-auto mb-6"
              >
                <div className="h-1 bg-gray-800/80 backdrop-blur-sm rounded-full w-full mx-auto overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={progressControls}
                    className="h-full bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 relative"
                  >
                    <motion.div
                      animate={{
                        opacity: [0.2, 1, 0.2],
                        x: ["0%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                      }}
                      className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </motion.div>
                </div>

                <div className="flex justify-between mt-2">
                  <div className="text-gray-400 text-sm font-mono">
                    {loadingPhase === 0 && "Initialisation..."}
                    {loadingPhase === 1 && "Chargement..."}
                    {loadingPhase === 2 && "Finalisation..."}
                    {loadingPhase === 3 && "Terminé"}
                  </div>
                  <motion.div className="text-pink-500 text-sm font-mono">
                    {Math.round(progressPercent.get())}%
                  </motion.div>
                </div>
              </motion.div>

              {/* Loading text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.5 }}
                className="text-gray-400 text-sm font-light h-6 overflow-hidden"
              >
                <div ref={loadingTextRef} className="inline-block"></div>
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                >
                  |
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: "easeInOut",
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}