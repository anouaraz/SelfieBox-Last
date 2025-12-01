"use client"
import Image from "next/image"
import { useState } from "react"

interface GalleryProps {
  images: string[]
}

export function Gallery({ images }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <div className="mt-12 bg-gray-900/50 p-6 rounded-lg">
      <div className="grid grid-cols-4 auto-rows-[200px] gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className={`relative overflow-hidden rounded-lg cursor-pointer transition-transform duration-300 hover:scale-[1.02] ${
              // Create asymmetric layout with different sized grid items
              index === 2
                ? "col-span-2 row-span-2"
                : // Large image
                  index === 5
                  ? "col-span-2"
                  : // Wide image
                    index === 7
                    ? "row-span-2"
                    : // Tall image
                      ""
            }`}
            onClick={() => setSelectedImage(image)}
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`Gallery image ${index + 1}`}
              fill
              className="object-cover transition-all duration-300 hover:scale-110 grayscale hover:grayscale-0"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-full max-w-5xl aspect-[3/2]">
            <Image
              src={selectedImage || "/placeholder.svg"}
              alt="Selected gallery image"
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

