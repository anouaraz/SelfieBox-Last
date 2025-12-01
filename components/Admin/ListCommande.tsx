"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Eye,
  Pencil,
  Trash2,
  Calendar,
  MapPin,
  User,
  Search,
  Plus,
  Tag,
  Phone,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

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

// ProductOption interface
interface ProductOption {
  id: number
  name: string
}

export default function ListCommande() {
  const [commandes, setCommandes] = useState<CommandeInterface[]>([])
  const [users, setUsers] = useState<UserInterface[]>([]) // State for users (technicians)
  const [products, setProducts] = useState<ProductOption[]>([]) // State for products
  const [filteredCommandes, setFilteredCommandes] = useState<CommandeInterface[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [serviceTypeFilter, setServiceTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const [commandesRes, usersRes, productsRes] = await Promise.all([
          axios.get("http://localhost/devproject/nexjsphpmysql/api5/"),
          axios.get("http://localhost/devproject/nexjsphpmysql/api/"), // Existing user API
          axios.get("http://localhost/devproject/nexjsphpmysql/api3/"), // New product API
        ])
        setCommandes(commandesRes.data)
        setUsers(usersRes.data)
        setProducts(productsRes.data)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    filterCommandes()
  }, [commandes, users, products, searchTerm, serviceTypeFilter, statusFilter]) // Added statusFilter dependency

  const filterCommandes = () => {
    let filtered = commandes

    // Filter by search term (client name, contact, location, product)
    if (searchTerm) {
      filtered = filtered.filter(
        (commande) =>
          commande.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          commande.client_contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
          commande.event_location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          getProductName(commande.product_id).toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Filter by service type
    if (serviceTypeFilter !== "all") {
      filtered = filtered.filter((commande) => commande.service_type === serviceTypeFilter)
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((commande) => commande.status === statusFilter)
    }

    setFilteredCommandes(filtered)
  }

  // Helper function to get technician name
  const getTechnicianName = (id: number) => {
    const technician = users.find((user) => user.id === id)
    return technician ? technician.name : "N/A"
  }

  // Helper function to get product name
  const getProductName = (id: number) => {
    const product = products.find((p) => p.id === id)
    return product ? product.name : "N/A"
  }

  // Helper function to format date - Updated to DD/MM format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    return `${day}/${month}`
  }

  // Helper function to format time
  const formatTime = (timeString: string) => {
    return timeString.substring(0, 5)
  }

  // Helper function to check if event is today
  const isToday = (dateString: string) => {
    const eventDate = new Date(dateString)
    const today = new Date()
    return eventDate.toDateString() === today.toDateString()
  }

  // Helper function to check if event is upcoming (within 7 days)
  const isUpcoming = (dateString: string) => {
    const eventDate = new Date(dateString)
    const today = new Date()
    const diffTime = eventDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays >= 0 && diffDays <= 7
  }

  const deleteCommande = async (id: number) => {
    setDeleteLoading(id)
    try {
      await axios.delete(`http://localhost/devproject/nexjsphpmysql/api5/${id}/delete`)
      // Re-fetch all data after deletion
      const [commandesRes, usersRes, productsRes] = await Promise.all([
        axios.get("http://localhost/devproject/nexjsphpmysql/api5/"),
        axios.get("http://localhost/devproject/nexjsphpmysql/api/"),
        axios.get("http://localhost/devproject/nexjsphpmysql/api3/"),
      ])
      setCommandes(commandesRes.data)
      setUsers(usersRes.data)
      setProducts(productsRes.data)
    } catch (error) {
      console.error("Error deleting commande:", error)
    } finally {
      setDeleteLoading(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-pulse flex space-x-2">
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="p-4 border-b border-pink-500/20">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search commandes (client, contact, location, product)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-black/50 border-pink-500/30 text-white placeholder-pink-300/50 focus:border-pink-400"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              value={serviceTypeFilter}
              onChange={(e) => setServiceTypeFilter(e.target.value)}
              className="px-3 py-2 bg-black/50 border border-pink-500/30 rounded-lg text-white focus:outline-none focus:border-pink-400"
            >
              <option value="all">All Service Types</option>
              <option value="rental">Rental</option>
              <option value="sale">Sale</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-black/50 border border-pink-500/30 rounded-lg text-white focus:outline-none focus:border-pink-400"
            >
              <option value="all">All Status</option>
              <option value="installed">Done</option>
              <option value="not_yet">Pending</option>
            </select>
            <div className="text-sm text-pink-300/70">
              {filteredCommandes.length} of {commandes.length} commandes
            </div>
          </div>
        </div>
      </div>

      {/* Commandes Table */}
      <div className="w-full">
        <table className="w-full table-fixed">
          <thead>
            <tr className="border-b border-pink-500/20">
              <th className="py-3 px-2 text-left text-pink-300 font-medium w-12">#</th>
              <th className="py-3 px-2 text-left text-pink-300 font-medium w-44">Client</th>
              <th className="py-3 px-2 text-left text-pink-300 font-medium w-20">Type</th>
              <th className="py-3 px-2 text-left text-pink-300 font-medium w-32">Location</th>
              <th className="py-3 px-2 text-left text-pink-300 font-medium w-20">Date</th>
              <th className="py-3 px-2 text-left text-pink-300 font-medium w-24">Product</th>
              <th className="py-3 px-2 text-left text-pink-300 font-medium w-24">Tech</th>
              <th className="py-3 px-2 text-left text-pink-300 font-medium w-20">Status</th>
              <th className="py-3 px-2 text-center text-pink-300 font-medium w-20">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCommandes.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-12 text-center">
                  <Calendar className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                  <p className="text-gray-400 mb-4">
                    {commandes.length === 0
                      ? "No commandes found. Add a new commande to get started."
                      : "No commandes match your search criteria."}
                  </p>
                  <Link
                    href="/admin/commande/create"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
                  >
                    <Plus className="w-4 h-4" />
                    Add New Commande
                  </Link>
                </td>
              </tr>
            ) : (
              filteredCommandes.map((commande, key) => (
                <tr key={key} className="border-b border-pink-500/10 hover:bg-pink-950/30 transition-colors">
                  <td className="py-2 px-2 text-gray-300 font-mono text-sm">{commande.id}</td>
                  <td className="py-2 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-3 h-3 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-white font-medium text-sm truncate">{commande.client_name}</div>
                        <div className="text-gray-400 text-xs truncate">{commande.client_contact}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-2 px-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 ${
                        commande.service_type === "rental"
                          ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                          : "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                      }`}
                    >
                      <Tag className="w-3 h-3" />
                      {commande.service_type === "rental" ? "Rent" : "Sale"}
                    </span>
                  </td>
                  <td className="py-2 px-2">
                    <div className="text-gray-300 text-sm truncate" title={commande.event_location}>
                      <MapPin className="w-3 h-3 inline mr-1" />
                      {commande.event_location}
                    </div>
                  </td>
                  <td className="py-2 px-2">
                    <div className="flex items-center gap-1">
                      <div className={`p-1 rounded ${
                        isToday(commande.event_date) 
                          ? "bg-red-500/20 border border-red-500/30" 
                          : isUpcoming(commande.event_date) 
                            ? "bg-yellow-500/20 border border-yellow-500/30" 
                            : "bg-gray-500/20 border border-gray-500/30"
                      }`}>
                        <Calendar className={`w-3 h-3 ${
                          isToday(commande.event_date) 
                            ? "text-red-400" 
                            : isUpcoming(commande.event_date) 
                              ? "text-yellow-400" 
                              : "text-gray-400"
                        }`} />
                      </div>
                      <div>
                        <div className="text-white font-medium text-xs">{formatDate(commande.event_date)}</div>
                        <div className="text-gray-400 text-xs">{formatTime(commande.event_time)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-2 px-2">
                    <span className="font-medium text-gray-300 text-sm truncate block" title={getProductName(commande.product_id)}>
                      {getProductName(commande.product_id)}
                    </span>
                  </td>
                  <td className="py-2 px-2">
                    <span className="font-medium text-gray-300 text-sm truncate block" title={getTechnicianName(commande.technician_id)}>
                      {getTechnicianName(commande.technician_id)}
                    </span>
                  </td>
                  <td className="py-2 px-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 ${
                        commande.status === "installed"
                          ? "bg-green-500/20 text-green-300 border border-green-500/30"
                          : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                      }`}
                    >
                      {commande.status === "installed" ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <XCircle className="w-3 h-3" />
                      )}
                      {commande.status === "installed" ? "Done" : "Pending"}
                    </span>
                  </td>
                  <td className="py-2 px-2">
                    <div className="flex justify-center gap-1">
                      <Link
                        href={`/admin/commande/view/${commande.id}`}
                        className="p-1 bg-pink-950/50 hover:bg-pink-900 text-pink-300 rounded transition-colors"
                        title="View Details"
                      >
                        <Eye size={12} />
                      </Link>
                      <Link
                        href={`/admin/commande/edit/${commande.id}`}
                        className="p-1 bg-purple-950/50 hover:bg-purple-900 text-purple-300 rounded transition-colors"
                        title="Edit Commande"
                      >
                        <Pencil size={12} />
                      </Link>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button
                            className="p-1 bg-red-950/50 hover:bg-red-900 text-red-300 rounded transition-colors"
                            title="Delete Commande"
                          >
                            <Trash2 size={12} />
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-slate-800 border-slate-700">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-white">Delete Commande</AlertDialogTitle>
                            <AlertDialogDescription className="text-slate-400">
                              Are you sure you want to delete the commande for <strong>{commande.client_name}</strong>?
                              This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="bg-slate-700 text-white hover:bg-slate-600">
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => deleteCommande(commande.id)}
                              disabled={deleteLoading === commande.id}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              {deleteLoading === commande.id ? (
                                <div className="flex items-center gap-2">
                                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                  Deleting...
                                </div>
                              ) : (
                                "Delete"
                              )}
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      {filteredCommandes.length > 0 && (
        <div className="p-4 border-t border-pink-500/20 bg-pink-500/5">
          <div className="flex items-center justify-between text-sm">
            <div className="text-pink-300/70">
              Showing {filteredCommandes.length} of {commandes.length} commandes
            </div>
            <div className="flex items-center gap-4 text-pink-300/70">
              <span>Rentals: {commandes.filter((c) => c.service_type === "rental").length}</span>
              <span>Sales: {commandes.filter((c) => c.service_type === "sale").length}</span>
              <span>Done: {commandes.filter((c) => c.status === "installed").length}</span>
              <span>Pending: {commandes.filter((c) => c.status === "not_yet").length}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}