"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import axios from "axios"
import {
  Eye,
  Pencil,
  Calendar,
  MapPin,
  User,
  Search,
  MoreVertical,
  Tag,
  Phone,
  CheckCircle2,
  XCircle,
  Package,
  Clock,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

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

// Product interface - Added image_url
interface ProductInterface {
  id: number
  name: string
  image_url?: string // Assuming image_url is optional or might be null
}

export default function TechnicienCommandeList({ technicianId }: { technicianId: number }) {
  const [commandes, setCommandes] = useState<CommandeInterface[]>([])
  const [users, setUsers] = useState<UserInterface[]>([]) // State for users (technicians)
  const [products, setProducts] = useState<ProductInterface[]>([]) // State for products
  const [filteredCommandes, setFilteredCommandes] = useState<CommandeInterface[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const [commandesRes, usersRes, productsRes] = await Promise.all([
          axios.get("http://localhost/devproject/nexjsphpmysql/api5/"), // All commandes
          axios.get("http://localhost/devproject/nexjsphpmysql/api/"), // Existing user API
          axios.get("http://localhost/devproject/nexjsphpmysql/api3/"), // New product API
        ])
        setCommandes(commandesRes.data)
        setUsers(usersRes.data)
        setProducts(productsRes.data)
      } catch (err) {
        console.error("Error fetching data:", err)
        setError("Failed to fetch data.")
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    filterCommandes()
  }, [commandes, users, products, searchTerm, technicianId])

  const filterCommandes = () => {
    let filtered = commandes.filter((commande) => {
      // Ensure both values are numbers for strict comparison
      return Number(commande.technician_id) === technicianId
    })

    // Filter by search term (client name, contact, location, and product name)
    if (searchTerm) {
      filtered = filtered.filter((commande) => {
        const productDetails = getProductDetails(commande.product_id)
        
        return (
          commande.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          commande.client_contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
          commande.event_location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          productDetails.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      })
    }
    setFilteredCommandes(filtered)
  }

  // Helper function to get technician name
  const getTechnicianName = (id: number) => {
    const technician = users.find((user) => user.id === id)
    return technician ? technician.name : "N/A"
  }

  // Helper function to get product details (including image_url)
  const getProductDetails = (id: number) => {
    const product = products.find((p) => p.id === id)
    return product || { id: 0, name: "Unknown Product", image_url: "/placeholder.svg?height=128&width=256" }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-green-400/30 border-t-green-400 rounded-full animate-spin mx-auto mb-4"></div>
          <span className="text-green-300 font-medium">Loading your commandes...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <Card className="bg-gradient-to-br from-red-900/20 to-red-800/20 border-red-500/20 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 text-red-400 mb-4">⚠️</div>
            <h3 className="text-xl font-semibold text-white mb-2">Error Loading Commandes</h3>
            <p className="text-red-300 text-center mb-6 max-w-md">{error}</p>
            <Button
              onClick={() => {
                setError(null)
                setIsLoading(true)
                // Re-fetch data
                axios
                  .all([
                    axios.get("http://localhost/devproject/nexjsphpmysql/api5/"),
                    axios.get("http://localhost/devproject/nexjsphpmysql/api/"),
                    axios.get("http://localhost/devproject/nexjsphpmysql/api3/"),
                  ])
                  .then(
                    axios.spread((commandesRes, usersRes, productsRes) => {
                      setCommandes(commandesRes.data)
                      setUsers(usersRes.data)
                      setProducts(productsRes.data)
                    }),
                  )
                  .catch((err) => {
                    console.error("Error refetching data:", err)
                    setError("Failed to refetch data.")
                  })
                  .finally(() => setIsLoading(false))
              }}
              className="bg-red-600 hover:bg-red-700"
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pb-8">
      {/* Search Bar */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search your commandes (client, contact, location, product)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800/50 border-green-600/50 text-white placeholder-green-400 focus:border-green-400"
            />
          </div>
          <div className="flex items-center gap-4 text-sm text-green-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{filteredCommandes.length} assigned commandes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Commandes Grid */}
      {filteredCommandes.length === 0 ? (
        <Card className="bg-slate-900/70 border-green-500/20 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Calendar className="w-16 h-16 text-slate-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {commandes.length === 0
                ? "No commandes in database"
                : searchTerm
                  ? "No commandes match your search criteria."
                  : "No commandes assigned to you."}
            </h3>
            <p className="text-slate-400 text-center mb-6 max-w-md">
              {commandes.length === 0
                ? "There are no commandes in the database yet."
                : searchTerm
                  ? "Try adjusting your search terms."
                  : "It looks like no commandes have been assigned to you yet."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCommandes.map((commande) => {
            const productDetails = getProductDetails(commande.product_id)
            const imageUrl = productDetails.image_url || "/placeholder.svg?height=128&width=256"

            return (
              <Card
                key={commande.id}
                className="bg-slate-900/70 border-green-500/20 backdrop-blur-sm hover:border-green-500/30 transition-all duration-300 group overflow-hidden"
              >
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={imageUrl || "/placeholder.svg"}
                    alt={productDetails.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg?height=128&width=256" // Fallback on error
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                    <div>
                      <CardTitle className="text-xl font-bold text-white line-clamp-1">
                        {commande.client_name}
                      </CardTitle>
                      <CardDescription className="text-green-300 text-sm flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {commande.client_contact}
                      </CardDescription>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-black">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-slate-800 border-slate-700">
                        <DropdownMenuItem asChild>
                          <Link
                            href={`/technician/commandes/view/${commande.id}`}
                            className="flex items-center gap-2 text-slate-300 hover:text-white"
                          >
                            <Eye className="h-4 w-4" />
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            href={`/technician/commandes/edit/${commande.id}`}
                            className="flex items-center gap-2 text-slate-300 hover:text-white"
                          >
                            <Pencil className="h-4 w-4" />
                            Edit Status
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <CardContent className="p-4">
                  {/* Product and Service Type */}
                  <div className="flex flex-col gap-2 mb-3">
                    {" "}
                    {/* Changed to flex-col for new line */}
                    <span className="px-3 py-1 bg-green-500/10 text-green-300 text-xs rounded-full border border-green-500/20 flex items-center gap-1 w-fit">
                      <Package className="w-3 h-3" />
                      {productDetails.name}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${
                        commande.service_type === "rental"
                          ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                          : "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                      }`}
                    >
                      <Tag className="w-3 h-3" />
                      {commande.service_type.charAt(0).toUpperCase() + commande.service_type.slice(1)}
                    </span>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-2 text-sm text-slate-400 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-green-400" />
                      <span>{commande.event_location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-green-400" />
                      <span>{formatDate(commande.event_date)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-green-400" />
                      <span>{commande.event_time.substring(0, 5)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-green-400" />
                      <span>Assigned to: {getTechnicianName(commande.technician_id)}</span>
                    </div>
                  </div>

                  {/* Status and Action Button */}
                  <div className="flex items-center gap-2 mt-4">
                    <span
                      className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                        commande.status === "installed"
                          ? "bg-green-600/20 text-green-300 border border-green-500/30"
                          : "bg-yellow-600/20 text-yellow-300 border border-yellow-500/30"
                      }`}
                    >
                      {commande.status === "installed" ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      {commande.status === "installed" ? "Installed" : "Not Yet"}
                    </span>
                    <Link
                      href={`/technician/commandes/edit/${commande.id}`}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-600/20 hover:bg-slate-600/30 text-slate-300 rounded-lg transition-colors text-sm font-medium"
                    >
                      <Pencil className="w-4 h-4" />
                      Edit
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}