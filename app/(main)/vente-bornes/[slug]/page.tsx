import PhotoboothsVentesPageContent from "@/components/Ventes/PhotoboothsVentes/PhotoboothsVentesPageContent"
import { notFound } from "next/navigation"

interface Vente {
  id: number
  name: string
  description: string
  image_url: string
  product_price: string
  slug: string
  meta_description: string
  dimensions: string
  softwareFeatures: string
  additionalFeatures: string
  gallery_images: string
  created_at: string
  updated_at?: string
}

async function getVenteBySlug(slug: string): Promise<Vente | null> {
  try {
    const response = await fetch(`http://localhost/devproject/nexjsphpmysql/api4/?slug=${slug}`, {
      cache: "no-store", // Disable caching for dynamic data
    })

    if (!response.ok) {
      return null
    }

    const data = await response.json()

    if (data.status === 1 && data.data) {
      return data.data
    }

    return null
  } catch (error) {
    console.error("Error fetching vente:", error)
    return null
  }
}

export default async function VentePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const vente = await getVenteBySlug(slug)

  if (!vente) {
    notFound()
  }

  // Transform database data to match component interface
  const product = {
    id: vente.slug, // Use slug as ID for consistency
    title: vente.name,
    image: vente.image_url,
    content: {
      price: vente.product_price,
      overview: vente.description,
      dimensions: vente.dimensions || "",
      softwareFeatures: vente.softwareFeatures || "",
      additionalFeatures: vente.additionalFeatures || "",
    },
    galleryImages: vente.gallery_images ? JSON.parse(vente.gallery_images) : [],
  }

  return <PhotoboothsVentesPageContent product={product} />
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const vente = await getVenteBySlug(slug)

  if (!vente) {
    return {
      title: "Produit non trouvé",
      description: "Le produit demandé n'existe pas.",
    }
  }

  return {
    title: vente.name,
    description: vente.meta_description || vente.description,
    openGraph: {
      title: vente.name,
      description: vente.meta_description || vente.description,
      images: vente.image_url ? [vente.image_url] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: vente.name,
      description: vente.meta_description || vente.description,
      images: vente.image_url ? [vente.image_url] : [],
    },
  }
}
