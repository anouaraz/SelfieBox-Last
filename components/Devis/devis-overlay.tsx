"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { photoBooths } from "@/constant/photoBooths"
import { sendEmail } from "@/lib/devis"
import DatePicker from "../Helper/DatePicker/DatePickerDark"
import { X, Check, Calendar, Users, MapPin, Phone, Mail, Building, Sparkles, Heart, Star, Zap } from "lucide-react"

type DevisOverlayProps = {
  onClose: () => void
}

export default function DevisOverlay({ onClose }: DevisOverlayProps) {
  const [selectedBooths, setSelectedBooths] = useState<Array<{ id: string; name: string }>>([])
  const [formData, setFormData] = useState({
    clientType: "",
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    eventType: "",
    multiDay: "",
    startDate: "",
    endDate: "",
    guestCount: "",
    eventLocation: "",
    notes: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null)
  const [dateError, setDateError] = useState("")

  const handleSelectBooth = (booth: { id: string; name: string }) => {
    setSelectedBooths((prev) => {
      const isSelected = prev.some((selected) => selected.id === booth.id)
      if (isSelected) {
        return prev.filter((selected) => selected.id !== booth.id)
      } else {
        return [...prev, booth]
      }
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleDateChange = (name: string) => (date: string) => {
    // Fix the date selection issue by using the date as-is without timezone manipulation
    setFormData({ ...formData, [name]: date })
    setDateError("")
  }

  // Validate dates when both start and end dates are set
  useEffect(() => {
    if (formData.startDate && formData.endDate && formData.multiDay === "oui") {
      const startDate = new Date(formData.startDate)
      const endDate = new Date(formData.endDate)

      if (endDate <= startDate) {
        setDateError("La date de fin doit être postérieure à la date de début")
      } else {
        setDateError("")
      }
    }
  }, [formData.startDate, formData.endDate, formData.multiDay])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (selectedBooths.length === 0) {
      setSubmitStatus({ success: false, message: "Veuillez sélectionner au moins un totem interactif." })
      return
    }

    if (dateError) {
      setSubmitStatus({ success: false, message: "Veuillez corriger les erreurs de date." })
      return
    }

    setIsLoading(true)
    setSubmitStatus(null)

    const formDataToSend = {
      ...formData,
      photoBooths: selectedBooths,
    }

    try {
      const response = await sendEmail(formDataToSend)
      setSubmitStatus({ success: response.success, message: response.message })
    } catch (error) {
      setSubmitStatus({ success: false, message: "Une erreur est survenue. Veuillez réessayer." })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[2000] p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        {/* Loading Overlay */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-[2001]"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="w-16 h-16 border-4 border-rose-500/30 border-t-rose-500 rounded-full mx-auto mb-4"
                />
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-white text-lg font-medium"
                >
                  Envoi de votre demande...
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success/Error Modal */}
        <AnimatePresence>
          {submitStatus && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-[2001]"
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl border border-white/20"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    submitStatus.success
                      ? "bg-gradient-to-br from-rose-500 to-pink-600"
                      : "bg-gradient-to-br from-red-500 to-red-600"
                  }`}
                >
                  {submitStatus.success ? (
                    <Check className="w-8 h-8 text-white" />
                  ) : (
                    <X className="w-8 h-8 text-white" />
                  )}
                </motion.div>

                <h2 className={`text-2xl font-bold mb-4 ${submitStatus.success ? "text-rose-600" : "text-red-600"}`}>
                  {submitStatus.success ? "Demande envoyée !" : "Erreur"}
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">{submitStatus.message}</p>
                <button
                  onClick={() => {
                    setSubmitStatus(null)
                    if (submitStatus.success) onClose()
                  }}
                  className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg shadow-rose-500/25"
                >
                  {submitStatus.success ? "Fermer" : "Réessayer"}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-gradient-to-br from-white via-white to-gray-50/80 backdrop-blur-xl rounded-3xl overflow-hidden max-h-[90vh] w-full max-w-5xl relative border border-white/20 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-rose-500/10 to-pink-500/10 rounded-full blur-3xl -translate-y-32 translate-x-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-500/10 to-rose-500/10 rounded-full blur-3xl translate-y-24 -translate-x-24" />

          {/* Header */}
          <div className="relative p-8 pb-6 border-b border-gray-200/50">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white transition-all duration-300 hover:scale-110 shadow-lg shadow-rose-500/25"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Demande de Devis
                </h2>
                <p className="text-gray-600 mt-1">Créons ensemble votre expérience interactive parfaite</p>
              </div>
            </motion.div>
          </div>

          {/* Form Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-120px)] p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Client Type Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">Vous êtes ?</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { value: "particulier", label: "Particulier", icon: Heart },
                    { value: "entreprise", label: "Entreprise", icon: Building },
                    { value: "association", label: "Association", icon: Star },
                  ].map(({ value, label, icon: Icon }) => (
                    <motion.label
                      key={value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        formData.clientType === value
                          ? "border-rose-500 bg-gradient-to-br from-rose-50 to-pink-50 shadow-lg shadow-rose-500/10"
                          : "border-gray-200 hover:border-rose-300 hover:bg-gray-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="clientType"
                        value={value}
                        onChange={handleChange}
                        className="sr-only"
                        required
                      />
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`w-5 h-5 ${formData.clientType === value ? "text-rose-500" : "text-gray-400"}`}
                        />
                        <span
                          className={`font-medium ${formData.clientType === value ? "text-rose-700" : "text-gray-700"}`}
                        >
                          {label}
                        </span>
                      </div>
                      {formData.clientType === value && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-2 right-2 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center"
                        >
                          <Check className="w-3 h-3 text-white" />
                        </motion.div>
                      )}
                    </motion.label>
                  ))}
                </div>
              </motion.div>

              {/* Company Name (conditional) */}
              <AnimatePresence>
                {formData.clientType && formData.clientType !== "particulier" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <Building className="w-5 h-5 text-rose-500" />
                      <label className="font-semibold text-gray-800">Nom de l'entreprise</label>
                    </div>
                    <input
                      type="text"
                      name="companyName"
                      placeholder="Nom de votre entreprise"
                      onChange={handleChange}
                      required={formData.clientType !== "particulier"}
                      className="w-full p-4 border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 rounded-xl text-gray-800 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Photo Booth Selection */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Choisissez vos Totems Interactifs</h3>
                  </div>
                  <p className="text-gray-600">Sélectionnez un ou plusieurs totems pour votre événement</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {photoBooths.map((booth, index) => {
                    const isSelected = selectedBooths.some((selected) => selected.id === booth.id)
                    return (
                      <motion.div
                        key={booth.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ y: -5 }}
                        className={`relative group cursor-pointer transition-all duration-300 ${
                          isSelected ? "transform scale-105" : ""
                        }`}
                        onClick={() => handleSelectBooth(booth)}
                      >
                        <div
                          className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                            isSelected
                              ? "border-rose-500 shadow-xl shadow-rose-500/20"
                              : "border-gray-200 hover:border-rose-300 hover:shadow-lg"
                          }`}
                        >
                          {/* Image */}
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={booth.imageUrl || "/placeholder.svg"}
                              alt={booth.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                            {/* Selection Indicator */}
                            <AnimatePresence>
                              {isSelected && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 0, opacity: 0 }}
                                  className="absolute top-3 right-3 w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center shadow-lg"
                                >
                                  <Check className="w-4 h-4 text-white" />
                                </motion.div>
                              )}
                            </AnimatePresence>

                            {/* Overlay */}
                            <div
                              className={`absolute inset-0 transition-all duration-300 ${
                                isSelected
                                  ? "bg-gradient-to-t from-rose-500/60 to-transparent"
                                  : "bg-gradient-to-t from-transparent to-transparent group-hover:from-rose-500/20"
                              }`}
                            />
                          </div>

                          {/* Content */}
                          <div className="p-4">
                            <h4
                              className={`font-semibold text-center transition-colors duration-300 ${
                                isSelected ? "text-rose-700" : "text-gray-800 group-hover:text-rose-600"
                              }`}
                            >
                              {booth.name}
                            </h4>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Selected Booths Display */}
                <AnimatePresence>
                  {selectedBooths.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-4 border border-rose-200"
                    >
                      <h4 className="font-semibold text-rose-800 mb-3">Totems sélectionnés :</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedBooths.map((booth) => (
                          <motion.div
                            key={booth.id}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="bg-white border border-rose-300 text-rose-700 px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow-sm"
                          >
                            {booth.name}
                            <button
                              onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                handleSelectBooth(booth)
                              }}
                              className="hover:text-rose-900 transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <Mail className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">Informations de contact</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 font-medium text-gray-700">
                      <Users className="w-4 h-4 text-rose-500" />
                      Nom complet
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Votre nom complet"
                      onChange={handleChange}
                      required
                      className="w-full p-4 border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 rounded-xl text-gray-800 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 font-medium text-gray-700">
                      <Mail className="w-4 h-4 text-rose-500" />
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="votre@email.com"
                      onChange={handleChange}
                      required
                      className="w-full p-4 border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 rounded-xl text-gray-800 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 font-medium text-gray-700">
                      <Phone className="w-4 h-4 text-rose-500" />
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+33 1 23 45 67 89"
                      onChange={handleChange}
                      required
                      className="w-full p-4 border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 rounded-xl text-gray-800 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 font-medium text-gray-700">
                      <Star className="w-4 h-4 text-rose-500" />
                      Type d'événement
                    </label>
                    <select
                      name="eventType"
                      onChange={handleChange}
                      required
                      className="w-full p-4 border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 rounded-xl text-gray-800 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    >
                      <option value="">Sélectionner un type</option>
                      <option value="salon">Salon professionnel</option>
                      <option value="commercial">Espace commercial</option>
                      <option value="entreprise">Événement d'entreprise</option>
                      <option value="musee">Musée</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>
              </motion.div>

              {/* Event Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">Détails de l'événement</h3>
                </div>

                {/* Multi-day Question */}
                <div className="space-y-4">
                  <label className="font-medium text-gray-700">Votre événement dure plus d'un jour ?</label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: "non", label: "Non, un seul jour" },
                      { value: "oui", label: "Oui, plusieurs jours" },
                    ].map(({ value, label }) => (
                      <motion.label
                        key={value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 text-center ${
                          formData.multiDay === value
                            ? "border-rose-500 bg-gradient-to-br from-rose-50 to-pink-50"
                            : "border-gray-200 hover:border-rose-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="multiDay"
                          value={value}
                          onChange={handleChange}
                          className="sr-only"
                          required
                        />
                        <span
                          className={`font-medium ${formData.multiDay === value ? "text-rose-700" : "text-gray-700"}`}
                        >
                          {label}
                        </span>
                      </motion.label>
                    ))}
                  </div>
                </div>

                {/* Date Selection */}
                <AnimatePresence>
                  {formData.multiDay && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                      <div className="space-y-2">
                        <DatePicker
                          name="startDate"
                          label={formData.multiDay === "non" ? "Date d'événement" : "Date de début"}
                          value={formData.startDate}
                          onChange={handleDateChange("startDate")}
                        />
                      </div>
                      {formData.multiDay === "oui" && (
                        <div className="space-y-2">
                          <DatePicker
                            name="endDate"
                            label="Date de fin"
                            value={formData.endDate}
                            onChange={handleDateChange("endDate")}
                          />
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Date Error Display */}
                <AnimatePresence>
                  {dateError && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl"
                    >
                      {dateError}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Additional Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 font-medium text-gray-700">
                      <Users className="w-4 h-4 text-rose-500" />
                      Nombre d'invités
                    </label>
                    <input
                      type="number"
                      name="guestCount"
                      placeholder="Ex: 100"
                      onChange={handleChange}
                      required
                      min="1"
                      className="w-full p-4 border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 rounded-xl text-gray-800 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 font-medium text-gray-700">
                      <MapPin className="w-4 h-4 text-rose-500" />
                      Lieu de l'événement
                    </label>
                    <input
                      type="text"
                      name="eventLocation"
                      placeholder="Ville, région"
                      onChange={handleChange}
                      required
                      className="w-full p-4 border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 rounded-xl text-gray-800 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <label className="font-medium text-gray-700">Notes supplémentaires</label>
                  <textarea
                    name="notes"
                    placeholder="Décrivez vos besoins spécifiques, thème de l'événement, contraintes particulières..."
                    onChange={handleChange}
                    rows={4}
                    className="w-full p-4 border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 rounded-xl text-gray-800 transition-all duration-300 bg-white/50 backdrop-blur-sm resize-none"
                  />
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-6"
              >
                <motion.button
                  type="submit"
                  disabled={isLoading || !!dateError}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Sparkles className="w-5 h-5" />
                    {isLoading ? "Envoi en cours..." : "Demander mon devis gratuit"}
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  />
                </motion.button>
              </motion.div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
