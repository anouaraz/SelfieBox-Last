"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

// Define the form data type
type FormData = {
  clientType: string
  fullName: string
  email: string
  phone: string
  companyName: string
  eventType: string
  multiDay: string
  startDate: string
  endDate: string
  guestCount: string
  eventLocation: string
  notes: string
  photoBooths: Array<{ id: string; name: string }>
}

export async function sendEmail(formData: FormData): Promise<{ success: boolean; message: string }> {
  const {
    clientType,
    fullName,
    email,
    phone,
    companyName,
    eventType,
    multiDay,
    startDate,
    endDate,
    guestCount,
    eventLocation,
    notes,
    photoBooths,
  } = formData

  let clientDetails = ""

  // Add company or association name if client type is entreprise or association
  if (clientType === "entreprise" || clientType === "association") {
    clientDetails = `<p><strong>Nom de l'entreprise/association:</strong> ${companyName}</p>`
  }

  const selectedPhotoBooths = photoBooths.map((booth) => booth.name).join(", ")

  const emailContent = `
  <h1>Demande de Devis</h1>
  <p><strong>Type de client:</strong> ${clientType}</p>
  ${clientDetails}
  <p><strong>Nom:</strong> ${fullName}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Téléphone:</strong> ${phone}</p>
  <p><strong>Type d'événement:</strong> ${eventType}</p>
  <p><strong>Durée de l'événement:</strong> ${multiDay === "oui" ? `Du ${startDate} au ${endDate}` : `Le ${startDate}`}</p>
  <p><strong>Nombre d'invités:</strong> ${guestCount}</p>
  <p><strong>Lieu de l'événement:</strong> ${eventLocation}</p>
  <p><strong>Notes supplémentaires:</strong> ${notes || "Aucune"}</p>
  <p><strong>Photobooths sélectionnés:</strong> ${selectedPhotoBooths}</p>
`

  try {
    // Sending the email using Resend API
    const result = await resend.emails.send({
      from: "SelfieBox Devis Form <onboarding@resend.dev>",
      to: "lucifer.white111@gmail.com", // Replace with your email
      subject: "Demande de devis - Photobooth",
      html: emailContent,
    })

    // Check if the result is successful
    if ("data" in result && result.data) {
      return { success: true, message: "Demande envoyée avec succès !" }
    } else {
      console.error("Failed to send email:", result)
      return { success: false, message: "Échec de l'envoi de l'email" }
    }
  } catch (error) {
    console.error("Error sending email:", error)
    return { success: false, message: "Une erreur est survenue" }
  }
}

