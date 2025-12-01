"use client"
import React, { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Youtube } from "lucide-react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"

const API_KEY = "AIzaSyCfsnyvtKzAqo2EAXtKTKmjAUDUquKMqU8" // Replace with your API key
const CHANNEL_ID = "UCsd406fNo09tBVXleiKqShA" // Replace with the target YouTube channel ID
const MAX_RESULTS = 50 // Fetch maximum videos in one request

interface Video {
  id: string
  key: string
  title: string
  thumbnail: string
  url: string
  description: string
}

interface VideoThumbnailProps {
  video: Video
  index: number
  currentVideoIndex: number
  handleThumbnailClick: (index: number) => void
  isInView: boolean
}

const VideoThumbnail: React.FC<VideoThumbnailProps> = React.memo(
  ({ video, index, currentVideoIndex, handleThumbnailClick, isInView }) => (
    <motion.div
      key={video.key}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className={`cursor-pointer flex-shrink-0 w-[calc(100%/3)] sm:w-[calc(100%/4)] lg:w-[calc(100%/5)] h-[160px] md:h-[250px] flex flex-col items-center rounded-lg overflow-hidden transition-all ${
        currentVideoIndex === index ? "border-4 border-pink-500" : "border-2 border-transparent"
      }`}
      onClick={() => handleThumbnailClick(index)}
    >
      <div className="w-full h-full relative">
        <Image
          src={video.thumbnail || "/placeholder.svg?height=180&width=320"}
          alt={video.title}
          width={320}
          height={180}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      <p className="text-white text-sm mt-2 p-2 text-center bg-black w-full">{video.title}</p>
    </motion.div>
  ),
)

const VideoPlayerSection: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([])
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const sliderRef = useRef<HTMLDivElement | null>(null)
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
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=${MAX_RESULTS}`,
        )
        const data = await response.json()
        if (data.items) {
          const formattedVideos = data.items
            .filter((video: any) => video.id.videoId) // Remove items without videoId
            .map((video: any) => ({
              id: video.id.videoId,
              key: video.id.videoId || video.etag, // Unique key
              title: video.snippet.title,
              thumbnail: video.snippet.thumbnails.medium.url,
              url: `https://www.youtube.com/embed/${video.id.videoId}`,
              description: video.snippet.description || "No description available.",
            }))
          setVideos(formattedVideos)
        }
      } catch (error) {
        console.error("Error fetching videos:", error)
      }
    }

    fetchVideos()
  }, [])

  const handleNext = () => {
    if (sliderRef.current) {
      const thumbnailWidth = sliderRef.current.children[0].clientWidth
      const newScrollPosition = sliderRef.current.scrollLeft + thumbnailWidth
      sliderRef.current.scrollTo({ left: newScrollPosition, behavior: "smooth" })
    }
  }

  const handlePrev = () => {
    if (sliderRef.current) {
      const thumbnailWidth = sliderRef.current.children[0].clientWidth
      const newScrollPosition = sliderRef.current.scrollLeft - thumbnailWidth
      sliderRef.current.scrollTo({ left: newScrollPosition, behavior: "smooth" })
    }
  }

  const handleThumbnailClick = useCallback((index: number) => {
    setCurrentVideoIndex(index)
  }, [])

  return (
    <div ref={sectionRef} className="mx-auto py-8 md:py-16 w-[90%] flex flex-col items-center gap-6 relative z-50">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="text-white text-center text-3xl md:text-3xl font-medium mb-6"
      >
        Dernières vidéos
      </motion.h2>

      {videos.length > 0 ? (
        <>
          {/* Main Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full h-[450px] md:h-[650px] bg-black"
          >
            <iframe
              key={videos[currentVideoIndex].id}
              className="w-full h-full"
              src={`${videos[currentVideoIndex].url}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="#">
              <p className="sm:text-[12px] md:text-lg py-6 uppercase flex items-center justify-center gap-2 text-pink-500 hover:text-pink-600">
                <Youtube className="w-6 h-6" />
                Abonnez-vous à la chaîne
              </p>
            </Link>
          </motion.div>

          {/* Video Thumbnails (Horizontal Scroll) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative w-full overflow-hidden"
          >
            <div className="flex items-center justify-between absolute top-1/2 -translate-y-1/2 left-0 right-0 z-10">
              <button onClick={handlePrev} className="p-3 bg-black text-white rounded-full">
                <ArrowLeft size={24} />
              </button>
              <button onClick={handleNext} className="p-3 bg-black text-white rounded-full">
                <ArrowRight size={24} />
              </button>
            </div>

            <div ref={sliderRef} className="overflow-x-scroll w-full snap-x snap-mandatory scroll-smooth">
              {/* Horizontal Slider with visible part of next/previous */}
              <div className="flex gap-4 px-8 py-4">
                {videos.map((video, index) => (
                  <VideoThumbnail
                    key={video.key}
                    video={video}
                    index={index}
                    currentVideoIndex={currentVideoIndex}
                    handleThumbnailClick={handleThumbnailClick}
                    isInView={isInView}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </>
      ) : (
        <p className="text-white">Loading videos...</p>
      )}
    </div>
  )
}

export default VideoPlayerSection
