import { Suspense } from "react"
import Link from "next/link"
import ListCommande from "@/components/Admin/ListCommande" // Import the new component
import { Plus } from "lucide-react"

export default function CommandesPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Gradient header */}
      <div className="relative overflow-hidden rounded-xl p-6">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-800/20 blur-3xl pointer-events-none" />
        <div className="relative flex justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent mb-2">
              SelfieBox Commandes
            </h1>
            <p className="text-pink-300 text-lg">Manage your client orders and events</p>
          </div>
          <Link
            href="/admin/commande/create"
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 rounded-full font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add New Commande
          </Link>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border border-pink-500/20 bg-black/40 backdrop-blur-sm shadow-xl shadow-pink-900/10">
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-40">
              <div className="animate-pulse flex space-x-2">
                <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
                <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
                <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
              </div>
            </div>
          }
        >
          <ListCommande />
        </Suspense>
      </div>
    </div>
  )
}