"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Hero from "./Hero/Hero"
import Section1 from "./Section1/Section1"
import Section2 from "./Section2/Section2"
import EvenementSection from "./EvenementSection/page"
import Partners from "./Partners/page"
import LatestPosts from "./LatestPosts/LatestPosts"
import InstagramPosts from "./InstagramPosts/InstagramPosts"
import VideoPlayerSection from "./VideoSection/VideoSection"
import MapSection from "./MapSection/MapSection"
import { ArrowUp } from "lucide-react"
import ContactForm2 from "./Contact/Contact"
import PhotoboothsSection from "./PhotoboothsSection/page"

const Home = () => {
  const [showScroll, setShowScroll] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)

      if (window.scrollY > 300) {
        setShowScroll(true)
      } else {
        setShowScroll(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="relative overflow-hidden bg-black">
      {/* Floating navigation - similar to page3.tsx */}
      <motion.div
        className={cn(
          "fixed top-4 right-5 z-50 transition-all duration-300",
          scrollY > 100 ? "opacity-100" : "opacity-0",
        )}
        initial={{ x: 100 }}
        animate={{ x: scrollY > 100 ? 0 : 100 }}
        transition={{ duration: 0.3 }}
      >
        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="bg-black text-white border border-white p-3 rounded-full shadow-lg hover:bg-gray-300 hover:text-black transition duration-300"
        >
          <ArrowUp size={24} />
        </button>
      </motion.div>

      {/* Components - just like in page3.tsx */}
      <Hero />
      <Section1 />
      <PhotoboothsSection />
      <ContactForm2 />
      <Section2 />
      <EvenementSection />
      <Partners />
      <LatestPosts />
      <InstagramPosts />
      <VideoPlayerSection />
      <MapSection />
    </div>
  )
}

export default Home

