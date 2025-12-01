"use client"
import Image from "next/image"
import Link from "next/link"
import { useRef, useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, Instagram } from "lucide-react"
import { motion, useInView } from "framer-motion"

// Sample posts from Selfiebox Morocco
const instagramPosts = [
  {
    id: 1,
    img: "/images/stand-photobooth-maroc-miroir-magique.webp",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 2,
    img: "/images/image2.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 3,
    img: "/images/image3.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 4,
    img: "/images/image4.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 5,
    img: "/images/image5.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 6,
    img: "/images/image6.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 7,
    img: "/images/image4.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 8,
    img: "/images/image5.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 9,
    img: "/images/image6.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 10,
    img: "/images/image5.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
  {
    id: 11,
    img: "/images/image6.jpg",
    link: "https://www.instagram.com/selfieboxmorocco/",
  },
]

const InstagramPosts = () => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [clone, setClone] = useState([...instagramPosts, ...instagramPosts])
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, {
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

      // Cleanup
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  useEffect(() => {
    if (scrollRef.current && isInView) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth / 2
    }
  }, [isInView])

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const container = scrollRef.current
      const scrollAmount = 300
      if (direction === "left") {
        if (container.scrollLeft <= 0) {
          container.scrollLeft = container.scrollWidth / 2
        }
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" })
      } else {
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth) {
          container.scrollLeft = container.scrollWidth / 2 - container.clientWidth
        }
        container.scrollBy({ left: scrollAmount, behavior: "smooth" })
      }
    }
  }

  return (
    <div ref={sectionRef} className="mx-auto py-8 md:py-16 w-[80%] md:w-[90%] relative z-50">
      <div className="flex flex-col items-center gap-4 mb-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-white text-center text-2xl md:text-3xl font-medium"
        >
          Suivez-nous sur Instagram
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            href="https://www.instagram.com/selfieboxmorocco/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-pink-500 hover:text-pink-400 transition-colors"
          >
            <Instagram size={24} />
            <span>@selfieboxmorocco</span>
          </Link>
        </motion.div>
      </div>

      <div className="relative">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black/50 p-3 rounded-full text-white hidden sm:flex z-10 hover:bg-black/70 transition-colors"
          onClick={() => scroll("left")}
        >
          <ArrowLeft size={20} />
        </motion.button>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-4 py-6 sm:snap-x sm:snap-mandatory sm:scroll-smooth md:overflow-hidden justify-center"
          style={{
            opacity: isInView ? 1 : 0,
            transition: "opacity 0.6s ease-in-out",
          }}
        >
          {clone.map((post, index) => (
            <Link key={index} href={post.link} passHref target="_blank" rel="noopener noreferrer" className="group">
              <div
                className={`relative w-[180px] md:w-[200px] lg:w-[220px] h-[180px] md:h-[200px] lg:h-[220px] transition-transform transform overflow-hidden rounded-xl ${
                  index % 2 === 0 ? "translate-y-2" : "-translate-y-2"
                }`}
              >
                <Image
                  src={post.img || "/placeholder.svg?height=220&width=220"}
                  alt={`Selfiebox Morocco Instagram Post ${index + 1}`}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center">
                  <Instagram size={30} className="text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black/50 p-3 rounded-full text-white hidden sm:flex z-10 hover:bg-black/70 transition-colors"
          onClick={() => scroll("right")}
        >
          <ArrowRight size={20} />
        </motion.button>
      </div>
    </div>
  )
}

export default InstagramPosts
