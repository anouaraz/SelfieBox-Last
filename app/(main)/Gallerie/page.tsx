import axios from "axios"
import GalleryPage from "@/components/Gallery/Gallery"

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
  id: string
  name: string
  type: string
  galleryImages: string[]
}

async function getAllProducts(): Promise<PhotoBooth[]> {
  try {
    const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api3/")

    const data = response.data

    // If it's an array, process it; otherwise return empty array
    if (!Array.isArray(data)) {
      console.error("API did not return an array:", data)
      return []
    }

    // Transform API data to PhotoBooth format
    const transformedProducts: PhotoBooth[] = data.map((product: ApiProduct) => {
      // Parse gallery_images JSON string safely
      const parseGalleryImages = (jsonString: string): string[] => {
        if (!jsonString) return []
        try {
          const parsed = JSON.parse(jsonString)
          return Array.isArray(parsed) ? parsed : []
        } catch {
          return []
        }
      }

      return {
        id: product.id,
        name: product.name,
        type: product.type,
        galleryImages: parseGalleryImages(product.gallery_images),
      }
    })

    return transformedProducts
  } catch (error) {
    console.error("Error fetching products for gallery:", error)
    return []
  }
}

export default async function GalleriePage() {
  const photoBooths = await getAllProducts()

  return <GalleryPage photoBooths={photoBooths} />
}
