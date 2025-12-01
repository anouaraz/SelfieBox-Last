"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import axios from "axios"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, CheckCircle2, XCircle, Loader2, ArrowLeft } from "lucide-react" // Import ArrowLeft

interface CommandeInterface {
  id: number
  technician_id: number
  client_name: string
  client_contact: string
  service_type: "rental" | "sale"
  event_location: string
  event_date: string
  event_time: string
  product_id: number
  status: "installed" | "not_yet"
  created_at: string
  updated_at: string
}

interface UserInterface {
  id: number
  name: string
}

interface ProductInterface {
  id: number
  name: string
}

export default function EditCommandePage() {
  const params = useParams()
  const router = useRouter()
  const commandeId = params.id as string

  const [commande, setCommande] = useState<CommandeInterface | null>(null)
  const [technicians, setTechnicians] = useState<UserInterface[]>([])
  const [products, setProducts] = useState<ProductInterface[]>([])
  const [newStatus, setNewStatus] = useState<"installed" | "not_yet">("not_yet")
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const [commandeRes, usersRes, productsRes] = await Promise.all([
          axios.get(`http://localhost/devproject/nexjsphpmysql/api5/${commandeId}`),
          axios.get("http://localhost/devproject/nexjsphpmysql/api/"), // Fetch all users (technicians)
          axios.get("http://localhost/devproject/nexjsphpmysql/api3/"), // Fetch all products
        ])

        setCommande(commandeRes.data)
        setTechnicians(usersRes.data)
        setProducts(productsRes.data)
        setNewStatus(commandeRes.data.status) // Set initial status for the select input
      } catch (err) {
        console.error("Error fetching commande details:", err)
        setError("Failed to load commande details.")
      } finally {
        setIsLoading(false)
      }
    }

    if (commandeId) {
      fetchData()
    }
  }, [commandeId])

  const getTechnicianName = (id: number) => {
    const technician = technicians.find((user) => user.id === id)
    return technician ? technician.name : "N/A"
  }

  const getProductName = (id: number) => {
    const product = products.find((p) => p.id === id)
    return product ? product.name : "N/A"
  }

  const handleSave = async () => {
    if (!commande) return

    setIsSaving(true)
    setError(null)
    setSuccessMessage(null)

    try {
      const updatedCommande = {
        ...commande,
        status: newStatus,
      }
      await axios.put(`http://localhost/devproject/nexjsphpmysql/api5/`, updatedCommande)
      setSuccessMessage("Commande status updated successfully!")
      setTimeout(() => {
        router.push("/technician/commandes") // Redirect after 1.5 seconds
      }, 1500)
    } catch (err) {
      console.error("Error updating commande status:", err)
      setError("Failed to update commande status.")
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-green-400 mb-4" />
          <span className="text-green-300 font-medium">Loading commande details...</span>
        </div>
      </div>
    )
  }

  if (error && !commande) {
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
        Commande not found.
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6 max-w-4xl mx-auto">
      <div className="relative overflow-hidden rounded-xl p-6">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-lime-800/20 blur-3xl pointer-events-none" />
        <div className="relative flex items-center justify-between">
          {" "}
          {/* Added flex for button */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent mb-2">
              Edit Commande
            </h1>
            <p className="text-green-300 text-lg">Modify status for Commande #{commande.id}</p>
          </div>
          <Button
            variant="outline"
            onClick={() => router.push("/technician/commandes")}
            className="bg-slate-700 text-white hover:bg-slate-600 border-slate-600 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Commandes
          </Button>
        </div>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl border border-green-500/30 bg-green-950/50 text-green-300 flex items-center gap-3">
          <CheckCircle2 size={20} />
          <span>{successMessage}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl border border-red-500/30 bg-red-950/50 text-red-300 flex items-center gap-3">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <Card className="bg-slate-900/70 border-green-500/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white">Commande Details</CardTitle>
          <CardDescription className="text-slate-400">
            View details and update the status of this assigned commande.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="clientName" className="text-green-300">
                Client Name
              </Label>
              <Input
                id="clientName"
                value={commande.client_name}
                readOnly
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="clientContact" className="text-green-300">
                Client Contact
              </Label>
              <Input
                id="clientContact"
                value={commande.client_contact}
                readOnly
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="serviceType" className="text-green-300">
                Service Type
              </Label>
              <Input
                id="serviceType"
                value={commande.service_type.charAt(0).toUpperCase() + commande.service_type.slice(1)}
                readOnly
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="eventLocation" className="text-green-300">
                Event Location
              </Label>
              <Input
                id="eventLocation"
                value={commande.event_location}
                readOnly
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="eventDate" className="text-green-300">
                Event Date
              </Label>
              <Input
                id="eventDate"
                value={commande.event_date}
                readOnly
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="eventTime" className="text-green-300">
                Event Time
              </Label>
              <Input
                id="eventTime"
                value={commande.event_time.substring(0, 5)}
                readOnly
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="product" className="text-green-300">
                Product
              </Label>
              <Input
                id="product"
                value={getProductName(commande.product_id)}
                readOnly
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="technician" className="text-green-300">
                Assigned Technician
              </Label>
              <Input
                id="technician"
                value={getTechnicianName(commande.technician_id)}
                readOnly
                className="bg-slate-800/50 border-slate-700 text-white"
              />
            </div>
          </div>

          {/* Status field - editable */}
          <div className="space-y-2">
            <Label htmlFor="status" className="text-green-300">
              Status
            </Label>
            <Select value={newStatus} onValueChange={(value: "installed" | "not_yet") => setNewStatus(value)}>
              <SelectTrigger className="w-full bg-slate-800/50 border-green-600/50 text-white focus:border-green-400">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700 text-white">
                <SelectItem value="installed" className="hover:bg-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" /> Installed
                  </div>
                </SelectItem>
                <SelectItem value="not_yet" className="hover:bg-slate-700">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-yellow-400" /> Not Yet
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-4">
            <Button onClick={handleSave} disabled={isSaving} className="bg-green-600 hover:bg-green-700">
              {isSaving ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                </div>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
