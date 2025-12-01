"use client"

import AboutSection from "@/components/PhotoBoothRange/AboutUs/about-section"
import InteractiveKiosksRange from "@/components/PhotoBoothRange/PhotoBoothRange"

export default function InteractiveKiosksPage() {
  return (
    <div className="relative overflow-hidden bg-black">
      {/* Animated background particles */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-rose-500"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `floatParticle ${5 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i + 20}
            className="absolute w-2 h-2 rounded-full bg-pink-500"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `floatParticle ${8 + Math.random() * 15}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <InteractiveKiosksRange />
      <AboutSection />

      {/* Add custom animation keyframes */}
      <style jsx global>{`
        @keyframes floatParticle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
