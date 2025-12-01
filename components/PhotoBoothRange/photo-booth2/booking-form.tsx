"use client"
import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { useForm } from "react-hook-form"
import { CalendarIcon, Camera } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"

interface FormValues {
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  eventDate: Date
  eventType: string
  productName: string
}

interface BookingForm2Props {
  productName: string
}

export default function BookingForm2({ productName }: BookingForm2Props) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  useEffect(() => {
    if (submitStatus === "success" || submitStatus === "error") {
      const timer = setTimeout(() => setSubmitStatus("idle"), 5000)
      return () => clearTimeout(timer)
    }
  }, [submitStatus])

  const form = useForm<FormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      eventType: "",
      productName: productName,
    },
  })

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      // Format the data for your email service
      const formData = {
        fullName: `${values.firstName} ${values.lastName}`,
        phone: values.phoneNumber,
        email: values.email,
        eventType: values.eventType,
        photoBooth: values.productName,
        eventDate: values.eventDate ? values.eventDate.toISOString().split("T")[0] : "",
        message: `Réservation pour ${values.productName}`,
      }

      // Replace this with your actual email service call
      // const result = await sendEmail(formData)

      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setSubmitStatus("success")
      form.reset({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        eventType: "",
        productName: productName,
      })
    } catch (error) {
      console.error("Error submitting form:", error)
      setSubmitStatus("error")
    }

    setIsSubmitting(false)
  }

  return (
    <section id="booking-section" ref={ref} className="py-16 sm:py-20 md:py-24 bg-black relative">
      {/* Pink glow effect */}
      <div className="absolute bottom-1/3 left-1/4 w-[40vw] h-[40vw] sm:w-[30vw] sm:h-[30vw] rounded-full bg-pink-500/20 blur-[100px]" />

      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
            RÉSERVEZ <span className="text-pink-500">MAINTENANT</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Consultez la disponibilité et les tarifs en un instant. Remplissez le formulaire ci-dessous pour réserver
            votre expérience photo inoubliable.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-rose-600 rounded-lg opacity-50 blur-sm"></div>

            <div className="relative bg-black border border-pink-500/30 rounded-lg p-4 sm:p-6 md:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                    <FormField
                      control={form.control}
                      name="firstName"
                      rules={{
                        required: "Le prénom est requis",
                        minLength: {
                          value: 2,
                          message: "Le prénom doit contenir au moins 2 caractères",
                        },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Prénom</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Votre prénom"
                              {...field}
                              className="bg-black border-pink-500/30 text-white focus:border-pink-500"
                            />
                          </FormControl>
                          <FormMessage className="text-pink-500" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      rules={{
                        required: "Le nom est requis",
                        minLength: {
                          value: 2,
                          message: "Le nom doit contenir au moins 2 caractères",
                        },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Nom</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Votre nom"
                              {...field}
                              className="bg-black border-pink-500/30 text-white focus:border-pink-500"
                            />
                          </FormControl>
                          <FormMessage className="text-pink-500" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      rules={{
                        required: "L'email est requis",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Veuillez entrer une adresse email valide",
                        },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Email</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Votre email"
                              {...field}
                              className="bg-black border-pink-500/30 text-white focus:border-pink-500"
                            />
                          </FormControl>
                          <FormMessage className="text-pink-500" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phoneNumber"
                      rules={{
                        required: "Le numéro de téléphone est requis",
                        minLength: {
                          value: 10,
                          message: "Veuillez entrer un numéro de téléphone valide",
                        },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Numéro de téléphone</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Votre numéro de téléphone"
                              {...field}
                              className="bg-black border-pink-500/30 text-white focus:border-pink-500"
                            />
                          </FormControl>
                          <FormMessage className="text-pink-500" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="eventDate"
                      rules={{ required: "Veuillez sélectionner une date" }}
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-white">Date de l'événement</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={`w-full pl-3 text-left font-normal bg-black border-pink-500/30 hover:border-pink-500 ${
                                    !field.value ? "text-gray-400" : "text-white"
                                  }`}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP", { locale: fr })
                                  ) : (
                                    <span>Sélectionnez une date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-black border border-pink-500/30" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date()}
                                initialFocus
                                className="bg-black text-white"
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage className="text-pink-500" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="eventType"
                      rules={{ required: "Veuillez sélectionner un type d'événement" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Type d'événement</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-black border-pink-500/30 text-white focus:border-pink-500">
                                <SelectValue placeholder="Sélectionnez le type d'événement" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-black border-pink-500/30 text-white">
                              <SelectItem value="anniversaire">Anniversaire</SelectItem>
                              <SelectItem value="wedding">Mariage</SelectItem>
                              <SelectItem value="corporate">Événement d'entreprise</SelectItem>
                              <SelectItem value="graduation">Remise de diplôme</SelectItem>
                              <SelectItem value="other">Autre</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-pink-500" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <input type="hidden" {...form.register("productName")} value={productName} />

                  <Button
                    type="submit"
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white rounded-full py-2 sm:py-3"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Envoi en cours..."
                    ) : (
                      <>
                        <Camera className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                        <span className="text-sm sm:text-base truncate">
                          <span className="hidden xs:inline">{`Réserver ${productName} maintenant`}</span>
                          <span className="xs:hidden">Réserver maintenant</span>
                        </span>
                      </>
                    )}
                  </Button>
                  {submitStatus !== "idle" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className={`mt-4 p-3 rounded-md text-center ${
                        submitStatus === "success"
                          ? "text-green-500 bg-green-900 bg-opacity-20"
                          : "text-red-500 bg-red-900 bg-opacity-20"
                      }`}
                    >
                      {submitStatus === "success"
                        ? "✅ Réservation envoyée avec succès !"
                        : "❌ Une erreur s'est produite. Réessayez plus tard."}
                    </motion.div>
                  )}
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
