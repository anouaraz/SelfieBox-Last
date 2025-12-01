import { notFound } from "next/navigation"
import axios from "axios"
import BlogPageContent from "@/components/Blog/BlogPageContent"

interface Post {
  id: number
  main_image: string
  title: string
  content: string
  meta_description: string
  images_attachment: string
  tags: string
  slug: string
  author: string
  created_at: string
  updated_at?: string
}

async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    // Fetch post directly by slug
    const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api2/?slug=${slug}`)

    if (response.data && response.data.id) {
      return response.data
    }
    return null
  } catch (error) {
    console.error("Error fetching post:", error)
    return null
  }
}

async function getAllPosts(): Promise<Post[]> {
  try {
    const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api2/")
    return response.data && Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error("Error fetching posts:", error)
    return []
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return <BlogPageContent post={post} />
}

export async function generateStaticParams() {
  const posts = await getAllPosts()

  return posts.map((post) => ({
    id: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id: slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: "Article non trouvé - SelfieBox",
      description: "L'article demandé n'existe pas.",
    }
  }

  // Use meta_description from database, fallback to content excerpt
  const description =
    post.meta_description || (post.content.length > 160 ? post.content.substring(0, 160).trim() + "..." : post.content)

  // Format date for structured data
  const publishedDate = new Date(post.created_at).toISOString()
  const modifiedDate = post.updated_at ? new Date(post.updated_at).toISOString() : publishedDate

  return {
    title: `${post.title} - ${post.author || "PixLab"}`,
    description: description,
    keywords: post.tags
      ? post.tags
          .split(",")
          .map((tag) => tag.trim())
          .join(", ")
      : "",
    authors: [{ name: post.author || "PixLab" }],
    openGraph: {
      title: `${post.title} - ${post.author || "PixLab"}`,
      description: description,
      type: "article",
      publishedTime: publishedDate,
      modifiedTime: modifiedDate,
      images: post.main_image
        ? [
            {
              url: post.main_image,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : [],
      tags: post.tags ? post.tags.split(",").map((tag) => tag.trim()) : [],
      siteName: "PixLab",
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} - ${post.author || "PixLab"}`,
      description: description,
      images: post.main_image ? [post.main_image] : [],
      site: "@PixLab",
    },
    alternates: {
      canonical: `/blog/${slug}`,
    },
    other: {
      "article:published_time": publishedDate,
      "article:modified_time": modifiedDate,
      "article:author": post.author || "PixLab",
      "article:section": "Blog",
      "article:tag": post.tags || "",
    },
  }
}
