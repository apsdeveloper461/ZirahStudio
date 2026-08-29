import type { Product } from '../data/products'
import { getApiUrl } from './api-url'

export type ApiProduct = {
  id: string
  name: string
  slug: string
  sku: string | null
  description: string
  short_description: string
  category_id: string | null
  category_ids?: string[]
  category_links?: { id: string; name: string; slug: string; parent_id: string | null }[]
  category_slugs?: string[]
  parent_slugs?: string[]
  category_name: string | null
  category_slug: string | null
  parent_category_name: string | null
  parent_category_slug: string | null
  image_url: string | null
  images: string[]
  videos?: string[]
  video_url?: string | null
  price: number
  sale_price: number | null
  pack_qty?: number | null
  pack_display?: 'unit' | 'pack' | null
  stock: number
  stock_status: string
  status: string
  sizes: string[]
  size_bands?: string[]
  size_letters?: string[]
  colors: { name: string; value: string }[]
  features: string[]
  highlights: string[]
  details: string[]
  fabric_care: string[]
  brand: string
  material: string
  return_policy: string
  is_new: boolean
  is_best_seller: boolean
  show_in_home: boolean
  rating?: number
  avg_rating?: number
  review_count?: number
  sold_count?: number
  viewing_count?: number
  viewing_now?: number
  review_total?: number
  fake_reviews?: { name: string; rating: number; comment: string; images?: string[]; created_at?: string }[]
  reviews_list?: { name: string; rating: number; comment: string; images?: string[]; created_at?: string }[]
}

const FALLBACK_IMAGE = '/home/product-bra-1.png'

function asVideos(item: ApiProduct) {
  if (item.videos?.length) return item.videos.filter(Boolean)
  const raw = String(item.video_url || '').trim()
  if (!raw) return []
  if (raw.startsWith('[')) {
    try {
      const parsed = JSON.parse(raw) as unknown
      return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [raw]
    } catch {
      return [raw]
    }
  }
  return [raw]
}

export function toStoreProduct(item: ApiProduct): Product {
  const gallery = (item.images?.length ? item.images : item.image_url ? [item.image_url] : [])
    .filter(Boolean)
  const image = gallery[0] || FALLBACK_IMAGE

  return {
    id: item.slug || item.id,
    uuid: item.id,
    sku: item.sku || undefined,
    name: item.name,
    category: item.category_name || item.parent_category_name || 'Shop',
    categorySlug: item.category_slug || undefined,
    parentCategory: item.parent_category_name || undefined,
    parentCategorySlug: item.parent_category_slug || undefined,
    categories: (item.category_links?.length
      ? item.category_links.map((row) => row.name)
      : [item.category_name, item.parent_category_name].filter(Boolean)) as string[],
    price: Number(item.price || 0),
    rating: Number(item.avg_rating ?? item.rating ?? 0),
    reviews: Number(item.review_total ?? item.review_count ?? 0),
    sold: Number(item.sold_count || 0),
    viewing: Number(item.viewing_now ?? item.viewing_count ?? 0),
    reviewList: item.reviews_list || item.fake_reviews || [],
    image,
    gallery: gallery.length ? gallery : [FALLBACK_IMAGE],
    videos: asVideos(item),
    colors: item.colors?.length ? item.colors : [],
    sizes: item.sizes?.length ? item.sizes : [],
    sizeBands: item.size_bands || [],
    sizeLetters: item.size_letters || [],
    features: item.features || [],
    highlights: item.highlights?.length
      ? item.highlights
      : item.short_description
        ? [item.short_description]
        : [],
    description: item.description || item.short_description || '',
    details: item.details?.length
      ? item.details
      : item.description
        ? item.description.split('\n').filter(Boolean)
        : [],
    fabricCare: item.fabric_care || [],
    isNew: item.is_new,
    isBestSeller: item.is_best_seller,
    onSale: Boolean(item.sale_price),
    salePrice: item.sale_price ? Number(item.sale_price) : undefined,
    packQty: item.pack_qty && item.pack_qty >= 2 ? Number(item.pack_qty) : undefined,
    packDisplay: item.pack_display === 'unit' ? 'unit' : item.pack_qty && item.pack_qty >= 2 ? 'pack' : undefined,
  }
}

