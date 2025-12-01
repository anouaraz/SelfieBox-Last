"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  AlertCircle,
  Calendar,
  MapPin,
  Package,
  User,
  Phone,
  Tag,
  CheckCircle2,
  XCircle,
} from "lucide-react"
import axios from "axios"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Commande interface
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

// User interface (for technicians)
interface UserInterface {
  id: number
  name: string
  email: string
  mobile: string
  password: string
  role?: string
}

// Product interface
interface ProductInterface {
  id: number
  name: string
}

export default function ViewCommandePage() {
  const { id } = useParams()
  const [commande, setCommande] = useState<CommandeInterface | null>(null)
  const [users, setUsers] = useState<UserInterface[]>([])
  const [products, setProducts] = useState<ProductInterface[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      const fetchCommandeData = async () => {
        try {
          setIsLoading(true)
          const [commandeRes, usersRes, productsRes] = await Promise.all([
            axios.get(`/api/commandes?id=${id}`),
            axios.get("/api/users"), // Fetch all users
            axios.get("/api/products"), // Fetch all products
          ])

          if (commandeRes.data) {
            setCommande(commandeRes.data)
            setUsers(usersRes.data)
            setProducts(productsRes.data)
          } else {
            setError("Commande not found.")
          }
        } catch (err) {
          console.error("Error fetching commande data:", err)
          setError("Failed to load commande data.")
        } finally {
          setIsLoading(false)
        }
      }
      fetchCommandeData()
    }
  }, [id])

  // Helper function to get technician name
  const getTechnicianName = (techId: number) => {
    const technician = users.find((user) => user.id === techId)
    return technician ? technician.name : "N/A"
  }

  // Helper function to get product name
  const getProductName = (prodId: number) => {
    const product = products.find((product) => product.id === prodId)
    return product ? product.name : "N/A"
  }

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

  return (
    <main className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20 min-h-screen py-6">
      <div className="max-w-7xl mx-auto px-6 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/admin/commandes" // Explicitly set for admin
            className="inline-flex items-center text-pink-400 hover:text-pink-300 transition-all duration-300 hover:translate-x-1"
          >
            <ArrowLeft size={18} className="mr-2" /> Back to Commandes
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent">
            Commande Details
          </h1>
        </div>

        <Card className="bg-black/80 border-pink-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-white">
              <div className="p-2 bg-pink-500/20 rounded-lg">
                <User className="w-5 h-5 text-pink-400" />
              </div>
              Client & Service Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-pink-300 text-sm font-medium mb-1">Client Name:</p>
                <p className="text-lg font-semibold">{commande.client_name}</p>
              </div>
              <div>
                <p className="text-pink-300 text-sm font-medium mb-1">Client Contact:</p>
                <p className="text-lg font-semibold flex items-center gap-2">
                  <Phone size={16} /> {commande.client_contact}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-pink-300 text-sm font-medium mb-1">Service Type:</p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 w-fit ${
                    commande.service_type === "rental"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      : "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                  }`}
                >
                  <Tag size={14} />
                  {commande.service_type.charAt(0).toUpperCase() + commande.service_type.slice(1)}
                </span>
              </div>
              <div>
                <p className="text-pink-300 text-sm font-medium mb-1">Product:</p>
                <p className="text-lg font-semibold flex items-center gap-2">
                  <Package size={16} /> {getProductName(commande.product_id)}
                </p>
              </div>
            </div>
            <div>
              <p className="text-pink-300 text-sm font-medium mb-1">Assigned Technician:</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <User size={16} /> {getTechnicianName(commande.technician_id)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/80 border-blue-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-white">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-400" />
              </div>
              Event Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <div>
              <p className="text-blue-300 text-sm font-medium mb-1">Event Location:</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <MapPin size={16} /> {commande.event_location}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-blue-300 text-sm font-medium mb-1">Event Date:</p>
                <p className="text-lg font-semibold flex items-center gap-2">
                  <Calendar size={16} /> {commande.event_date}
                </p>
              </div>
              <div>
                <p className="text-blue-300 text-sm font-medium mb-1">Event Time:</p>
                <p className="text-lg font-semibold flex items-center gap-2">
                  <span className="ml-6">at {commande.event_time.substring(0, 5)}</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* New Card for Status */}
        <Card className="bg-black/80 border-yellow-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-white">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                {commande.status === "installed" ? (
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-yellow-400" />
                )}
              </div>
              Commande Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <div>
              <p className="text-yellow-300 text-sm font-medium mb-1">Current Status:</p>
              <span
                className={`px-3 py-1 rounded-full text-lg font-semibold flex items-center gap-2 w-fit ${
                  commande.status === "installed"
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                }`}
              >
                {commande.status === "installed" ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                {commande.status === "installed" ? "Installed" : "Not Yet"}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/80 border-gray-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-white">
              <div className="p-2 bg-gray-500/20 rounded-lg">
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
              Timestamps
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">Created At:</p>
              <p className="text-lg font-semibold">{new Date(commande.created_at).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">Last Updated At:</p>
              <p className="text-lg font-semibold">{new Date(commande.updated_at).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
