"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import axios from "axios"
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  MoreVertical,
  Calendar,
  ImageIcon,
  ExternalLink,
  AlertCircle,
  CheckCircle,
  Loader2,
} from "lucide-react"

interface Vente {
  id: number
  name: string
  description: string
  image_url: string
  product_price: string
  slug: string
  meta_description: string
  created_at: string
  updated_at?: string
}

export default function ListVentes() {
  const [ventes, setVentes] = useState<Vente[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  // Fetch ventes data
  useEffect(() => {
    const fetchVentes = async () => {
      try {
        setIsLoading(true)
        const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api4/")

        if (response.data.status === 1) {
          setVentes(response.data.data || [])
        } else {
          setMessage({ type: "error", text: "Erreur lors du chargement des ventes" })
        }
      } catch (error) {
        console.error("Error fetching ventes:", error)
        setMessage({ type: "error", text: "Impossible de charger les ventes" })
      } finally {
        setIsLoading(false)
      }
    }

    fetchVentes()
  }, [])

  // Filter ventes based on search term
  const filteredVentes = ventes.filter(
    (vente) =>
      vente.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vente.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vente.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Handle delete vente
  const handleDelete = async (slug: string) => {
    if (!slug) return

    try {
      setIsDeleting(true)
      const response = await axios.delete(`http://localhost/devproject/nexjsphpmysql/api4/?slug=${slug}`)

      if (response.data.status === 1) {
        setVentes((prev) => prev.filter((vente) => vente.slug !== slug))
        setMessage({ type: "success", text: "Vente supprimée avec succès" })
        setDeleteConfirm(null)
      } else {
        setMessage({ type: "error", text: response.data.message || "Erreur lors de la suppression" })
      }
    } catch (error) {
      console.error("Error deleting vente:", error)
      setMessage({ type: "error", text: "Erreur lors de la suppression de la vente" })
    } finally {
      setIsDeleting(false)
    }
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  // Truncate text
  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + "..."
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-black"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className=" top-0 z-20 backdrop-blur-xl bg-gray-900/80 border-b border-pink-500/20">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent">
                  Gestion des Ventes
                </h1>
                <p className="text-gray-400 mt-1">
                  {ventes.length} vente{ventes.length !== 1 ? "s" : ""} au total
                </p>
              </div>

              <Link
                href="/admin/ventes/create"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
              >
                <Plus size={20} />
                Nouvelle Vente
              </Link>
            </div>

            {/* Search and Filters */}
            <div className="flex items-center gap-4 mt-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Rechercher par nom, slug ou description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">
          {/* Message */}
          {message && (
            <div
              className={`mb-6 p-4 rounded-xl border flex items-center gap-3 ${
                message.type === "success"
                  ? "bg-green-950/50 border-green-500/30 text-green-300"
                  : "bg-red-950/50 border-red-500/30 text-red-300"
              }`}
            >
              {message.type === "success" ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
              <span>{message.text}</span>
              <button onClick={() => setMessage(null)} className="ml-auto text-gray-400 hover:text-white">
                ×
              </button>
            </div>
          )}

          {/* Loading State */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-pink-400 mx-auto mb-4" />
                <p className="text-gray-400">Chargement des ventes...</p>
              </div>
            </div>
          ) : (
            <>
              {/* Ventes Grid */}
              {filteredVentes.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ImageIcon className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {searchTerm ? "Aucun résultat trouvé" : "Aucune vente"}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {searchTerm ? "Essayez de modifier votre recherche" : "Commencez par créer votre première vente"}
                  </p>
                  {!searchTerm && (
                    <Link
                      href="/admin/ventes/create"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
                    >
                      <Plus size={20} />
                      Créer une vente
                    </Link>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVentes.map((vente) => (
                    <div
                      key={vente.id}
                      className="bg-gradient-to-br from-gray-900/80 to-purple-950/40 backdrop-blur-sm rounded-xl border border-pink-500/20 overflow-hidden hover:border-pink-400/40 transition-all duration-300 group"
                    >
                      {/* Image */}
                      <div className="relative h-48 bg-gray-800/50">
                        {vente.image_url ? (
                          <img
                            src={vente.image_url || "/placeholder.svg"}
                            alt={vente.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none"
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon className="w-12 h-12 text-gray-400" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Quick Actions Overlay */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="flex gap-2">
                            <Link
                              href={`/vente-bornes/${vente.slug}`}
                              target="_blank"
                              className="p-2 bg-blue-600/80 hover:bg-blue-600 text-white rounded-lg transition-colors"
                              title="Voir la page"
                            >
                              <ExternalLink size={16} />
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-semibold text-white group-hover:text-pink-300 transition-colors">
                            {vente.name}
                          </h3>
                          {/* <div className="relative">
                            <button className="p-1 text-gray-400 hover:text-white transition-colors">
                              <MoreVertical size={16} />
                            </button>
                          </div> */}
                        </div>

                        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                          {truncateText(vente.description, 100)}
                        </p>

                        <div className="flex items-center gap-2 mb-4">
                          {/* <span className="text-xs text-pink-400 bg-pink-500/20 px-2 py-1 rounded-full">
                            /{vente.slug}
                          </span> */}
                          <span className="text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded-full">
                            {vente.product_price}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                          <Calendar size={14} />
                          <span>Créé le {formatDate(vente.created_at)}</span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/admin/ventes/edit/${vente.slug}`}
                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-pink-600/20 hover:bg-pink-600/30 text-pink-300 rounded-lg transition-colors text-sm font-medium"
                          >
                            <Edit size={14} />
                            Modifier
                          </Link>

                          <Link
                            href={`/vente-bornes/${vente.slug}`}
                            target="_blank"
                            className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded-lg transition-colors text-sm font-medium"
                          >
                            <Eye size={14} />
                          </Link>

                          <button
                            onClick={() => setDeleteConfirm(vente.slug)}
                            className="flex items-center justify-center gap-2 px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 rounded-lg transition-colors text-sm font-medium"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-red-500/30 p-6 max-w-md w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-500/20 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Confirmer la suppression</h3>
            </div>

            <p className="text-gray-300 mb-6">
              Êtes-vous sûr de vouloir supprimer cette vente ? Cette action est irréversible.
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                disabled={isDeleting}
                className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                Annuler
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                disabled={isDeleting}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Suppression...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Supprimer
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
