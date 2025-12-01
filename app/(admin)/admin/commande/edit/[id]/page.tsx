"use client"

import { useEffect, useState } from "react"
import { AlertCircle } from "lucide-react"
import CommandeForm from "@/components/Admin/CommandeForm"
import axios from "axios"
import { useParams } from "next/navigation"

interface CommandeData {
  id: number
  technician_id: number
  client_name: string
  client_contact: string
  service_type: "rental" | "sale"
  event_location: string
  event_date: string
  event_time: string
  product_id: number
  status: "installed" | "not_yet" // Added status
}

export default function EditCommandePage() {
  const { id } = useParams()
  const [commande, setCommande] = useState<CommandeData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      const fetchCommande = async () => {
        try {
          setIsLoading(true)
          const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api5/${id}`)
          if (response.data) {
            setCommande(response.data) // Set the fetched data directly
          } else {
            setError("Commande not found.")
          }
        } catch (err) {
          console.error("Error fetching commande:", err)
          setError("Failed to load commande data.")
        } finally {
          setIsLoading(false)
        }
      }
      fetchCommande()
    }
  }, [id])

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-pulse flex space-x-2">
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-400">
        <AlertCircle className="w-6 h-6 mr-2" />
        {error}
      </div>
    )
  }

  if (!commande) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-400">
        <AlertCircle className="w-6 h-6 mr-2" />
        Commande data could not be loaded.
      </div>
    )
  }

  return <CommandeForm initialData={commande} isEditMode={true} />
}
