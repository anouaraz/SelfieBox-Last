"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import axios from "axios"
import {
  Edit,
  Trash2,
  Eye,
  Package,
  DollarSign,
  Calendar,
  Search,
  Filter,
  MoreVertical,
  ExternalLink,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Product {
  id: number
  name: string
  description: string
  image_url: string
  video_url?: string
  type: string
  package_price: string
  slug: string
  created_at: string
  updated_at?: string
}

export default function ListProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const productTypes = [
    "Cabines Classiques",
    "Cabines Modernes",
    "Cabines Open-Air",
    "Cabines Thématiques",
    "Cabines Interactives",
    "Cabines Innovantes",
  ]

  useEffect(() => {
    fetchProducts()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [products, searchTerm, filterType])

  const fetchProducts = async () => {
    try {
      setIsLoading(true)
      const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api3/")

      if (Array.isArray(response.data)) {
        setProducts(response.data)
      } else {
        console.error("Invalid response format:", response.data)
        setProducts([])
      }
    } catch (error) {
      console.error("Error fetching products:", error)
      setMessage({ type: "error", text: "Erreur lors du chargement des produits" })
      setProducts([])
    } finally {
      setIsLoading(false)
    }
  }

  const filterProducts = () => {
    let filtered = products

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.type.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Filter by type
    if (filterType !== "all") {
      filtered = filtered.filter((product) => product.type === filterType)
    }

    setFilteredProducts(filtered)
  }

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer le produit "${name}" ?`)) {
      return
    }

    try {
      const response = await axios.delete(`http://localhost/devproject/nexjsphpmysql/api3/?id=${id}`)

      if (response.data.status === 1) {
        setMessage({ type: "success", text: "Produit supprimé avec succès" })
        fetchProducts() // Refresh the list
      } else {
        setMessage({ type: "error", text: response.data.message || "Erreur lors de la suppression" })
      }
    } catch (error) {
      console.error("Error deleting product:", error)
      setMessage({ type: "error", text: "Erreur lors de la suppression du produit" })
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-800/50 rounded-xl p-6 animate-pulse">
              <div className="w-full h-48 bg-gray-700/50 rounded-lg mb-4"></div>
              <div className="h-6 bg-gray-700/50 rounded mb-2"></div>
              <div className="h-4 bg-gray-700/50 rounded mb-4"></div>
              <div className="flex justify-between">
                <div className="h-4 bg-gray-700/50 rounded w-20"></div>
                <div className="h-4 bg-gray-700/50 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Message */}
      {message && (
        <div
          className={`mb-6 p-4 rounded-xl border flex items-center gap-3 ${
            message.type === "success"
              ? "bg-green-950/50 border-green-500/30 text-green-300"
              : "bg-red-950/50 border-red-500/30 text-red-300"
          }`}
        >
          <span>{message.text}</span>
          <button onClick={() => setMessage(null)} className="ml-auto text-gray-400 hover:text-white">
            ×
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="mb-8 bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Rechercher des produits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-pink-400/20"
            />
          </div>

          {/* Type Filter */}
          <div className="sm:w-64">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-white">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filtrer par type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                {productTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-400">
          {filteredProducts.length} produit{filteredProducts.length !== 1 ? "s" : ""} trouvé
          {filteredProducts.length !== 1 ? "s" : ""}
          {searchTerm && ` pour "${searchTerm}"`}
          {filterType !== "all" && ` dans "${filterType}"`}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Aucun produit trouvé</h3>
          <p className="text-gray-400 mb-6">
            {searchTerm || filterType !== "all"
              ? "Essayez de modifier vos critères de recherche"
              : "Commencez par créer votre premier produit"}
          </p>
          {!searchTerm && filterType === "all" && (
            <Link
              href="/admin/products/create"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
            >
              <Package className="w-4 h-4" />
              Créer un produit
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 overflow-hidden hover:border-pink-400/40 transition-all duration-300 group"
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                {product.image_url ? (
                  <img
                    src={product.image_url || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg?height=200&width=300"
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-700/50 flex items-center justify-center">
                    <Package className="w-12 h-12 text-gray-400" />
                  </div>
                )}

                {/* Type Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-1 bg-pink-500/80 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                    {product.type}
                  </span>
                </div>

                {/* Actions Menu */}
                <div className="absolute top-3 right-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/nos-bornes/${product.slug}`} target="_blank">
                          <Eye className="mr-2 h-4 w-4" />
                          Voir
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/location/edit/${product.id}`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Modifier
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDelete(product.id, product.name)}
                        className="text-red-400 focus:text-red-300"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="mb-3">
                  <h3 className="text-lg font-semibold text-white mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">{product.description}</p>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  {/* <DollarSign className="w-4 h-4 text-green-400" /> */}
                  <span className="text-green-400 font-medium">{product.package_price}</span>
                </div>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(product.created_at)}</span>
                  </div>
                  <span>ID: {product.id}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button asChild size="sm" variant="outline" className="flex-1">
                    <Link href={`/admin/location/edit/${product.id}`} className="text-black">
                      <Edit className="w-4 h-4 mr-1" />
                      Modifier
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/nos-bornes/${product.slug}`} target="_blank" className="text-black">
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
