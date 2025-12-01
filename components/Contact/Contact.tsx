"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { sendEmail } from "@/lib/actions"
import { Phone, Mail, MapPin, Monitor, MessageSquare, Users, LayoutGrid } from "lucide-react"
import { useForm } from "react-hook-form"
import { photoBooths } from "@/constant/photoBooths"
import DatePickerDark from "../Helper/DatePicker/DatePickerDark" // Updated import

// Define the form data type
type FormData = {
  fullName: string
  phone: string
  email: string
  eventType: string
  multiDay: string
  startDate: string
  endDate: string
  photoBooth: string
  message: string
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [dateError, setDateError] = useState("")

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      eventType: "",
      multiDay: "",
      startDate: "",
      endDate: "",
      photoBooth: "",
      message: "",
    },
  })

  const watchedValues = watch()

  useEffect(() => {
    if (watchedValues.startDate && watchedValues.endDate && watchedValues.multiDay === "oui") {
      const startDate = new Date(watchedValues.startDate)
      const endDate = new Date(watchedValues.endDate)

      if (endDate <= startDate) {
        setDateError("La date de fin doit être postérieure à la date de début")
      } else {
        setDateError("")
      }
    } else {
      setDateError("")
    }
  }, [watchedValues.startDate, watchedValues.endDate, watchedValues.multiDay])

  useEffect(() => {
    if (submitStatus === "success" || submitStatus === "error") {
      const timer = setTimeout(() => setSubmitStatus("idle"), 5000)
      return () => clearTimeout(timer)
    }
  }, [submitStatus])

  const onSubmit = async (data: FormData) => {
    if (dateError) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Ensure all necessary date fields are passed to sendEmail
    const dataToSend = {
      ...data,
      startDate: data.startDate,
      endDate: data.endDate,
      multiDay: data.multiDay,
    }

    const result = await sendEmail(dataToSend)

    if (result.success) {
      setSubmitStatus("success")
      reset()
    } else {
      setSubmitStatus("error")
    }

    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-black relative">
      {/* Background Elements */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.15 }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="fixed right-0 top-20 h-96 w-96 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 blur-3xl"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.12 }}
        transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="fixed left-0 top-40 h-96 w-96 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 blur-3xl"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.08 }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="fixed right-1/3 bottom-20 h-80 w-80 rounded-full bg-gradient-to-br from-fuchsia-500 to-pink-500 blur-3xl"
      />

      {/* Animated particles */}
      <div className="absolute inset-0 z-20 opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-gradient-to-br from-rose-400 to-pink-500"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.6 + 0.2,
            }}
            animate={{
              x: [Math.random() * 100 + "%", Math.random() * 100 + "%", Math.random() * 100 + "%"],
              y: [Math.random() * 100 + "%", Math.random() * 100 + "%", Math.random() * 100 + "%"],
            }}
            transition={{
              duration: 15 + Math.random() * 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-16 relative z-30">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mt-[10vh]">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Contacte-nous pour ton{" "}
              <span className="bg-gradient-to-r from-rose-400 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                totem interactif
              </span>
            </h1>
            <p className="text-gray-300 text-lg">
              Peu importe l&apos;événement que tu planifies, nos totems interactifs apporteront une expérience unique:
            </p>
            <p className="text-gray-400">
              Salons professionnels, espaces commerciaux, musées, événements corporate, showrooms, etc.
            </p>

            <div className="space-y-6">
              {[
                {
                  Icon: Phone,
                  title: "APPELLE-NOUS",
                  info: "06 61 96 65 71",
                  gradient: "from-rose-400 via-pink-500 to-fuchsia-500",
                },
                {
                  Icon: Mail,
                  title: "OU ÉCRIS-NOUS",
                  info: "hello@selfiebox.ma",
                  gradient: "from-pink-400 via-rose-500 to-pink-600",
                },
                {
                  Icon: MapPin,
                  title: "REND-NOUS VISITE",
                  info: "Suivez le son des éclats de rire à travers le Maroc",
                  gradient: "from-fuchsia-400 via-pink-500 to-rose-500",
                },
              ].map(({ Icon, title, info, gradient }, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ x: 5 }}
                >
                  <div
                    className={`flex items-center justify-center w-12 h-12 bg-gradient-to-r ${gradient} rounded-full shrink-0 shadow-lg shadow-pink-500/25`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                      {title}
                    </h3>
                    <p className="text-gray-300">{info}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional decorative element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-8 p-6 bg-gradient-to-br from-rose-500/10 via-pink-500/10 to-fuchsia-500/10 rounded-2xl border border-pink-500/20 backdrop-blur-sm"
            >
              <h3 className="text-lg font-semibold text-white mb-2">✨ SelfieBox Experience</h3>
              <p className="text-gray-300 text-sm">
                Créez des souvenirs inoubliables avec nos solutions interactives personnalisées pour chaque occasion.
              </p>
            </motion.div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-pink-500/20 relative z-40"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 via-pink-500/5 to-fuchsia-500/5 rounded-2xl" />
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-white mb-6 bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">
                Découvrez nos solutions interactives !
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {[
                  {
                    name: "fullName",
                    label: "Nom complet",
                    type: "text",
                    placeholder: "Jean Lambert",
                    icon: <Users className="w-5 h-5 text-rose-400" />,
                  },
                  {
                    name: "phone",
                    label: "Numéro de téléphone",
                    type: "tel",
                    placeholder: "+33 1 23 45 67 89",
                    icon: <Phone className="w-5 h-5 text-pink-400" />,
                  },
                  {
                    name: "email",
                    label: "Adresse e-mail",
                    type: "email",
                    placeholder: "Jean@example.com",
                    icon: <Mail className="w-5 h-5 text-fuchsia-400" />,
                  },
                  // Multi-day Question
                  {
                    name: "eventType",
                    label: "Type d'événement",
                    type: "select",
                    options: ["Anniversaire", "Mariage", "Association", "Autre"],
                    icon: <LayoutGrid className="w-5 h-5 text-pink-400" />,
                  },
                ].map((field, index) => (
                  <motion.div
                    key={field.name}
                    className="relative"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  >
                    <label htmlFor={field.name} className="block text-sm font-medium text-gray-200 capitalize mb-1">
                      {field.label}
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        {field.icon}
                      </div>

                      {field.type === "textarea" ? (
                        <textarea
                          id={field.name}
                          {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                          className="pl-10 block w-full px-3 py-2 bg-white/5 border border-pink-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 group-hover:border-pink-400 backdrop-blur-sm"
                          placeholder={field.placeholder}
                          rows={4}
                        />
                      ) : field.type === "select" ? (
                        <select
                          id={field.name}
                          {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                          className="pl-10 block w-full px-3 py-2 bg-white/5 border border-pink-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 group-hover:border-pink-400 backdrop-blur-sm"
                        >
                          <option value="" className="bg-gray-800 text-white">
                            Sélectionnez une option
                          </option>
                          {field.options?.map((option) => (
                            <option key={option} value={option} className="bg-gray-800 text-white">
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          id={field.name}
                          {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                          className="pl-10 block w-full px-3 py-2 bg-white/5 border border-pink-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 group-hover:border-pink-400 backdrop-blur-sm"
                          placeholder={field.placeholder}
                        />
                      )}
                    </div>

                    {/* Display error message */}
                    {errors[field.name as keyof FormData] && (
                      <p className="text-sm text-red-400 mt-1">{errors[field.name as keyof FormData]?.message}</p>
                    )}
                  </motion.div>
                ))}

                {/* Multi-day Question */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <label className="block text-sm font-medium text-gray-200 capitalize mb-1">
                    Votre événement dure plus d'un jour ?
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: "non", label: "Non, un seul jour" },
                      { value: "oui", label: "Oui, plusieurs jours" },
                    ].map(({ value, label }) => (
                      <motion.label
                        key={value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-3 rounded-lg border cursor-pointer transition-all duration-300 text-center ${
                          watchedValues.multiDay === value
                            ? "border-pink-500 bg-pink-500/20 text-pink-300"
                            : "border-pink-500/30 hover:border-pink-400 text-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          {...register("multiDay", { required: "Ce champ ne peut pas être vide" })}
                          value={value}
                          className="sr-only"
                        />
                        <span className="font-medium text-sm">{label}</span>
                      </motion.label>
                    ))}
                  </div>
                  {errors.multiDay && <p className="text-sm text-red-400 mt-1">{errors.multiDay?.message}</p>}
                </motion.div>

                {/* Date Selection */}
                {watchedValues.multiDay && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6"
                  >
                    <div
                      className={`grid gap-6 ${watchedValues.multiDay === "oui" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}
                    >
                      <DatePickerDark // Using DatePickerDark
                        name="startDate"
                        label={watchedValues.multiDay === "non" ? "Date d'événement" : "Date de début"}
                        value={watchedValues.startDate || ""}
                        onChange={(date) => setValue("startDate", date)}
                      />
                      {watchedValues.multiDay === "oui" && (
                        <DatePickerDark // Using DatePickerDark
                          name="endDate"
                          label="Date de fin"
                          value={watchedValues.endDate || ""}
                          onChange={(date) => setValue("endDate", date)}
                        />
                      )}
                    </div>

                    {dateError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg"
                      >
                        {dateError}
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {[
                  {
                    name: "photoBooth",
                    label: "Type de totem",
                    type: "select",
                    options: photoBooths.map((booth) => booth.name),
                    icon: <Monitor className="w-5 h-5 text-fuchsia-400" />,
                  },
                  {
                    name: "message",
                    label: "Message",
                    type: "textarea",
                    placeholder: "Votre message ici...",
                    icon: <MessageSquare className="w-5 h-5 text-rose-400" />,
                  },
                ].map((field, index) => (
                  <motion.div
                    key={field.name}
                    className="relative"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  >
                    <label htmlFor={field.name} className="block text-sm font-medium text-gray-200 capitalize mb-1">
                      {field.label}
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        {field.icon}
                      </div>

                      {field.type === "textarea" ? (
                        <textarea
                          id={field.name}
                          {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                          className="pl-10 block w-full px-3 py-2 bg-white/5 border border-pink-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 group-hover:border-pink-400 backdrop-blur-sm"
                          placeholder={field.placeholder}
                          rows={4}
                        />
                      ) : field.type === "select" ? (
                        <select
                          id={field.name}
                          {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                          className="pl-10 block w-full px-3 py-2 bg-white/5 border border-pink-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 group-hover:border-pink-400 backdrop-blur-sm"
                        >
                          <option value="" className="bg-gray-800 text-white">
                            Sélectionnez une option
                          </option>
                          {field.options?.map((option) => (
                            <option key={option} value={option} className="bg-gray-800 text-white">
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          id={field.name}
                          {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                          className="pl-10 block w-full px-3 py-2 bg-white/5 border border-pink-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 group-hover:border-pink-400 backdrop-blur-sm"
                          placeholder={field.placeholder}
                        />
                      )}
                    </div>

                    {/* Display error message */}
                    {errors[field.name as keyof FormData] && (
                      <p className="text-sm text-red-400 mt-1">{errors[field.name as keyof FormData]?.message}</p>
                    )}
                  </motion.div>
                ))}

                <motion.button
                  type="submit"
                  disabled={isSubmitting || !!dateError}
                  className="w-full flex justify-center py-3 px-4 rounded-lg text-white bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 hover:from-rose-600 hover:via-pink-600 hover:to-fuchsia-600 disabled:opacity-50 transition-all duration-300 relative overflow-hidden group shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="absolute inset-0 w-full h-full">
                    <span className="absolute inset-0 bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500" />
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                    />
                  </span>
                  <span className="relative z-10 text-lg font-semibold">
                    {isSubmitting ? "Envoi en cours..." : "Envoyer"}
                  </span>
                </motion.button>

                {/* Success/Error Message Below Button */}
                {submitStatus !== "idle" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`mt-4 p-3 rounded-lg text-center backdrop-blur-sm ${
                      submitStatus === "success"
                        ? "text-green-400 bg-green-500/20 border border-green-500/30"
                        : "text-red-400 bg-red-500/20 border border-red-500/30"
                    }`}
                  >
                    {submitStatus === "success"
                      ? "✅ Email envoyé avec succès !"
                      : "❌ Une erreur s'est produite. Réessayez plus tard."}
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
