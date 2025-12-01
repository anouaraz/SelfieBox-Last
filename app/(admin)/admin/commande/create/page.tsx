import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import CommandeForm from "@/components/Admin/CommandeForm"


export default function CreateCommandePage() {
  return (
    <div className="space-y-6 p-6">
      {/* <Link
        href="/admin/commandes"
        className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-8 transition-all duration-300 hover:translate-x-1"
      >
        <ArrowLeft size={18} className="mr-2" /> Back to Commandes
      </Link> */}
      <CommandeForm isEditMode={false} />
    </div>
  )
}
