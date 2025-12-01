"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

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

export async function sendEmail(formData: FormData) {
  const { fullName, phone, email, eventType, photoBooth, multiDay, startDate, endDate, message } = formData

  // Validate that all required fields are filled
  if (!fullName || !phone || !email || !eventType || !photoBooth || !message || !startDate || !multiDay) {
    return { success: false, error: "All required fields are missing" }
  }

  if (multiDay === "oui" && !endDate) {
    return { success: false, error: "End date is required for multi-day events" }
  }

  let eventDateString: string
  if (multiDay === "oui") {
    eventDateString = `From ${startDate} to ${endDate}`
  } else {
    eventDateString = startDate
  }

  try {
    const data = await resend.emails.send({
      from: "Formulaire de Contact SelfieBox <onboarding@resend.dev>",
      to: "lucifer.white111@gmail.com", // Remplacez par votre email
      subject: "Nouvelle soumission du formulaire de contact",
      text: `
          Nom complet : ${fullName}
          Téléphone : ${phone}
          Email : ${email}
          Type d'événement : ${eventType}
          Cabine photo : ${photoBooth}
          Date de l'événement : ${eventDateString}
          Message : ${message}
        `,
    })

    return { success: true, data }
  } catch (error) {
    console.error("Email sending error:", error)
    return { success: false, error: "Failed to send email" }
  }
}
