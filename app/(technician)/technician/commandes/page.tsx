"use client"

import { Suspense, useEffect, useState } from "react"
import TechnicienCommandeList from "@/components/Technician/TechnicienCommandeList" // Import the new component
import { AlertCircle, Plus } from "lucide-react"
import axios from "axios"
import Link from "next/link"

export default function TechnicianCommandesPage() {
  const [technicianId, setTechnicianId] = useState<number | null>(null)
  const [isLoadingUser, setIsLoadingUser] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchUserSession = async () => {
      try {
        const response = await axios.get("/api/auth/session")
        if (response.data && response.data.user && response.data.user.id) {
          setTechnicianId(Number(response.data.user.id))
        } else {
          setError("Technician ID not found in session.")
        }
      } catch (err) {
        console.error("Failed to fetch user session:", err)
        setError("Failed to load technician session.")
      } finally {
        setIsLoadingUser(false)
      }
    }
    fetchUserSession()
  }, [])

  if (isLoadingUser) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-pulse flex space-x-2">
          <div className="h-3 w-3 bg-green-400 rounded-full"></div>
          <div className="h-3 w-3 bg-green-400 rounded-full"></div>
          <div className="h-3 w-3 bg-green-400 rounded-full"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-full text-red-400">
        <AlertCircle className="w-6 h-6 mr-2" />
        {error}
      </div>
    )
  }

  if (!technicianId) {
    return (
      <div className="flex justify-center items-center h-full text-gray-400">
        <AlertCircle className="w-6 h-6 mr-2" />
        Unable to determine technician ID. Please log in as a technician.
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      {/* Gradient header */}
      <div className="relative overflow-hidden rounded-xl p-6">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-lime-800/20 blur-3xl pointer-events-none" />
        <div className="relative flex justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent mb-2">
              My Commandes
            </h1>
            <p className="text-green-300 text-lg">View and manage your assigned orders</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border border-green-500/20 bg-black/40 backdrop-blur-sm shadow-xl shadow-green-900/10 p-6">
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-40">
              <div className="animate-pulse flex space-x-2">
                <div className="h-3 w-3 bg-green-400 rounded-full"></div>
                <div className="h-3 w-3 bg-green-400 rounded-full"></div>
                <div className="h-3 w-3 bg-green-400 rounded-full"></div>
              </div>
            </div>
          }
        >
          <TechnicienCommandeList technicianId={technicianId} />
        </Suspense>
      </div>
    </div>
  )
}