export type HomeReview = {
  id: string
  name: string
  initials: string
  text: string
  rating: number
  productName: string
  productHref: string
  image?: string
}

function shortName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length < 2) return parts[0] || "Customer"
  return `${parts[0]} ${parts[1][0]?.toUpperCase()}.`
}

export function pickRandomHomeReviews(products: Product[], limit = 15): HomeReview[] {
  const pool: HomeReview[] = []
  for (const product of products) {
    for (const review of product.reviewList || []) {
      const text = String(review.comment || "").trim()
      if (!text) continue
      const name = String(review.name || "Customer").trim() || "Customer"
      pool.push({
        id: `${product.uuid || product.id}-${name}-${text.slice(0, 40)}`,
        name: shortName(name),
        initials: name.charAt(0).toUpperCase(),
        text,
        rating: Math.max(1, Math.min(5, Math.round(Number(review.rating) || 5))),
        productName: product.name,
        productHref: `/products/${product.id}`,
        image: review.images?.[0],
      })
    }
  }

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const current = pool[i]
    pool[i] = pool[j]
    pool[j] = current
  }

  const seen = new Set<string>()
  const unique: HomeReview[] = []
  for (const item of pool) {
    const key = `${item.name}|${item.text}`
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(item)
    if (unique.length >= limit) break
  }
  return unique
}

export async function fetchPublicProducts(query?: {
  categorySlug?: string | null
  subSlug?: string | null
}): Promise<Product[]> {
  const params = new URLSearchParams()
  params.set('status', 'Active')
  if (query?.categorySlug) params.set('category_slug', query.categorySlug)
  if (query?.subSlug) params.set('sub_slug', query.subSlug)

  try {
    const res = await fetch(`${getApiUrl()}/api/products?${params.toString()}`, {
      next: { revalidate: 30 },
    })
    if (!res.ok) return []
    const body = (await res.json()) as { items?: ApiProduct[] }
    return (body.items ?? []).map(toStoreProduct)
  } catch {
    return []
  }
}

export async function fetchPublicProduct(idOrSlug: string): Promise<Product | null> {
  try {
    const res = await fetch(`${getApiUrl()}/api/products/${idOrSlug}`, {
      next: { revalidate: 30 },
    })
    if (!res.ok) return null
    const body = (await res.json()) as { item?: ApiProduct }
    return body.item ? toStoreProduct(body.item) : null
  } catch {
    return null
  }
}

export async function uploadPublicImage(file: File, folder = 'reviews') {
  const signRes = await fetch(`${getApiUrl()}/api/uploads/sign`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type || 'image/jpeg',
      folder,
    }),
  })
  const signed = (await signRes.json().catch(() => ({}))) as {
    signedUrl?: string
    url?: string
    error?: string
  }
  if (!signRes.ok || !signed.signedUrl || !signed.url) {
    throw new Error(signed.error || 'Could not start image upload')
  }

  const put = await fetch(signed.signedUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type || 'image/jpeg' },
    body: file,
  })
  if (!put.ok) throw new Error('Could not upload image')
  return signed.url
}

export async function submitProductReview(
  idOrSlug: string,
  payload: { name: string; rating: number; comment: string; images?: string[] },
) {
  const token = typeof window === 'undefined' ? null : window.localStorage.getItem('fb-token')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['X-Customer-Token'] = token
  const res = await fetch(`${getApiUrl()}/api/products/${idOrSlug}/reviews`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  })
  const body = (await res.json().catch(() => ({}))) as {
    item?: { name: string; rating: number; comment: string; images?: string[]; created_at?: string }
    error?: string
  }
  if (!res.ok) throw new Error(body.error || 'Could not save review')
  return body.item
}

export async function pingProductView(idOrSlug: string, viewerId: string) {
  const res = await fetch(`${getApiUrl()}/api/products/${idOrSlug}/view`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ viewer_id: viewerId }),
  })
  if (!res.ok) return null
  const body = (await res.json()) as { viewing_now?: number }
  return body.viewing_now ?? null
}
