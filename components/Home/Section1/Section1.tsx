"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Monitor, Cpu, Zap, TouchpadIcon, Clock, Award, Users, LayoutGrid } from "lucide-react"

const Section1 = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <div ref={ref} className="sm:h-[60vh] md:h-full py-12 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-black z-0"></div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="absolute -right-20 top-20 h-64 w-64 rounded-full bg-pink-600 blur-3xl z-[1] pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="absolute -left-20 bottom-20 h-64 w-64 rounded-full bg-rose-500 blur-3xl z-[1] pointer-events-none"
      />

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-[90%] mx-auto text-white relative z-[999]">
        {[
          {
            icon: <Clock className="w-6 h-6" />,
            title: "Expertise Technologique",
            description: "Spécialistes en solutions interactives depuis 2015",
            gradient: "from-pink-400 to-rose-500",
            delay: 0,
          },
          {
            icon: <Monitor className="w-6 h-6" />,
            title: "Innovation Continue",
            description: "Technologie de pointe, interfaces intuitives",
            gradient: "from-rose-500 to-pink-400",
            delay: 0.1,
          },
          {
            icon: <Award className="w-6 h-6" />,
            title: "Projets Réussis",
            description: "Des centaines d'installations à travers le pays",
            gradient: "from-pink-400 to-rose-500",
            delay: 0.2,
          },
          {
            icon: <Users className="w-6 h-6" />,
            title: "Satisfaction Client",
            description: "Support technique et service personnalisé",
            gradient: "from-rose-500 to-pink-400",
            delay: 0.3,
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: item.delay, duration: 0.8, ease: "easeOut" }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            className="group flex flex-col items-center p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br from-white/5 to-white/10 border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300 relative z-[999]"
          >
            <div
              className={`flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${item.gradient} mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
            >
              {item.icon}
            </div>
            <h3
              className={`text-lg font-bold mb-2 text-center bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
            >
              {item.title}
            </h3>
            <p className="text-center text-gray-300 text-sm">{item.description}</p>

            {/* Animated line */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "40%" }}
              transition={{ delay: item.delay + 0.5, duration: 0.8 }}
              className={`h-0.5 bg-gradient-to-r ${item.gradient} mt-4 rounded-full`}
            />
          </motion.div>
        ))}
      </div>

      {/* Tech specs row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="flex flex-wrap justify-center gap-4 mt-10 w-[90%] mx-auto relative z-[999]"
      >
        {[
          { icon: <TouchpadIcon className="w-4 h-4 mr-2" />, text: "ÉCRANS TACTILES" },
          { icon: <Cpu className="w-4 h-4 mr-2" />, text: "PROCESSEURS i5" },
          { icon: <Zap className="w-4 h-4 mr-2" />, text: "MULTITOUCH 10 POINTS" },
          { icon: <LayoutGrid className="w-4 h-4 mr-2" />, text: "DESIGN PERSONNALISABLE" },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="flex items-center bg-gradient-to-r from-pink-500/20 to-rose-600/20 backdrop-blur-sm px-4 py-2 rounded-full border border-pink-500/30"
          >
            <div className="text-pink-400">{item.icon}</div>
            <span className="text-sm font-medium text-white">{item.text}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default Section1
