import axios from "axios"
import { notFound } from "next/navigation"
import ProductPageContent3 from "@/components/PhotoBoothRange/ProductPageContent/page3"

interface ApiProduct {
  id: string
  name: string
  description: string
  image_url: string
  video_url?: string
  type: string
  package_price: string
  includes_list: string
  features_list: string
  gallery_images: string
  slug: string
  created_at: string
  updated_at?: string
}

interface PhotoBooth {
  name: string
  description: string
  packagePrice: string
  includes: string[]
  features: string[]
  imageUrl: string
  videoUrl?: string
  galleryImages: string[]
}

async function getProduct(slug: string): Promise<PhotoBooth | null> {
  try {
    const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api3/?slug=${slug}`)

    const data = response.data

    // Check if the response indicates an error or no product found
    if (data.status === 0 || !data.id) {
      console.error("Product not found:", data.message)
      return null
    }

    // Parse JSON strings safely
    const parseJsonSafely = (jsonString: string): string[] => {
      if (!jsonString) return []
      try {
        const parsed = JSON.parse(jsonString)
        return Array.isArray(parsed) ? parsed : []
      } catch {
        return []
      }
    }

    // Transform API data to PhotoBooth format
    const transformedProduct: PhotoBooth = {
      name: data.name,
      description: data.description,
      packagePrice: data.package_price,
      includes: parseJsonSafely(data.includes_list),
      features: parseJsonSafely(data.features_list),
      imageUrl: data.image_url,
      videoUrl: data.video_url || undefined,
      galleryImages: parseJsonSafely(data.gallery_images),
    }

    return transformedProduct
  } catch (error) {
    console.error("Error fetching product:", error)
    return null
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  return <ProductPageContent3 product={product} />
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  try {
    const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api3/?slug=${slug}`)
    const data = response.data

    if (data.status === 0 || !data.id) {
      return {
        title: "Produit non trouvé",
        description: "Le produit demandé n'existe pas",
      }
    }

    return {
      title: data.name,
      description: data.description,
      openGraph: {
        title: data.name,
        description: data.description,
        images: data.image_url ? [data.image_url] : [],
      },
    }
  } catch (error) {
    return {
      title: "Produit non trouvé",
      description: "Le produit demandé n'existe pas",
    }
  }
}
