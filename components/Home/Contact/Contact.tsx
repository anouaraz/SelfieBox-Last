"use client"

import ContactForm from "@/components/Contact/Contact"

export default function HomeContactSection() {
  return (
    <div className="min-h-screen bg-black relative z-50">
      {/* You can keep any background elements or section-specific styling here if needed */}
      {/* For now, I'm keeping the background elements from the original file */}
      {/* Background Elements */}
      {/* Note: The motion animations here might need to be re-evaluated if ContactForm also has its own background/animations */}
      {/* For simplicity, I'm removing the motion props from these background elements to avoid conflicts */}
      <div className="fixed right-0 top-20 h-96 w-96 rounded-full bg-pink-500 blur-3xl opacity-10" />
      <div className="fixed left-0 top-40 h-96 w-96 rounded-full bg-rose-400 blur-3xl opacity-10" />

      {/* Animated particles */}
      <div className="absolute inset-0 z-20 opacity-20">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-pink-300"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.3,
              animation: `moveParticles ${15 + Math.random() * 20}s linear infinite alternate`,
            }}
          />
        ))}
      </div>

      {/* Define keyframes for the particle animation if not already in global CSS */}
      <style jsx global>{`
        @keyframes moveParticles {
          0% { transform: translate(0, 0); }
          33% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px); }
          66% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px); }
          100% { transform: translate(0, 0); }
        }
      `}</style>

      {/* The actual ContactForm component */}
      <ContactForm />
    </div>
  )
}
